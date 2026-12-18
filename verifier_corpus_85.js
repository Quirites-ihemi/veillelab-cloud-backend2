#!/usr/bin/env node
'use strict';
// Contrôle du corpus à 85 publications (Quirites_BDD_85_publications_v20.xlsx) avant déploiement.
const assert = require('assert');
const {getCorpusStore,getCorpusStatus,getPublicationCorpus}=require('./corpusStore');
const s=getCorpusStore(), st=getCorpusStatus();
assert.equal(st.source_workbook,'Quirites_BDD_85_publications_v20.xlsx');
assert.equal(st.active_publications,85);
assert.equal(st.publications_with_chunks,77);
assert.equal(st.graph_only_publications,8);
assert.equal(st.nodes,2455);
assert.equal(st.relations,2086);
assert.equal(st.chunks,1658);
const attendu={PUB155:[55,35,21],PUB156:[24,27,1],PUB157:[31,16,12],PUB158:[22,27,10],PUB159:[30,27,14],PUB160:[17,13,17]};
for(const [p,[n,r,c]] of Object.entries(attendu)){
  const x=getPublicationCorpus(p);
  assert.equal(x.nodes.length,n,p+' nœuds'); assert.equal(x.relations.length,r,p+' relations'); assert.equal(x.chunks.length,c,p+' passages');
}
// Les 79 publications déjà en ligne gardent leurs données.
assert.equal(getPublicationCorpus('PUB154').nodes.length,53);
assert.equal(getPublicationCorpus('PUB133').chunks.length,0);
// Nœud partagé : présent dans chacune de ses publications.
for(const p of ['PUB143','PUB158','PUB159']) assert(getPublicationCorpus(p).nodes.some(n=>n.node_id==='N1916'),p);
require('./globalSearch'); require('./reflectionAssist'); require('./t06_pipeline_v2');
const {searchCorpus}=require('./globalSearch');
const r1=searchCorpus({query:'fraude au fret',limit:30,diversify_by_publication:false});
assert(r1.results.some(r=>r.publication_id==='PUB158'),'recherche fraude au fret');
const r2=searchCorpus({query:'faux conseiller bancaire',limit:30,diversify_by_publication:false});
assert(r2.results.some(r=>r.publication_id==='PUB160'),'recherche faux conseiller');
const r3=searchCorpus({query:'lycées bloqués',limit:30,diversify_by_publication:false});
assert(r3.results.some(r=>r.publication_id==='PUB157'),'recherche lycées bloqués');
console.log('OK — Corpus 85 publications, 2 455 nœuds, 2 086 relations, 1 658 chunks ; moteurs chargés sans erreur.');
