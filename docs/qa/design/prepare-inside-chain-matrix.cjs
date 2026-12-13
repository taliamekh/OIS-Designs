const fs=require('node:fs'),path=require('node:path'),file=path.join(__dirname,'door-dimension-matrix.cjs');let t=fs.readFileSync(file,'utf8');
t=t.replace("{chosenUI}=require('./frozen-ui-context.cjs')","{appFrozenUI}=require('./app-frozen-context.cjs')");
t=t.replace('let p,g,s;','let p,g,s,ownedUI;').replace('const ui=await chosenUI()','const ui=ownedUI=await appFrozenUI()');
t=t.replace('} finally { await browser.close(); }','} finally { await browser.close(); await ownedUI.close(); ownedUI=null; }');
t=t.replace('main().catch(e => {','main().catch(async e => { if(ownedUI) await ownedUI.close();');
t=t.replace("{ name: 'Living room', before: 1.65, after: 3.45 }","{ name: 'Living room', before: 1.59, after: 3.39 }");
t=t.replace("{ name: 'Kitchen', before: .65, after: kitchenLength - .65 - .9 }","{ name: 'Kitchen', before: .59, after: kitchenLength - .65 - .9 - .06 }");
t=t.replace('its shared sub-edge begins at1. Kitchen','its shared sub-edge begins at1; finished corners are inset6cm. Kitchen');
fs.writeFileSync(file,t);
