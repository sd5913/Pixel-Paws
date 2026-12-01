import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const workflow=readFileSync('.github/workflows/ios-testflight.yml','utf8');
const prepare=workflow.slice(workflow.indexOf('- name: Prepare without Apple credentials'));
const guard=prepare.slice(prepare.indexOf('run: |')+7,prepare.indexOf('number=')).split('\n').map(line=>line.replace(/^ {10}/,'')).join('\n');
const bash=process.platform==='win32'?'C:/Program Files/Git/bin/bash.exe':'bash';
function run(type,tagSha,failGit=false){
 return execFileSync(bash,['-c',`set -euo pipefail\ngit(){ ${failGit?'return 9;':`printf '%s\\tref\\n' "$MOCK_TAG_SHA";`} }\n${guard}\nprintf 'prepared'`],{
  env:{...process.env,GITHUB_REF_TYPE:type,GITHUB_REF_NAME:type==='tag'?'v1.0.0':'main',GITHUB_SHA:'expected-sha',MOCK_TAG_SHA:tagSha},encoding:'utf8',stdio:['ignore','pipe','pipe']});
}
test('manual and scheduled branch builds do not incorrectly look up a main tag',()=>{
 assert.equal(run('branch','',true),'prepared');
});
test('tag builds still reject changed remote tag commits',()=>{
 assert.equal(run('tag','expected-sha'),'prepared');
 assert.throws(()=>run('tag','unexpected-sha'),error=>error.status===1&&/Tagged commit/.test(error.stderr));
});
