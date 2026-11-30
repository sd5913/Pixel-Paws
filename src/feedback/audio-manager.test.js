import assert from 'node:assert/strict';
import { test } from 'node:test';
import { AudioManager } from './audio-manager.js';
import { Group } from 'three';

// Audio hardware is unavailable in Node. Exercise manager lifecycle with the same
// public Three.js interfaces; the browser smoke check exercises real Web Audio.
class Listener extends Group {
  context = { state: 'suspended', resume: async () => { this.context.state = 'running'; },
    decodeAudioData: async data => data };
  gain = { disconnect() {} };
  setMasterVolume(value) { this.volume = value; }
}
class Sound extends Group {
  isPlaying = false;
  disconnected = false;
  setBuffer(buffer) { this.buffer = buffer; }
  setRefDistance() {}
  setMaxDistance() {}
  setVolume(value) { this.volume = value; }
  setPlaybackRate(value) { this.rate = value; }
  play() { this.isPlaying = true; }
  stop() { this.isPlaying = false; }
  disconnect() { this.disconnected = true; }
}
const three = { AudioListener: Listener, PositionalAudio: Sound, Audio: Sound };
const hit = { audioMaterial: 'ceramic', surfaceMaterial: 'wood', impactStrength: .2, position: { x: 1, y: 2, z: 3 } };

test('touch activation retries a rejected unlock and recovers after a later iOS interruption', async t => {
  const previous = globalThis.document;
  const document = new EventTarget();
  globalThis.document = document;
  t.after(() => { globalThis.document = previous; });
  const manager = new AudioManager({ three, warn() {} });
  manager.init(new Group(), new Group());
  const context = manager.listener.context;
  let attempts = 0;
  context.resume = async () => {
    attempts++;
    if (attempts === 1) throw new Error('gesture not accepted');
    context.state = 'running';
  };
  document.dispatchEvent(new Event('pointerdown'));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(manager.ready(), false);
  document.dispatchEvent(new Event('touchend'));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(manager.ready(), true);
  context.state = 'interrupted';
  document.dispatchEvent(new Event('click'));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(manager.ready(), true);
  assert.equal(attempts, 3);
  manager.dispose();
  document.dispatchEvent(new Event('touchend'));
  assert.equal(attempts, 3, 'disposed scenes remove recovery listeners');
});

test('a delayed running state starts loaded music and releases its listener on disposal', t => {
  class StateListener extends Listener {
    constructor() {
      super();
      Object.assign(this.context, { addEventListener: (...args) => this.events.addEventListener(...args),
        removeEventListener: (...args) => this.events.removeEventListener(...args) });
    }
    events = new EventTarget();
  }
  class MusicSound extends Sound { setLoop() {} }
  const manager = new AudioManager({ three: { ...three, AudioListener: StateListener, Audio: MusicSound }, warn() {} });
  manager.init(new Group(), new Group());
  manager.buffers.set('music:bgm', [{}]);
  const listener = manager.listener;
  listener.context.state = 'running';
  listener.events.dispatchEvent(new Event('statechange'));
  assert.equal(manager.musicVoice.isPlaying, true);
  manager.dispose();
  let starts = 0;
  manager.startMusic = () => starts++;
  listener.events.dispatchEvent(new Event('statechange'));
  assert.equal(starts, 0);
});

test('music and effects channels can be changed independently while playing', async () => {
  class MusicSound extends Sound {
    gain = { gain: { cancelScheduledValues() {} }, disconnect() {} };
    setLoop() {}
    pause() { this.isPlaying = false; }
  }
  const manager = new AudioManager({ three: { ...three, Audio: MusicSound }, warn() {} });
  manager.init(new Group(), new Group());
  manager.buffers.set('music:bgm', [{}]);
  manager.buffers.set('ui:start', [{}]);
  await manager.unlock();
  manager.setPreferences({ musicEnabled: true, musicVolume: .5, effectsEnabled: false });
  assert.equal(manager.musicVoice.isPlaying, true);
  assert.equal(manager.musicVoice.volume, .06);
  assert.equal(manager.playUISound('start'), false);
  manager.setPreferences({ musicEnabled: false, effectsEnabled: true, effectsVolume: .3 });
  assert.equal(manager.musicVoice.isPlaying, false);
  assert.equal(manager.playUISound('start'), true);
  assert.equal(manager.ui[0].volume, .3);
  manager.dispose();
});

