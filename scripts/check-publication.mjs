// Deployment boundary. Read only. No file names or contents in CI logs.
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const previous = new Set([
  /* historical exceptions */
])
function signature(rel, data) {
  return createHash('sha256').update(rel).update('\0').update(data).digest('hex')
}
function privatePng(data) {
  if (data.length < 8 || data.toString('hex',0,8) !== '89504e470d0a1a0a') return true
  for (let i=8; i+12<=data.length;) {
    const len=data.readUInt32BE(i), type=data.toString('ascii',i+4,i+8), end=i+12+len
    if (end>data.length) return true
    if (['iTXt','tEXt','zTXt'].includes(type)) {
      const text=data.subarray(i+8,end-4), sep=text.indexOf(0)
      if (sep<0 || /^(prompt|workflow|parameters)$/i.test(text.toString('latin1',0,sep).trim())) return true
    }
    if (type==='IEND') return len!==0 || end!==data.length
    i=end
  }
  return true
}
export function inspect(root, observe = () => {}) {
  const result={ files:0, blocked:0, legacy:0 }
  if (!fs.lstatSync(root).isDirectory()) throw Error('Expected a build directory')
  function visit(dir) {
    for (const name of fs.readdirSync(dir)) {
      const file=path.join(dir,name)
      const rel=path.relative(root,file).split(path.sep).join('/')
      const stat=fs.lstatSync(file)
      if (stat.isSymbolicLink()) {result.blocked++;continue}
      if (stat.isDirectory()) {visit(file);continue}
      if (!stat.isFile()) {result.blocked++;continue}
      result.files++
      let issue
      if (/(^|\/)(?:\.git|\.env[^/]*|(?:skill|agents|handoff|local|link_status|mvp_checklist)\.md|[^/]*\.(?:map|py|bat|pem|key|bak)|[^/]*#|Miragea-IP-Vault|Design-DNA|Original-Assets|Prompt-History|Design-Evolution|Copyright-Evidence|Publication-(?:History|Records)|License-Registry|SHA256-MANIFEST[^/]*)(?:\/|$)/i.test(rel)) issue='private-file'
      else if (/\.png$/i.test(name) && privatePng(fs.readFileSync(file))) issue='image-review'
      else if (/\.(?:[cm]?js|css|html?|svg|xml|txt|json|md|ts|jsx|tsx)$/i.test(name)) {
        const text=fs.readFileSync(file,'utf8')
        if (/sourceMappingURL\s*=/i.test(text)) issue='source-map'
        else if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{16,}|github_pat_[A-Za-z0-9_]{48,}/.test(text)) issue='credential-review'
      }
      if (issue) {
        const key=signature(rel,fs.readFileSync(file))
        observe(key,issue)
        if (previous.has(key)) result.legacy++
        else result.blocked++
      }
    }
  }
  visit(root)
  if (!result.files) throw Error('Empty build')
  return result
}
if (process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const result=inspect(path.resolve('dist'))
  if(result.legacy) console.warn('::warning::Previously published items awaiting owner review: '+result.legacy)
  console.log('Release check', result)
  if(result.blocked) process.exitCode=1
}
