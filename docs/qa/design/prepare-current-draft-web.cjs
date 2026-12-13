const fs=require('node:fs'),path=require('node:path'),base=__dirname;let t=fs.readFileSync(path.join(base,'draft-web.cjs'),'utf8');
t=t.replace("const {load,mobile}=require('./probe-domain.cjs'),g=load('src/domain/geometry.ts'),domain=load('src/domain/persistence.ts');","const {createLoader}=require('./source-loader.cjs'),{appFrozenUI}=require('./app-frozen-context.cjs');let ui,sourceRoot,g,domain;");
t=t.replace("(async()=>{\n const browser=", "(async()=>{\n ui=await appFrozenUI();sourceRoot=ui.project;const {load}=createLoader(sourceRoot);g=load('src/domain/geometry.ts');domain=load('src/domain/persistence.ts');report.ui={id:ui.id,provenanceSha256:ui.sourceHash,compiledSourceMatchCount:ui.compiledSourceMatchCount,sourceMapPass:ui.sourceMapPass};\n const browser=");
t=t.replace("page.goto('http://localhost:8081'","page.goto(ui.url");
t=t.replace("Math.abs(g.area(before.rooms[0].polygon))===16","Math.abs(Math.abs(g.area(before.rooms[0].polygon))-4.12*4.12)<1e-6");
t=t.replace('path.join(mobile,f)','path.join(sourceRoot,f)').replace("'draft-web.json'","'draft-current-web.json'").replace("'draft-'+name+'.png'","'draft-current-'+name+'.png'");
t=t.replace('finally{await browser.close();}','finally{await browser.close();await ui.close();ui=null;}').replace('})().catch(e=>{report.harnessError=','})().catch(async e=>{if(ui)await ui.close();report.harnessError=');
fs.writeFileSync(path.join(base,'draft-current-web.cjs'),t);
