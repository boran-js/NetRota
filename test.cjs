const assert=require('node:assert/strict')
const script=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={rows:{children:[],append(row){this.children.push(row)}}}
const document={getElementById:id=>elements[id]??={},createElement:()=>({
 inputs:[0,0].map(value=>({value,validity:{valid:true}})),
 querySelectorAll(){return this.inputs},querySelector(k){return this[k]??={}}
})}
const localStorage={getItem(k){return this[k]},setItem(k,v){this[k]=v}}
new Function('document','localStorage',script)(document,localStorage)
const {rows,save,score,past}=elements
assert(save.disabled)
const fields=rows.children.flatMap(row=>row.inputs)
function fill(values){
 values.forEach((v,i)=>fields[i].value=v)
 rows.oninput()
}
fill([32,4,16,3,30,6,14,2])
assert.equal(score.textContent,'88,25 net')
save.onclick()
assert.match(past.textContent,/88,25/)
fill([40])
assert(save.disabled)
fill([40,0,20,0,40,0,20,0])
assert.equal(score.textContent,'120 net')
for(let i=0;i<7;i++){fill([i]);save.onclick()}
assert.equal(JSON.parse(localStorage.netrota).length,5)