test('audio is pooled, unlocks, clamps gain, warns once and disposes', async () => {
  const warnings = [];
  const manager = new AudioManager({ three, development: true, warn: message => warnings.push(message),
    fetchImpl: async url => ({ ok: true, json: async () => ['impacts/ceramic/wood/medium/a.mp3', 'ui/start.mp3'],
      arrayBuffer: async () => new ArrayBuffer(2) }) });
  const camera = new Group();
  const scene = new Group();
  manager.init(camera, scene);
  manager.init(camera, scene);
  await manager.preload();
  assert.equal(manager.playImpact(hit), false, 'locked impacts are discarded');
  await manager.unlock();
  const count = scene.children.length;
  for (let i = 0; i < 30; i++) assert.equal(manager.playImpact(hit), true);
  assert.equal(scene.children.length, count);
  assert.equal(count, 10);
  assert.equal(camera.children.length, 1);
  assert.deepEqual(scene.children[0].position.toArray(), [1, 2, 3]);
  assert.ok(scene.children[0].rate >= .96 && scene.children[0].rate <= 1.04);
  assert.equal(manager.playUISound('start'), true);
  manager.setMasterVolume(5);
  const listener = camera.children[0];
  assert.equal(listener.volume, 1);
  manager.setMuted(true);
  assert.equal(listener.volume, 0);
  assert.equal(manager.playImpact(hit), false);
  manager.setMuted(false);
  for (let i = 0; i < 2; i++) manager.playImpact({ ...hit, audioMaterial: 'paper' });
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /paper\/wood\/medium/);
  manager.dispose();
  assert.equal(camera.children.length, 0);
  assert.equal(scene.children.length, 0);
  assert.equal(manager.playImpact(hit), false);
});

test('failed samples and disposal during preload are harmless', async () => {
  let finish;
  const manager = new AudioManager({ three, warn: () => {},
    fetchImpl: async () => ({ ok: true, json: async () => ['impacts/ceramic/wood/medium/bad.mp3'],
      arrayBuffer: () => new Promise(resolve => { finish = resolve; }) }) });
  manager.init(new Group(), new Group());
  const pending = manager.preload();
  while (!finish) await new Promise(resolve => setImmediate(resolve));
  manager.dispose();
  finish(new ArrayBuffer(0));
  await pending;
  assert.equal(manager.playImpact(hit), false);
  const failed = new AudioManager({ three, warn: () => {}, fetchImpl: async () => { throw new Error('offline'); } });
  failed.init(new Group(), new Group());
  await failed.preload();
  await failed.unlock();
  assert.equal(failed.playImpact(hit), false);
  failed.dispose();
});

test('one missing sample does not discard working variants', async () => {
  const warnings = [];
  const manager = new AudioManager({ three, warn: message => warnings.push(message),
    fetchImpl: async url => ({ ok: !url.endsWith('missing.mp3'), status: 404,
      json: async () => ['impacts/ceramic/wood/medium/good.mp3', 'impacts/ceramic/wood/medium/missing.mp3'],
      arrayBuffer: async () => new ArrayBuffer(2) }) });
  manager.init(new Group(), new Group());
  await manager.preload();
  await manager.unlock();
  assert.equal(manager.playImpact(hit), true);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /missing.mp3/);
  manager.dispose();
});

test('burning sound loops once, respects effects controls and stops cleanly',async()=>{
 class FireSound extends Sound {setLoop(value){this.loop=value;}play(){super.play();this.source={};}}
 const manager=new AudioManager({three:{...three,Audio:FireSound},warn(){}});
 manager.init(new Group(),new Group());manager.buffers.set('ui:fire-crackle',[{}]);await manager.unlock();
 assert.ok(manager.setBurningCount(1));const voice=manager.fireVoice;assert.equal(voice.loop,true);assert.ok(voice.volume<.25);
 manager.setBurningCount(12);assert.equal(manager.fireVoice,voice);assert.ok(voice.volume<=.30);
 manager.setBurningCount(0);assert.equal(voice.isPlaying,false);
 manager.setPreferences({effectsEnabled:false});assert.equal(manager.setBurningCount(1),false);
 manager.setPreferences({effectsEnabled:true,effectsVolume:.25});assert.ok(manager.setBurningCount(1));assert.ok(voice.volume<.075);
 manager.setMuted(true);assert.equal(voice.isPlaying,false);manager.dispose();assert.ok(voice.disconnected);
});

test('bundled Capacitor audio accepts status zero and still rejects failed samples', async t => {
  const previous = globalThis.location;
  globalThis.location = new URL('capacitor://localhost/play.html');
  t.after(() => {
    if (previous === undefined) delete globalThis.location;
    else globalThis.location = previous;
  });
  const warnings = [];
  const manager = new AudioManager({
    three,
    warn: message => warnings.push(message),
    fetchImpl: async url => ({
      ok: false,
      status: url.endsWith('missing.mp3') ? 404 : 0,
      json: async () => ['music/bgm.mp3', 'ui/start.mp3', 'ui/missing.mp3'],
      arrayBuffer: async () => new ArrayBuffer(8),
    }),
  });
  t.after(() => manager.dispose());
  manager.init(new Group(), new Group());
  await manager.preload();
  assert.equal(manager.sample('music', 'bgm').byteLength, 8);
  assert.equal(manager.sample('ui', 'start').byteLength, 8);
  assert.equal(manager.buffers.has('ui:missing'), false);
  assert.deepEqual(warnings, ['Could not load audio sample: ui/missing.mp3']);
});
