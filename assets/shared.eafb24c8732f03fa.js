window.ARCO_EDITION={version:"1.0.0",displayVersion:"V1.00",name:"ARCO Piloto Profesional",status:"edición local para revisión",date:"2026-11-23",engineVersion:"1.2.0-coverage.2",dataSchemas:["1.0.0","1.1.0","1.2.0","1.3.0"],salmer:"HTML estático de demostración y servidor local para encuestas, accesos y exportación. El juego por parejas requiere un servicio Empirica.",license:"anual por centro, firmada localmente; CLAVE conserva la lectura",pdfPassword:"clave aleatoria independiente de 128 bits por consulta",watermark:"sin marcas visibles",persistence:!1,physicalDevicesVerified:!1,externalSecurityReview:!1,commercialRightsConfirmed:!1,legalTerms:"2026-10-28-borrador-2",salmerServer:{versionSource:"salmer/empirica/package.json",state:"local-synthetic",persistence:"SQLite en servidor; no encuestas ni claves persistentes en navegador"},review:"Cobertura de redes por informantes elegibles y válidos, referencias de puntuación y PDF con clave independiente.",buildId:"7c475af48763886c"},window.ARCO_LICENSE_TRUST={version:1,keys:{}},window.DOVELA_GUIDED_ROSTER=[{ID:"DEMO01",Centro:"6701",Curso:"1.º ESO",Clase:"A",Nombre:"Ana",Apellidos:"Martín López"},{ID:"DEMO02",Centro:"6701",Curso:"1.º ESO",Clase:"A",Nombre:"Bruno",Apellidos:"Alonso Ruiz"},{ID:"DEMO03",Centro:"6701",Curso:"1.º ESO",Clase:"A",Nombre:"Lola",Apellidos:"Sánchez Díaz"},{ID:"DEMO04",Centro:"6701",Curso:"1.º ESO",Clase:"A",Nombre:"Hugo",Apellidos:"Romero Gil"},{ID:"DEMO05",Centro:"6701",Curso:"1.º ESO",Clase:"B",Nombre:"Vega",Apellidos:"García Cano"},{ID:"DEMO06",Centro:"6701",Curso:"1.º ESO",Clase:"B",Nombre:"Leo",Apellidos:"Muñoz Vega"},{ID:"DEMO07",Centro:"6701",Curso:"1.º ESO",Clase:"B",Nombre:"Inés",Apellidos:"Torres León"},{ID:"DEMO08",Centro:"6701",Curso:"1.º ESO",Clase:"B",Nombre:"Mario",Apellidos:"Ramos Soto"},{ID:"DEMO09",Centro:"6701",Curso:"1.º ESO",Clase:"C",Nombre:"Julia",Apellidos:"Ortega Mora"},{ID:"DEMO10",Centro:"6701",Curso:"1.º ESO",Clase:"C",Nombre:"Nora",Apellidos:"Navarro Cruz"},{ID:"DEMO11",Centro:"6701",Curso:"1.º ESO",Clase:"C",Nombre:"Pablo",Apellidos:"Rubio Serra"},{ID:"DEMO12",Centro:"6701",Curso:"1.º ESO",Clase:"C",Nombre:"Alba",Apellidos:"Castro Marín"}],window.DOVELA_TEMPLATES={convivencia:{version:1,datasetId:"dovela-convivencia-wave1",title:"Informe de relaciones y bienestar",synthetic:!1,period:{id:"2026-10",label:"Octubre de 2026"},identity:{id:"Usuario Id",displayCode:"Alumno Id",name:"",surname:"",labelMode:"code"},hierarchy:[{id:"center",label:"Centro",column:"Estudio",prefix:"Centro "},{id:"course",label:"Curso",column:"Curso",prefix:""},{id:"class",label:"Clase",column:"Grupo",prefix:"Clase "}],sections:[{id:"attention",label:"Señales de acoso",order:1},{id:"wellbeing",label:"Bienestar",order:2},{id:"relations",label:"Relaciones",order:3},{id:"additional",label:"Información complementaria",order:4}],networks:[{id:"relaciones",sources:[{column:"redes1",routeColumn:"dia",routeValue:"Par",evidenceColumn:"eredes1"},{column:"redes2",routeColumn:"dia",routeValue:"Impar",evidenceColumn:"eredes2"}],laterColumns:[],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:["Error en relación"],allowSelf:!1,maxOthers:null,relations:[{id:"positive",label:"Buena relación"},{id:"negative",label:"Mala relación"}],labels:[{input:"Buena relación",relation:"positive",weight:1},{input:"Muy buena relación",relation:"positive",weight:2},{input:"Mala relación",relation:"negative",weight:1},{input:"Muy mala relación",relation:"negative",weight:2}],defaultRelation:"",defaultWeight:1},{id:"acoso",sources:[{column:"bullying"}],laterColumns:["fqbullying","stopbullying","conductas","mediador"],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:[],allowSelf:!0,maxOthers:null,relations:[{id:"mention",label:"Mención de acoso"}],labels:[],defaultRelation:"mention",defaultWeight:1},{id:"mediacion",sources:[{column:"mediador",evidenceColumn:"emediador"}],laterColumns:[],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:["Error en relación"],allowSelf:!0,maxOthers:null,relations:[{id:"positive",label:"Buena mediación"},{id:"negative",label:"Mala mediación"}],labels:[{input:"Buena mediación",relation:"positive",weight:1},{input:"Muy buena mediación",relation:"positive",weight:2},{input:"Mala mediación",relation:"negative",weight:1},{input:"Muy mala mediación",relation:"negative",weight:2}],defaultRelation:"",defaultWeight:1}],indicators:[{id:"acoso_declarado",label:"Declaración de acoso",question:"¿Declara haber sufrido acoso?",type:"categorical",section_id:"attention",order:1,summary:!0,levels:["center","course","class","student"],operation:"self",network:"acoso",options:[{id:"si",label:"Sí"},{id:"no",label:"No"}]},{id:"acoso_dos_menciones",label:"Dos o más menciones de acoso",question:"¿Cuántos estudiantes reciben dos o más menciones de acoso?",type:"categorical",section_id:"attention",order:2,summary:!0,levels:["center","course","class"],operation:"received_flag",network:"acoso",threshold:2,options:[{id:"si",label:"Sí"},{id:"no",label:"No"}]},{id:"menciones_acoso",label:"Menciones de compañeros",question:"¿Cuántas personas mencionan que sufre acoso?",type:"scale",section_id:"attention",order:3,summary:!0,levels:["student"],operation:"received",direction:"lower_better",network:"acoso",raw_unit:"personas"},{id:"bienestar",label:"Bienestar",question:"¿Cómo ha sido su bienestar?",type:"scale",section_id:"wellbeing",order:1,summary:!0,levels:["center","course","class","student"],operation:"sum",direction:"higher_better",raw_unit:"puntos de 0 a 12",terms:[{id:"centro",sources:[{column:"general"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],min:0,max:4},{id:"diversion",sources:[{column:"fun"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],min:0,max:4},{id:"soledad",sources:[{column:"alone"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],reverse:!0,min:0,max:4}]},{id:"buenas_recibidas",label:"Buenas relaciones recibidas",question:"¿Cuántas personas indican una buena relación?",type:"scale",section_id:"relations",order:1,summary:!0,levels:["center","course","class","student"],operation:"received",direction:"higher_better",network:"relaciones",relation:"positive",raw_unit:"personas"},{id:"malas_recibidas",label:"Malas relaciones recibidas",question:"¿Cuántas personas indican una mala relación?",type:"scale",section_id:"relations",order:2,summary:!0,levels:["center","course","class","student"],operation:"received",direction:"lower_better",network:"relaciones",relation:"negative",raw_unit:"personas"},{id:"crt",label:"Test de impulsividad",question:"¿Cuántas preguntas ha acertado?",type:"scale",section_id:"additional",order:1,summary:!1,levels:["center","course","class","student"],operation:"correct",direction:"higher_better",raw_unit:"aciertos de 0 a 3",terms:[{id:"carrera",sources:[{column:"carrera1",routeColumn:"dia",routeValue:"Par"},{column:"carrera2",routeColumn:"dia",routeValue:"Impar"}],stripPrefix:!0,correct:["2","2º","2ª","2°","segundo","segunda"]},{id:"emilia",sources:[{column:"emilia1",routeColumn:"dia",routeValue:"Par"},{column:"emilia2",routeColumn:"dia",routeValue:"Impar"}],stripPrefix:!0,correct:["Emilia","Se llama Emilia","La tercera hija se llama Emilia"]},{id:"library",sources:[{column:"library1",routeColumn:"dia",routeValue:"Par"},{column:"library2",routeColumn:"dia",routeValue:"Impar"}],stripPrefix:!0,correct:["47","47 días","día 47","el día 47"]}]},{id:"participacion",label:"Participación",question:"¿Ha respondido al cuestionario?",type:"categorical",section_id:"additional",order:2,summary:!1,levels:["center","course","class","student"],operation:"participation",terms:[{id:"start",sources:[{column:"start"}],stripPrefix:!0},{id:"end",sources:[{column:"end"}],stripPrefix:!0}],options:[{id:"completa",label:"Respuesta completa"},{id:"parcial",label:"Respuesta parcial"},{id:"sin_respuesta",label:"Sin respuesta"}]},{id:"mediacion_recibida",label:"Buenas mediaciones recibidas",question:"¿Cuántas personas indican una buena mediación?",type:"scale",section_id:"additional",order:3,summary:!1,levels:["center","course","class","student"],operation:"received",direction:"higher_better",network:"mediacion",relation:"positive",raw_unit:"personas"},{id:"mediacion_negativa_recibida",label:"Malas mediaciones recibidas",question:"¿Cuántas personas indican una mala mediación?",type:"scale",section_id:"additional",order:4,summary:!1,levels:["center","course","class","student"],operation:"received",direction:"lower_better",network:"mediacion",relation:"negative",raw_unit:"personas"},{id:"relaciones",label:"Red de relaciones",question:"¿Cómo se relacionan los estudiantes?",type:"network",section_id:"additional",order:5,summary:!1,levels:["center","course","class","student"],operation:"network",network:"relaciones"}]},aula:{version:1,datasetId:"arco-red-aula",title:"Red del aula",synthetic:!1,period:{id:"2026-10",label:"Octubre de 2026"},identity:{id:"Usuario Id",displayCode:"Alumno Id",name:"",surname:"",labelMode:"code"},hierarchy:[{id:"center",label:"Centro",column:"Estudio",prefix:"Centro "},{id:"course",label:"Curso",column:"Curso",prefix:""},{id:"class",label:"Clase",column:"Grupo",prefix:"Clase "}],sections:[{id:"attention",label:"Señales de acoso",order:1},{id:"relations",label:"Relaciones",order:3},{id:"additional",label:"Información complementaria",order:4}],networks:[{id:"relaciones",sources:[{column:"redes1",routeColumn:"dia",routeValue:"Par",evidenceColumn:"eredes1"},{column:"redes2",routeColumn:"dia",routeValue:"Impar",evidenceColumn:"eredes2"}],laterColumns:[],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:["Error en relación"],allowSelf:!1,maxOthers:null,relations:[{id:"positive",label:"Buena relación"},{id:"negative",label:"Mala relación"}],labels:[{input:"Buena relación",relation:"positive",weight:1},{input:"Muy buena relación",relation:"positive",weight:2},{input:"Mala relación",relation:"negative",weight:1},{input:"Muy mala relación",relation:"negative",weight:2}],defaultRelation:"",defaultWeight:1},{id:"acoso",sources:[{column:"bullying"}],laterColumns:["fqbullying","stopbullying","conductas","mediador"],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:[],allowSelf:!0,maxOthers:null,relations:[{id:"mention",label:"Mención de acoso"}],labels:[],defaultRelation:"mention",defaultWeight:1},{id:"mediacion",sources:[{column:"mediador",evidenceColumn:"emediador"}],laterColumns:[],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:["Error en relación"],allowSelf:!0,maxOthers:null,relations:[{id:"positive",label:"Buena mediación"},{id:"negative",label:"Mala mediación"}],labels:[{input:"Buena mediación",relation:"positive",weight:1},{input:"Muy buena mediación",relation:"positive",weight:2},{input:"Mala mediación",relation:"negative",weight:1},{input:"Muy mala mediación",relation:"negative",weight:2}],defaultRelation:"",defaultWeight:1}],indicators:[{id:"acoso_declarado",label:"Declaración de acoso",question:"¿Declara haber sufrido acoso?",type:"categorical",section_id:"attention",order:1,summary:!0,levels:["center","course","class","student"],operation:"self",network:"acoso",options:[{id:"si",label:"Sí"},{id:"no",label:"No"}]},{id:"buenas_recibidas",label:"Buenas relaciones recibidas",question:"¿Cuántas personas indican una buena relación?",type:"scale",section_id:"relations",order:1,summary:!0,levels:["center","course","class","student"],operation:"received",direction:"higher_better",network:"relaciones",relation:"positive",raw_unit:"personas"},{id:"malas_recibidas",label:"Malas relaciones recibidas",question:"¿Cuántas personas indican una mala relación?",type:"scale",section_id:"relations",order:2,summary:!0,levels:["center","course","class","student"],operation:"received",direction:"lower_better",network:"relaciones",relation:"negative",raw_unit:"personas"},{id:"participacion",label:"Participación",question:"¿Ha respondido al cuestionario?",type:"categorical",section_id:"additional",order:2,summary:!1,levels:["center","course","class","student"],operation:"participation",terms:[{id:"start",sources:[{column:"start"}],stripPrefix:!0},{id:"end",sources:[{column:"end"}],stripPrefix:!0}],options:[{id:"completa",label:"Respuesta completa"},{id:"parcial",label:"Respuesta parcial"},{id:"sin_respuesta",label:"Sin respuesta"}]},{id:"relaciones",label:"Red de relaciones",question:"¿Cómo se relacionan los estudiantes?",type:"network",section_id:"additional",order:5,summary:!1,levels:["center","course","class","student"],operation:"network",network:"relaciones"},{id:"red_acoso",label:"Menciones de posible acoso",question:"¿Quién recibe menciones de posible acoso?",type:"network",section_id:"additional",order:6,summary:!1,levels:["class"],operation:"network",network:"acoso"},{id:"red_mediacion",label:"Nominaciones de mediación",question:"¿A quién nombran para mediar?",type:"network",section_id:"additional",order:7,summary:!1,levels:["class"],operation:"network",network:"mediacion"}]},esencial:{version:1,datasetId:"dovela-convivencia-wave1",title:"Una primera mirada",synthetic:!1,period:{id:"2026-10",label:"Octubre de 2026"},identity:{id:"Usuario Id",displayCode:"Alumno Id",name:"",surname:"",labelMode:"code"},hierarchy:[{id:"center",label:"Centro",column:"Estudio",prefix:"Centro "},{id:"course",label:"Curso",column:"Curso",prefix:""},{id:"class",label:"Clase",column:"Grupo",prefix:"Clase "}],sections:[{id:"wellbeing",label:"Bienestar",order:2},{id:"relations",label:"Relaciones",order:3},{id:"additional",label:"Información complementaria",order:4}],networks:[{id:"relaciones",sources:[{column:"redes1",routeColumn:"dia",routeValue:"Par",evidenceColumn:"eredes1"},{column:"redes2",routeColumn:"dia",routeValue:"Impar",evidenceColumn:"eredes2"}],laterColumns:[],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:["Error en relación"],allowSelf:!1,maxOthers:null,relations:[{id:"positive",label:"Buena relación"},{id:"negative",label:"Mala relación"}],labels:[{input:"Buena relación",relation:"positive",weight:1},{input:"Muy buena relación",relation:"positive",weight:2},{input:"Mala relación",relation:"negative",weight:1},{input:"Muy mala relación",relation:"negative",weight:2}],defaultRelation:"",defaultWeight:1}],indicators:[{id:"bienestar",label:"Bienestar",question:"¿Cómo ha sido su bienestar?",type:"scale",section_id:"wellbeing",order:1,summary:!0,levels:["center","course","class","student"],operation:"sum",direction:"higher_better",raw_unit:"puntos de 0 a 12",terms:[{id:"centro",sources:[{column:"general"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],min:0,max:4},{id:"diversion",sources:[{column:"fun"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],min:0,max:4},{id:"soledad",sources:[{column:"alone"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],reverse:!0,min:0,max:4}]},{id:"buenas_recibidas",label:"Buenas relaciones recibidas",question:"¿Cuántas personas indican una buena relación?",type:"scale",section_id:"relations",order:1,summary:!0,levels:["center","course","class","student"],operation:"received",direction:"higher_better",network:"relaciones",relation:"positive",raw_unit:"personas"},{id:"participacion",label:"Participación",question:"¿Ha respondido al cuestionario?",type:"categorical",section_id:"additional",order:2,summary:!1,levels:["center","course","class","student"],operation:"participation",terms:[{id:"start",sources:[{column:"start"}],stripPrefix:!0},{id:"end",sources:[{column:"end"}],stripPrefix:!0}],options:[{id:"completa",label:"Respuesta completa"},{id:"parcial",label:"Respuesta parcial"},{id:"sin_respuesta",label:"Sin respuesta"}]}]},isat:{version:1,datasetId:"dovela-isat-t1",title:"Bienestar y adaptación universitaria",synthetic:!1,period:{id:"2026-10",label:"Octubre de 2026"},identity:{id:"Usuario Id",displayCode:"Alumno Id",name:"",surname:"",labelMode:"code"},hierarchy:[{id:"center",label:"Centro",column:"Estudio",prefix:"Centro "},{id:"course",label:"Curso",column:"Curso",prefix:""},{id:"class",label:"Clase",column:"Grupo",prefix:"Clase "}],sections:[{id:"wellbeing",label:"Bienestar",order:2},{id:"relations",label:"Relaciones",order:3},{id:"additional",label:"Información complementaria",order:4}],networks:[{id:"relaciones",sources:[{column:"redes1",routeColumn:"dia",routeValue:"Par",evidenceColumn:"eredes1"},{column:"redes2",routeColumn:"dia",routeValue:"Impar",evidenceColumn:"eredes2"}],laterColumns:[],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:["Error en relación"],allowSelf:!1,maxOthers:null,relations:[{id:"positive",label:"Buena relación"},{id:"negative",label:"Mala relación"}],labels:[{input:"Buena relación",relation:"positive",weight:1},{input:"Muy buena relación",relation:"positive",weight:2},{input:"Mala relación",relation:"negative",weight:1},{input:"Muy mala relación",relation:"negative",weight:2}],defaultRelation:"",defaultWeight:1}],indicators:[{id:"bienestar",label:"Bienestar",question:"¿Cómo ha sido su bienestar?",type:"scale",section_id:"wellbeing",order:1,summary:!0,levels:["center","course","class","student"],operation:"sum",direction:"higher_better",raw_unit:"puntos de 0 a 12",terms:[{id:"centro",sources:[{column:"general"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],min:0,max:4},{id:"diversion",sources:[{column:"fun"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],min:0,max:4},{id:"soledad",sources:[{column:"alone"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],reverse:!0,min:0,max:4}]},{id:"buenas_recibidas",label:"Buenas relaciones recibidas",question:"¿Cuántas personas indican una buena relación?",type:"scale",section_id:"relations",order:1,summary:!0,levels:["center","course","class","student"],operation:"received",direction:"higher_better",network:"relaciones",relation:"positive",raw_unit:"personas"},{id:"malas_recibidas",label:"Malas relaciones recibidas",question:"¿Cuántas personas indican una mala relación?",type:"scale",section_id:"relations",order:2,summary:!0,levels:["center","course","class","student"],operation:"received",direction:"lower_better",network:"relaciones",relation:"negative",raw_unit:"personas"},{id:"participacion",label:"Participación",question:"¿Ha respondido al cuestionario?",type:"categorical",section_id:"additional",order:2,summary:!1,levels:["center","course","class","student"],operation:"participation",terms:[{id:"start",sources:[{column:"start"}],stripPrefix:!0},{id:"end",sources:[{column:"end"}],stripPrefix:!0}],options:[{id:"completa",label:"Respuesta completa"},{id:"parcial",label:"Respuesta parcial"},{id:"sin_respuesta",label:"Sin respuesta"}]},{id:"relaciones",label:"Red de relaciones",question:"¿Cómo se relacionan los estudiantes?",type:"network",section_id:"additional",order:5,summary:!1,levels:["center","course","class","student"],operation:"network",network:"relaciones"},{id:"dificultad",label:"Dificultades académicas",question:"Dificultades académicas ¿Qué indican las respuestas?",type:"categorical",section_id:"additional",order:6,summary:!1,levels:["center","course","class","student"],operation:"category",terms:[{id:"respuesta",sources:[{column:"dificultad"}],stripPrefix:!0,map:[{input:"Sí",output:"si"},{input:"No",output:"no"}]}],options:[{id:"si",label:"Sí"},{id:"no",label:"No"}]},{id:"continuidad",label:"Continuidad de los estudios",question:"Continuidad de los estudios ¿Qué indican las respuestas?",type:"categorical",section_id:"additional",order:6,summary:!1,levels:["center","course","class","student"],operation:"category",terms:[{id:"respuesta",sources:[{column:"abandono"}],stripPrefix:!0,map:[{input:"No",output:"no"},{input:"Sí, alguna vez",output:"alguna_vez"},{input:"Sí, varias veces",output:"varias_veces"},{input:"Sí, lo estoy considerando actualmente",output:"actualmente"}]}],options:[{id:"no",label:"No"},{id:"alguna_vez",label:"Sí, alguna vez"},{id:"varias_veces",label:"Sí, varias veces"},{id:"actualmente",label:"Sí, lo estoy considerando actualmente"}]}]}},window.DOVELA_PRESET={version:1,datasetId:"dovela-convivencia-wave1",title:"Informe de relaciones y bienestar",synthetic:!1,period:{id:"2026-10",label:"Octubre de 2026"},identity:{id:"Usuario Id",displayCode:"Alumno Id",name:"",surname:"",labelMode:"code"},hierarchy:[{id:"center",label:"Centro",column:"Estudio",prefix:"Centro "},{id:"course",label:"Curso",column:"Curso",prefix:""},{id:"class",label:"Clase",column:"Grupo",prefix:"Clase "}],sections:[{id:"attention",label:"Señales de acoso",order:1},{id:"wellbeing",label:"Bienestar",order:2},{id:"relations",label:"Relaciones",order:3},{id:"additional",label:"Información complementaria",order:4}],networks:[{id:"relaciones",sources:[{column:"redes1",routeColumn:"dia",routeValue:"Par",evidenceColumn:"eredes1"},{column:"redes2",routeColumn:"dia",routeValue:"Impar",evidenceColumn:"eredes2"}],laterColumns:[],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:["Error en relación"],allowSelf:!1,maxOthers:null,relations:[{id:"positive",label:"Buena relación"},{id:"negative",label:"Mala relación"}],labels:[{input:"Buena relación",relation:"positive",weight:1},{input:"Muy buena relación",relation:"positive",weight:2},{input:"Mala relación",relation:"negative",weight:1},{input:"Muy mala relación",relation:"negative",weight:2}],defaultRelation:"",defaultWeight:1},{id:"acoso",sources:[{column:"bullying"}],laterColumns:["fqbullying","stopbullying","conductas","mediador"],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:[],allowSelf:!0,maxOthers:null,relations:[{id:"mention",label:"Mención de acoso"}],labels:[],defaultRelation:"mention",defaultWeight:1},{id:"mediacion",sources:[{column:"mediador",evidenceColumn:"emediador"}],laterColumns:[],noneValues:["Nadie","Ninguno","Ninguna"],invalidLabels:["Error en relación"],allowSelf:!0,maxOthers:null,relations:[{id:"positive",label:"Buena mediación"},{id:"negative",label:"Mala mediación"}],labels:[{input:"Buena mediación",relation:"positive",weight:1},{input:"Muy buena mediación",relation:"positive",weight:2},{input:"Mala mediación",relation:"negative",weight:1},{input:"Muy mala mediación",relation:"negative",weight:2}],defaultRelation:"",defaultWeight:1}],indicators:[{id:"acoso_declarado",label:"Declaración de acoso",question:"¿Declara haber sufrido acoso?",type:"categorical",section_id:"attention",order:1,summary:!0,levels:["center","course","class","student"],operation:"self",network:"acoso",options:[{id:"si",label:"Sí"},{id:"no",label:"No"}]},{id:"acoso_dos_menciones",label:"Dos o más menciones de acoso",question:"¿Cuántos estudiantes reciben dos o más menciones de acoso?",type:"categorical",section_id:"attention",order:2,summary:!0,levels:["center","course","class"],operation:"received_flag",network:"acoso",threshold:2,options:[{id:"si",label:"Sí"},{id:"no",label:"No"}]},{id:"menciones_acoso",label:"Menciones de compañeros",question:"¿Cuántas personas mencionan que sufre acoso?",type:"scale",section_id:"attention",order:3,summary:!0,levels:["student"],operation:"received",direction:"lower_better",network:"acoso",raw_unit:"personas"},{id:"bienestar",label:"Bienestar",question:"¿Cómo ha sido su bienestar?",type:"scale",section_id:"wellbeing",order:1,summary:!0,levels:["center","course","class","student"],operation:"sum",direction:"higher_better",raw_unit:"puntos de 0 a 12",terms:[{id:"centro",sources:[{column:"general"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],min:0,max:4},{id:"diversion",sources:[{column:"fun"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],min:0,max:4},{id:"soledad",sources:[{column:"alone"}],stripPrefix:!0,map:[{input:"Nunca",output:0},{input:"Casi nunca",output:1},{input:"Algunas veces",output:2},{input:"Casi siempre",output:3},{input:"Siempre",output:4}],reverse:!0,min:0,max:4}]},{id:"buenas_recibidas",label:"Buenas relaciones recibidas",question:"¿Cuántas personas indican una buena relación?",type:"scale",section_id:"relations",order:1,summary:!0,levels:["center","course","class","student"],operation:"received",direction:"higher_better",network:"relaciones",relation:"positive",raw_unit:"personas"},{id:"malas_recibidas",label:"Malas relaciones recibidas",question:"¿Cuántas personas indican una mala relación?",type:"scale",section_id:"relations",order:2,summary:!0,levels:["center","course","class","student"],operation:"received",direction:"lower_better",network:"relaciones",relation:"negative",raw_unit:"personas"},{id:"crt",label:"Test de impulsividad",question:"¿Cuántas preguntas ha acertado?",type:"scale",section_id:"additional",order:1,summary:!1,levels:["center","course","class","student"],operation:"correct",direction:"higher_better",raw_unit:"aciertos de 0 a 3",terms:[{id:"carrera",sources:[{column:"carrera1",routeColumn:"dia",routeValue:"Par"},{column:"carrera2",routeColumn:"dia",routeValue:"Impar"}],stripPrefix:!0,correct:["2","2º","2ª","2°","segundo","segunda"]},{id:"emilia",sources:[{column:"emilia1",routeColumn:"dia",routeValue:"Par"},{column:"emilia2",routeColumn:"dia",routeValue:"Impar"}],stripPrefix:!0,correct:["Emilia","Se llama Emilia","La tercera hija se llama Emilia"]},{id:"library",sources:[{column:"library1",routeColumn:"dia",routeValue:"Par"},{column:"library2",routeColumn:"dia",routeValue:"Impar"}],stripPrefix:!0,correct:["47","47 días","día 47","el día 47"]}]},{id:"participacion",label:"Participación",question:"¿Ha respondido al cuestionario?",type:"categorical",section_id:"additional",order:2,summary:!1,levels:["center","course","class","student"],operation:"participation",terms:[{id:"start",sources:[{column:"start"}],stripPrefix:!0},{id:"end",sources:[{column:"end"}],stripPrefix:!0}],options:[{id:"completa",label:"Respuesta completa"},{id:"parcial",label:"Respuesta parcial"},{id:"sin_respuesta",label:"Sin respuesta"}]},{id:"mediacion_recibida",label:"Buenas mediaciones recibidas",question:"¿Cuántas personas indican una buena mediación?",type:"scale",section_id:"additional",order:3,summary:!1,levels:["center","course","class","student"],operation:"received",direction:"higher_better",network:"mediacion",relation:"positive",raw_unit:"personas"},{id:"mediacion_negativa_recibida",label:"Malas mediaciones recibidas",question:"¿Cuántas personas indican una mala mediación?",type:"scale",section_id:"additional",order:4,summary:!1,levels:["center","course","class","student"],operation:"received",direction:"lower_better",network:"mediacion",relation:"negative",raw_unit:"personas"},{id:"relaciones",label:"Red de relaciones",question:"¿Cómo se relacionan los estudiantes?",type:"network",section_id:"additional",order:5,summary:!1,levels:["center","course","class","student"],operation:"network",network:"relaciones"}]},window.DOVELA_DEMO={sheetName:"Users",headers:["Usuario Id","Alumno Id","Estudio","Curso","Grupo","Sexo","Año","Ruta","start","privacy","edia","dia","idia","eredes1","iredes1","redes1","carrera1","icarrera1","emilia1","iemilia1","library1","ilibrary1","ebeliefs1","ibeliefs1","beliefs1","egeneral","general","igeneral","efun","fun","ifun","ealone","alone","ialone","epopular","ipopular","popular","ecentral","icentral","central","siblings","isiblings","brothers","sisters","ibrothersisters","posicion","iposicion","emes","mes","imes","ebullying","ibullying","emalestar","imalestar","bullying","fqbullying","stopbullying","conductas","emediador","imediador","mediador","ebeliefs2","ibeliefs2","beliefs2","carrera2","icarrera2","emilia2","iemilia2","library2","ilibrary2","eredes2","iredes2","redes2","end"],rows:[{"Usuario Id":"D701-001","Alumno Id":"1ESOA01",Estudio:"6701",Curso:"1º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-002 (Muy buena relación) | D701-003 (Buena relación) | D701-004 (Mala relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-002 (Muy buena relación) | D701-003 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D701-001 | D701-002 | D701-003 | D701-004 | D701-005 | D701-006 | D701-007 | D701-008 | D701-009 | D701-010 | D701-011 | D701-012 | D701-013 | D701-014 | D701-015 | D701-016 | D701-017",fqbullying:"2026-10-21 09:00:00 -> Dos o tres veces al mes",stopbullying:"2026-10-21 09:00:00 -> Difícil",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> Nadie",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-002","Alumno Id":"1ESOA02",Estudio:"6701",Curso:"1º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D701-003",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-003 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-003 (Muy buena relación) | D701-004 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-003 (Muy buena relación) | D701-004 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-003","Alumno Id":"1ESOA03",Estudio:"6701",Curso:"1º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-004 (Muy buena relación) | D701-005 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-004 (Muy buena relación) | D701-005 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-004 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-004","Alumno Id":"1ESOA04",Estudio:"6701",Curso:"1º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D701-003",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-005 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-005 (Muy buena relación) | D701-006 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-005 (Muy buena relación) | D701-006 (Buena relación) | D701-001 (Mala relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-005","Alumno Id":"1ESOA05",Estudio:"6701",Curso:"1º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-006 (Muy buena relación) | D701-001 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-006 (Muy buena relación) | D701-001 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Algunas veces",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-006 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-006","Alumno Id":"1ESOA06",Estudio:"6701",Curso:"1º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D701-008",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-001 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-001 (Muy buena relación) | D701-002 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-001 (Muy buena relación) | D701-002 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-007","Alumno Id":"1ESOB01",Estudio:"6701",Curso:"1º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-008 (Muy buena relación) | D701-009 (Buena relación) | D701-010 (Mala relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-008 (Muy buena relación) | D701-009 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D701-008",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-008 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-008","Alumno Id":"1ESOB02",Estudio:"6701",Curso:"1º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> Nadie",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-009 (Muy buena relación) | D701-010 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-009 (Muy buena relación) | D701-010 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-009","Alumno Id":"1ESOB03",Estudio:"6701",Curso:"1º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-010 (Muy buena relación) | D701-011 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-010 (Muy buena relación) | D701-011 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-010 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-010","Alumno Id":"1ESOB04",Estudio:"6701",Curso:"1º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Algunas veces",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D701-010",fqbullying:"2026-10-21 09:00:00 -> Dos o tres veces al mes",stopbullying:"2026-10-21 09:00:00 -> Difícil",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-011 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-011 (Muy buena relación) | D701-012 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-011 (Muy buena relación) | D701-012 (Buena relación) | D701-007 (Mala relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-011","Alumno Id":"1ESOB05",Estudio:"6701",Curso:"1º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-012 (Muy buena relación) | D701-007 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-012 (Muy buena relación) | D701-007 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-012 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-012","Alumno Id":"1ESOB06",Estudio:"6701",Curso:"1º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> Nadie",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-007 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-007 (Muy buena relación) | D701-008 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-007 (Muy buena relación) | D701-008 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-013","Alumno Id":"2ESOA01",Estudio:"6701",Curso:"2º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-014 (Muy buena relación) | D701-015 (Buena relación) | D701-016 (Mala relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-014 (Muy buena relación) | D701-015 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-014 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-014","Alumno Id":"2ESOA02",Estudio:"6701",Curso:"2º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-015 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-015 (Muy buena relación) | D701-016 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-015 (Muy buena relación) | D701-016 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-015","Alumno Id":"2ESOA03",Estudio:"6701",Curso:"2º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-016 (Muy buena relación) | D701-017 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-016 (Muy buena relación) | D701-017 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Algunas veces",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> Nadie",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-016","Alumno Id":"2ESOA04",Estudio:"6701",Curso:"2º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-017 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-017 (Muy buena relación) | D701-018 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-017 (Muy buena relación) | D701-018 (Buena relación) | D701-013 (Mala relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-017","Alumno Id":"2ESOA05",Estudio:"6701",Curso:"2º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-018 (Muy buena relación) | D701-013 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-018 (Muy buena relación) | D701-013 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-018 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-018","Alumno Id":"2ESOA06",Estudio:"6701",Curso:"2º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-013 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-013 (Muy buena relación) | D701-014 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-013 (Muy buena relación) | D701-014 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-019","Alumno Id":"2ESOB01",Estudio:"6701",Curso:"2º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-020 (Muy buena relación) | D701-021 (Buena relación) | D701-022 (Mala relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-020 (Muy buena relación) | D701-021 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-020 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-020","Alumno Id":"2ESOB02",Estudio:"6701",Curso:"2º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Algunas veces",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-021 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-021 (Muy buena relación) | D701-022 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D701-021 (Muy buena relación) | D701-022 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-021","Alumno Id":"2ESOB03",Estudio:"6701",Curso:"2º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-022 (Error en relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-022 (Muy buena relación) | D701-023 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-022 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-022","Alumno Id":"2ESOB04",Estudio:"6701",Curso:"2º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> Nadie",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D701-023 (Muy buena relación) | D701-024 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D701-023","Alumno Id":"2ESOB05",Estudio:"6701",Curso:"2º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D701-024 (Muy buena relación) | D701-019 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D701-024 (Muy buena relación) | D701-019 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D701-024 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:""},{"Usuario Id":"D701-024","Alumno Id":"2ESOB06",Estudio:"6701",Curso:"2º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"",privacy:"",edia:"",dia:"",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"",general:"",igeneral:"",efun:"",fun:"",ifun:"",ealone:"",alone:"",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"",emediador:"",imediador:"",mediador:"",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:""},{"Usuario Id":"D702-001","Alumno Id":"1ESOA01",Estudio:"6702",Curso:"1º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-002 (Muy buena relación) | D702-003 (Buena relación) | D702-004 (Mala relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-002 (Muy buena relación) | D702-003 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D702-001 | D702-002 | D702-003 | D702-004 | D702-005 | D702-006 | D702-007 | D702-008 | D702-009 | D702-010 | D702-011 | D702-012 | D702-013 | D702-014 | D702-015 | D702-016 | D702-017",fqbullying:"2026-10-21 09:00:00 -> Dos o tres veces al mes",stopbullying:"2026-10-21 09:00:00 -> Difícil",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> Nadie",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-002","Alumno Id":"1ESOA02",Estudio:"6702",Curso:"1º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D702-003",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-003 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-003 (Muy buena relación) | D702-004 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-003 (Muy buena relación) | D702-004 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-003","Alumno Id":"1ESOA03",Estudio:"6702",Curso:"1º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-004 (Muy buena relación) | D702-005 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-004 (Muy buena relación) | D702-005 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-004 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-004","Alumno Id":"1ESOA04",Estudio:"6702",Curso:"1º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D702-003",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-005 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-005 (Muy buena relación) | D702-006 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-005 (Muy buena relación) | D702-006 (Buena relación) | D702-001 (Mala relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-005","Alumno Id":"1ESOA05",Estudio:"6702",Curso:"1º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-006 (Muy buena relación) | D702-001 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-006 (Muy buena relación) | D702-001 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Algunas veces",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-006 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-006","Alumno Id":"1ESOA06",Estudio:"6702",Curso:"1º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D702-008",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-001 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-001 (Muy buena relación) | D702-002 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-001 (Muy buena relación) | D702-002 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-007","Alumno Id":"1ESOB01",Estudio:"6702",Curso:"1º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-008 (Muy buena relación) | D702-009 (Buena relación) | D702-010 (Mala relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-008 (Muy buena relación) | D702-009 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D702-008",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-008 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-008","Alumno Id":"1ESOB02",Estudio:"6702",Curso:"1º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> Nadie",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-009 (Muy buena relación) | D702-010 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-009 (Muy buena relación) | D702-010 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-009","Alumno Id":"1ESOB03",Estudio:"6702",Curso:"1º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-010 (Muy buena relación) | D702-011 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-010 (Muy buena relación) | D702-011 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-010 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-010","Alumno Id":"1ESOB04",Estudio:"6702",Curso:"1º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Algunas veces",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> D702-010",fqbullying:"2026-10-21 09:00:00 -> Dos o tres veces al mes",stopbullying:"2026-10-21 09:00:00 -> Difícil",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-011 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-011 (Muy buena relación) | D702-012 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-011 (Muy buena relación) | D702-012 (Buena relación) | D702-007 (Mala relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-011","Alumno Id":"1ESOB05",Estudio:"6702",Curso:"1º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-012 (Muy buena relación) | D702-007 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-012 (Muy buena relación) | D702-007 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-012 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-012","Alumno Id":"1ESOB06",Estudio:"6702",Curso:"1º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"2026-10-21 09:00:00 -> Nadie",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-007 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-007 (Muy buena relación) | D702-008 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-007 (Muy buena relación) | D702-008 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-013","Alumno Id":"2ESOA01",Estudio:"6702",Curso:"2º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-014 (Muy buena relación) | D702-015 (Buena relación) | D702-016 (Mala relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-014 (Muy buena relación) | D702-015 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-014 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-014","Alumno Id":"2ESOA02",Estudio:"6702",Curso:"2º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-015 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-015 (Muy buena relación) | D702-016 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-015 (Muy buena relación) | D702-016 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-015","Alumno Id":"2ESOA03",Estudio:"6702",Curso:"2º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-016 (Muy buena relación) | D702-017 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-016 (Muy buena relación) | D702-017 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Algunas veces",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> Nadie",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-016","Alumno Id":"2ESOA04",Estudio:"6702",Curso:"2º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-017 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-017 (Muy buena relación) | D702-018 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-017 (Muy buena relación) | D702-018 (Buena relación) | D702-013 (Mala relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-017","Alumno Id":"2ESOA05",Estudio:"6702",Curso:"2º ESO",Grupo:"A",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-018 (Muy buena relación) | D702-013 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-018 (Muy buena relación) | D702-013 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-018 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-018","Alumno Id":"2ESOA06",Estudio:"6702",Curso:"2º ESO",Grupo:"A",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-013 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-013 (Muy buena relación) | D702-014 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-013 (Muy buena relación) | D702-014 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-019","Alumno Id":"2ESOB01",Estudio:"6702",Curso:"2º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-020 (Muy buena relación) | D702-021 (Buena relación) | D702-022 (Mala relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-020 (Muy buena relación) | D702-021 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-020 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-020","Alumno Id":"2ESOB02",Estudio:"6702",Curso:"2º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi nunca",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Algunas veces",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-021 (Buena mediación)",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-021 (Muy buena relación) | D702-022 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> María",iemilia2:"",library2:"2026-10-21 09:00:00 -> 24",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"2026-10-21 09:00:00 -> D702-021 (Muy buena relación) | D702-022 (Buena relación)",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-021","Alumno Id":"2ESOB03",Estudio:"6702",Curso:"2º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-022 (Error en relación)",carrera1:"2026-10-21 09:00:00 -> Segundo",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> Emilia",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-022 (Muy buena relación) | D702-023 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi nunca",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Algunas veces",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Casi siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-022 (Mala mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-022","Alumno Id":"2ESOB04",Estudio:"6702",Curso:"2º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Impar",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Algunas veces",igeneral:"",efun:"2026-10-21 09:00:00",fun:"2026-10-21 09:00:00 -> Casi siempre",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Siempre",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> Nadie",ebeliefs2:"2026-10-21 09:00:00",ibeliefs2:"",beliefs2:"2026-10-21 09:00:00 -> D702-023 (Muy buena relación) | D702-024 (Buena relación)",carrera2:"2026-10-21 09:00:00 -> Primero",icarrera2:"",emilia2:"2026-10-21 09:00:00 -> Emilia",iemilia2:"",library2:"2026-10-21 09:00:00 -> 47",ilibrary2:"",eredes2:"2026-10-21 09:00:00",iredes2:"",redes2:"",end:"2026-10-21 09:00:00"},{"Usuario Id":"D702-023","Alumno Id":"2ESOB05",Estudio:"6702",Curso:"2º ESO",Grupo:"B",Sexo:"Hombre",Año:"2013",Ruta:"Encuesta de prueba",start:"2026-10-21 09:00:00",privacy:"2026-10-21 09:00:00 -> Sí",edia:"2026-10-21 09:00:00",dia:"2026-10-21 09:00:00 -> Par",idia:"",eredes1:"2026-10-21 09:00:00",iredes1:"",redes1:"2026-10-21 09:00:00 -> D702-024 (Muy buena relación) | D702-019 (Buena relación)",carrera1:"2026-10-21 09:00:00 -> Primero",icarrera1:"",emilia1:"2026-10-21 09:00:00 -> María",iemilia1:"",library1:"2026-10-21 09:00:00 -> 47",ilibrary1:"",ebeliefs1:"2026-10-21 09:00:00",ibeliefs1:"",beliefs1:"2026-10-21 09:00:00 -> D702-024 (Muy buena relación) | D702-019 (Buena relación)",egeneral:"2026-10-21 09:00:00",general:"2026-10-21 09:00:00 -> Casi siempre",igeneral:"",efun:"2026-10-21 09:00:00",fun:"",ifun:"",ealone:"2026-10-21 09:00:00",alone:"2026-10-21 09:00:00 -> Nunca",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"2026-10-21 09:00:00",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"2026-10-21 09:00:00 -> Ninguna",emediador:"2026-10-21 09:00:00",imediador:"",mediador:"2026-10-21 09:00:00 -> D702-024 (Buena mediación)",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:""},{"Usuario Id":"D702-024","Alumno Id":"2ESOB06",Estudio:"6702",Curso:"2º ESO",Grupo:"B",Sexo:"Mujer",Año:"2013",Ruta:"Encuesta de prueba",start:"",privacy:"",edia:"",dia:"",idia:"",eredes1:"",iredes1:"",redes1:"",carrera1:"",icarrera1:"",emilia1:"",iemilia1:"",library1:"",ilibrary1:"",ebeliefs1:"",ibeliefs1:"",beliefs1:"",egeneral:"",general:"",igeneral:"",efun:"",fun:"",ifun:"",ealone:"",alone:"",ialone:"",epopular:"",ipopular:"",popular:"",ecentral:"",icentral:"",central:"",siblings:"",isiblings:"",brothers:"",sisters:"",ibrothersisters:"",posicion:"",iposicion:"",emes:"",mes:"",imes:"",ebullying:"",ibullying:"",emalestar:"",imalestar:"",bullying:"",fqbullying:"",stopbullying:"",conductas:"",emediador:"",imediador:"",mediador:"",ebeliefs2:"",ibeliefs2:"",beliefs2:"",carrera2:"",icarrera2:"",emilia2:"",iemilia2:"",library2:"",ilibrary2:"",eredes2:"",iredes2:"",redes2:"",end:""}]},window.DOVELA_CLAVE={html:`<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#f3f6f7">
  <title>CLAVE · ARCO · V1.00</title>
  <!--STYLE-->
<meta name="application-version" content="V1.00"><style>.arco-terms{font-size:.9rem;line-height:1.55;color:#354b50;max-width:100%;overflow-wrap:anywhere;margin:.8rem 0}.arco-terms summary{cursor:pointer;min-height:36px;display:list-item;padding:.35rem 0;text-decoration:underline}.arco-terms-check{display:flex!important;align-items:flex-start;gap:.6rem;min-height:44px;font-weight:400!important;margin:.65rem 0}.arco-terms-check input{width:20px!important;min-width:20px;height:20px!important;flex:0 0 20px;margin:.25rem 0 0!important;accent-color:#17666c}.arco-terms h3{font-size:1rem;margin:1rem 0 .2rem}.arco-terms p{margin:.35rem 0 .7rem}.arco-terms :focus-visible{outline:3px solid #17666c;outline-offset:3px}.arco-terms-note{font-size:.85rem;color:#41595c}.arco-terms-box{background:#f4f7f7;border:1px solid #d5e0df;border-radius:12px;padding:.8rem}.arco-terms a{color:#15545b;text-decoration:underline}.pdf-actions .arco-terms{max-width:34rem}</style><!--ARCO-ID-HEAD--><style>.arco-language {\r
  display: inline-flex; align-items: center; flex: 0 0 auto; align-self: center;\r
  margin-inline-start: auto; gap: 2px; padding: 2px; color: #173c48;\r
  border: 1px solid #b5c8cb; border-radius: 9px; background: #fff;\r
  font: 650 12px/1.1 var(--arco-font, "Segoe UI", sans-serif);\r
}\r
.arco-language > button {\r
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;\r
  min-width: 47px; min-height: 36px; width: auto; height: auto; margin: 0; padding: 5px 7px;\r
  border: 0; border-radius: 6px; background: transparent; color: #2e505a; box-shadow: none;\r
  cursor: pointer; font: inherit; letter-spacing: 0;\r
}\r
.arco-language > button[aria-pressed=true] {background: #195462; color: #fff}\r
.arco-language > button:focus-visible {outline: 3px solid #07839a; outline-offset: 2px}\r
.arco-language svg {flex: 0 0 18px; width: 18px; height: 12px; border-radius: 1px; overflow: hidden}\r
.arco-file {position:relative;display:flex;align-items:center;gap:.6rem;min-height:44px;min-width:0;max-width:100%;margin:.22rem 0;font:inherit}\r
.arco-file > input[type=file] {position:absolute!important;inset:0;z-index:1;width:100%!important;height:100%!important;min-height:0;margin:0!important;opacity:0;cursor:pointer}\r
.arco-file-action {display:inline-flex;flex:none;align-items:center;padding:.5rem .7rem;border:1px solid #aebfc2;border-radius:6px;color:#234954;background:#f3f7f7;font-size:.86rem}\r
.arco-file-name {font-size:.84rem;overflow-wrap:anywhere;min-width:0}\r
.arco-file:focus-within .arco-file-action {outline:3px solid #07839a;outline-offset:2px}\r
.arco-file:has(input:disabled){opacity:.6}\r
.arco-language[hidden],.arco-language-status[hidden]{display:none!important}\r
.arco-language-status{font-size:.86rem;color:#364f57; margin:6px 12px}\r
.arco-language-status button{font:inherit;text-decoration:underline;background:none;border:0;color:inherit;cursor:pointer}\r
@media(min-width:761px){.site-header .arco-language{margin-inline-start:0}}\r
@media(max-width:760px){\r
  header:has(> .arco-language),.bar-inner:has(> .arco-language){flex-wrap:wrap;row-gap:6px}\r
  .arco-language{order:0}\r
  .arco-language > button{min-height:37px;min-width:39px;padding:4px 5px}\r
  .arco-language svg{width:15px;flex-basis:15px;height:10px}\r
  .site-header .arco-language{order:0;margin-inline-start:auto}\r
  .bar-inner:has(> .arco-language) .actions{order:1}\r
}\r
@media(forced-colors:active){.arco-language > button[aria-pressed=true]{outline:2px solid Highlight;outline-offset:-3px}}\r
@media print{.arco-language,.arco-language-status{display:none!important}}\r
\r
@media(max-width:760px){\r
  header.top:has(> .arco-language), header.topbar:has(> .arco-language){\r
    display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;\r
  }\r
  header.top > .arco-language, header.topbar > .arco-language{grid-column:2;grid-row:1;justify-self:end}\r
  header.top > .brand, header.topbar > .brand{grid-column:1;grid-row:1}\r
  header.top > button, header.topbar > button{grid-column:1 / -1;justify-self:end}\r
  header.top > .local{grid-column:1 / -1}\r
}\r
</style><script type="application/json" id="arco-i18n-data"><!--ARCO-PREVIEW-DICTIONARY--><\/script><!--/ARCO-ID--></head>
<body>
  <a class="skip-link" href="#main">Ir al contenido</a>
  <header class="topbar">
    <button id="brand" class="brand" aria-label="ARCO · Volver al inicio y cerrar consulta"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" role="img" aria-labelledby="arco-mark-title arco-mark-desc">
  <title id="arco-mark-title">ARCO</title>
  <desc id="arco-mark-desc">Un arco de tres piezas, símbolo de recogida, preparación y consulta conectadas.</desc>
  <path fill="#146A70" d="M10 83V48a38 38 0 0 1 23-35l7 18a19 19 0 0 0-11 17v35z"/>
  <path fill="#A86C16" d="M37 11a38 38 0 0 1 22 0l-5 19a19 19 0 0 0-12 0z"/>
  <path fill="#163847" d="M63 13a38 38 0 0 1 23 35v35H67V48a19 19 0 0 0-11-17z"/>
</svg>
<span>ARCO <small>CLAVE</small></span></button>
    <span class="local-label"><span aria-hidden="true">●</span> Consulta local</span>
    <button id="close-query" class="button quiet" hidden>Cerrar consulta</button>
  <!--ARCO-ID-SWITCH--><div id="arco-language" class="arco-language" role="group" aria-label="Idioma"><button type="button" lang="es" translate="no" data-arco-lang="es" aria-label="Español" title="Español" aria-pressed="true"><svg aria-hidden="true" focusable="false" viewBox="0 0 30 20"><path fill="#ba1932" d="M0 0h30v20H0z"/><path fill="#ffd24d" d="M0 5h30v10H0z"/></svg>ES</button><button type="button" lang="en-GB" translate="no" data-arco-lang="en" aria-label="English" title="English" aria-pressed="false"><svg aria-hidden="true" focusable="false" viewBox="0 0 60 40" preserveAspectRatio="none"><path fill="#234476" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="m0 0 60 40m0-40L0 40"/><path stroke="#c93b48" stroke-width="2.8" d="m0 0 60 40m0-40L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c93b48" stroke-width="7" d="M30 0v40M0 20h60"/></svg>EN</button></div><!--/ARCO-ID--></header><!--ARCO-ID-STATUS--><p id="arco-language-status" class="arco-language-status" role="status" hidden><span>Idioma no disponible / Language unavailable.</span> <button type="button" data-arco-retry>Reintentar / Retry</button></p><!--/ARCO-ID-->
  <main id="main" tabindex="-1">
    <section id="welcome" class="welcome">
      <div class="welcome-story">
        
        <p class="welcome-product">CLAVE · La lectura de los datos</p>
        <h1>Una mirada clara.<br>Tu informe, a mano.</h1>
        <p class="intro">Abre tu informe y explora sus resultados, respuestas y relaciones, del conjunto a cada persona.</p>
        <div class="perspectives" aria-label="Niveles de consulta"><span>Organización</span><b aria-hidden="true">→</b><span>Grupo</span><b aria-hidden="true">→</b><span>Persona</span></div>
        <div class="welcome-route"><span class="welcome-route-mark" aria-hidden="true">∩</span><p><strong>Primero, una visión de conjunto.</strong><br>Después, el detalle que necesitas para interpretar cada dato.</p></div>
        <p class="local-explanation">CLAVE consulta el archivo sin enviarlo. Al cerrar se vacía esta vista; los archivos guardados en tu equipo permanecen.</p>
      </div>
      <div class="open-card">
        
        <h2>Archivo y acceso</h2>
        <p id="preview-help" class="field-help" tabindex="-1" hidden>Esta pestaña es una vista previa. Abre CLAVE.html desde la carpeta del programa para consultar un .arco con contraseña. Puedes cerrarla y volver a DOVELA.</p>
        <form id="open-form" aria-describedby="open-error">
          <label for="datafile">Archivo de datos</label>
          <input id="datafile" name="datafile" type="file" accept=".arco" required aria-describedby="file-help open-error">
          <p class="field-help" id="file-help">Selecciona el archivo .arco preparado con DOVELA.</p>
          <label for="password">Contraseña del archivo</label>
          <input id="password" name="password" type="password" required maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="open-error">
          <div class="arco-terms"><label class="arco-terms-check" for="terms-open"><input id="terms-open" type="checkbox" required><span>He leído las condiciones de uso y me comprometo a consultar estos datos dentro de mis funciones y a preservar su confidencialidad.</span></label><details><summary>Leer condiciones de uso</summary><div class="arco-terms-box"><p class="arco-terms-note">Borrador local · 2026-10-28-borrador-2</p><h3>Titular y contacto del proyecto</h3><p>Antonio Alfonso · aalfonso@us.es. Institución de vinculación académica: Universidad de Sevilla. Esta vinculación no atribuye a la Universidad la titularidad del servicio, la responsabilidad del tratamiento ni un aval institucional.</p><h3>Estado del texto</h3><p>Borrador para revisión local. Deben completarse los datos legales del prestador y la información de privacidad de cada tratamiento. Este texto no constituye todavía un aviso legal ni una política de privacidad completos. La titularidad del servicio no determina por sí sola quién es responsable del tratamiento de los datos de un centro.</p><h3>Investigación y evaluación ética</h3><p>Estas condiciones no acreditan aprobación ética. Cuando ARCO se utilice en una investigación con personas o datos personales, el estudio deberá contar con la evaluación y autorizaciones que le correspondan antes de iniciarse. Las casillas de la aplicación no sustituyen la información a participantes, los consentimientos o asentimientos aplicables ni la autorización del centro.</p><h3>Finalidad y límites del informe</h3><p>ARCO presenta una fotografía de los datos disponibles para el ámbito y periodo seleccionados. Las olas se consultan por separado; el informe no se actualiza automáticamente ni describe necesariamente la situación actual. Los resultados dependen de las respuestas, la participación, la calidad del archivo y la configuración aplicada. Una ausencia de datos no equivale a ausencia de dificultades.</p><h3>Interpretación profesional</h3><p>La interpretación y las actuaciones corresponden a profesionales competentes, atendiendo al contexto y a otras evidencias. La herramienta no emite diagnósticos ni determina por sí sola la existencia o ausencia de acoso. No debe ser la única base de sanciones, etiquetas o decisiones con efectos relevantes sobre estudiantes. Una señal requiere revisión; su ausencia no justifica desatender una comunicación ni sustituye los protocolos de protección del centro.</p><h3>Uso autorizado</h3><p>Quien carga, consulta o entrega información declara actuar con autorización y dentro de las funciones que tiene asignadas. Debe utilizar únicamente los datos necesarios para la finalidad acordada, revisar el centro, periodo y ámbito, y comunicar errores por el canal autorizado. Poseer un archivo o una contraseña no concede por sí solo autorización para cualquier uso.</p><h3>Confidencialidad y distribución</h3><p>No se publicarán resultados identificables, clasificaciones de estudiantes ni capturas en canales no autorizados. Antes de entregar un informe se revisarán los destinatarios, los ámbitos y el permiso de exportación. Los informes y las claves se custodiarán separados y se compartirán por canales autorizados, según las instrucciones y los plazos de conservación del centro. Al terminar se cerrará la consulta, incluidas las vistas previas abiertas.</p><h3>PDF y copias</h3><p>El PDF contiene una copia del ámbito y periodo visibles. CLAVE crea una contraseña aleatoria para los PDF de cada consulta. Entrega la contraseña por separado. Los archivos descargados permanecen en el dispositivo tras cerrar la sesión.</p><h3>Procesamiento y privacidad</h3><p>En esta edición, DOVELA y CLAVE procesan los archivos seleccionados en el navegador sin remitir su contenido a un servidor de ARCO. No se guardan encuestas, claves ni aceptaciones de forma persistente por estas aplicaciones. Esto no elimina los archivos descargados ni las pestañas de vista previa abiertas. La visita a la web sí implica solicitudes al proveedor de alojamiento; no debe describirse como ausencia de toda comunicación por internet.</p><h3>Responsabilidades de cada parte</h3><p>El centro o la entidad que corresponda determina la finalidad, la legitimación, las personas autorizadas, la conservación y la información a participantes según su intervención real. El usuario debe seguir esas instrucciones y actuar con diligencia. El equipo proveedor, los autores y las instituciones vinculadas conservan las obligaciones que legal o contractualmente les correspondan. Esta declaración no traslada al usuario responsabilidades ajenas, no exonera de defectos imputables ni limita derechos irrenunciables.</p><h3>Qué significa marcar la casilla</h3><p>La casilla expresa una declaración de lectura y compromiso de uso en esta sesión. No sustituye el consentimiento de estudiantes o familias cuando sea necesario, la base jurídica del tratamiento, un contrato con el centro ni los acuerdos entre responsables y encargados. No se envía ni conserva un registro probatorio de aceptación, ni se verifica la identidad de quien marca la casilla.</p><h3>Incidencias</h3><p>Ante errores de datos o indicios de acceso o difusión no autorizados, se debe suspender el uso o la distribución afectados y comunicarlo al responsable designado por el centro, mediante su canal establecido. No se incluirán datos de estudiantes ni claves en solicitudes de soporte por canales no autorizados.</p><a download="ARCO-condiciones-2026-10-28-borrador-2.txt" href="data:text/plain;charset=utf-8,Condiciones%20de%20uso%20y%20confidencialidad%0AVersi%C3%B3n%202026-10-28-borrador-2%0A%0ATitular%20y%20contacto%20del%20proyecto%0AAntonio%20Alfonso%20%C2%B7%20aalfonso%40us.es.%20Instituci%C3%B3n%20de%20vinculaci%C3%B3n%20acad%C3%A9mica%3A%20Universidad%20de%20Sevilla.%20Esta%20vinculaci%C3%B3n%20no%20atribuye%20a%20la%20Universidad%20la%20titularidad%20del%20servicio%2C%20la%20responsabilidad%20del%20tratamiento%20ni%20un%20aval%20institucional.%0A%0AEstado%20del%20texto%0ABorrador%20para%20revisi%C3%B3n%20local.%20Deben%20completarse%20los%20datos%20legales%20del%20prestador%20y%20la%20informaci%C3%B3n%20de%20privacidad%20de%20cada%20tratamiento.%20Este%20texto%20no%20constituye%20todav%C3%ADa%20un%20aviso%20legal%20ni%20una%20pol%C3%ADtica%20de%20privacidad%20completos.%20La%20titularidad%20del%20servicio%20no%20determina%20por%20s%C3%AD%20sola%20qui%C3%A9n%20es%20responsable%20del%20tratamiento%20de%20los%20datos%20de%20un%20centro.%0A%0AInvestigaci%C3%B3n%20y%20evaluaci%C3%B3n%20%C3%A9tica%0AEstas%20condiciones%20no%20acreditan%20aprobaci%C3%B3n%20%C3%A9tica.%20Cuando%20ARCO%20se%20utilice%20en%20una%20investigaci%C3%B3n%20con%20personas%20o%20datos%20personales%2C%20el%20estudio%20deber%C3%A1%20contar%20con%20la%20evaluaci%C3%B3n%20y%20autorizaciones%20que%20le%20correspondan%20antes%20de%20iniciarse.%20Las%20casillas%20de%20la%20aplicaci%C3%B3n%20no%20sustituyen%20la%20informaci%C3%B3n%20a%20participantes%2C%20los%20consentimientos%20o%20asentimientos%20aplicables%20ni%20la%20autorizaci%C3%B3n%20del%20centro.%0A%0AFinalidad%20y%20l%C3%ADmites%20del%20informe%0AARCO%20presenta%20una%20fotograf%C3%ADa%20de%20los%20datos%20disponibles%20para%20el%20%C3%A1mbito%20y%20periodo%20seleccionados.%20Las%20olas%20se%20consultan%20por%20separado%3B%20el%20informe%20no%20se%20actualiza%20autom%C3%A1ticamente%20ni%20describe%20necesariamente%20la%20situaci%C3%B3n%20actual.%20Los%20resultados%20dependen%20de%20las%20respuestas%2C%20la%20participaci%C3%B3n%2C%20la%20calidad%20del%20archivo%20y%20la%20configuraci%C3%B3n%20aplicada.%20Una%20ausencia%20de%20datos%20no%20equivale%20a%20ausencia%20de%20dificultades.%0A%0AInterpretaci%C3%B3n%20profesional%0ALa%20interpretaci%C3%B3n%20y%20las%20actuaciones%20corresponden%20a%20profesionales%20competentes%2C%20atendiendo%20al%20contexto%20y%20a%20otras%20evidencias.%20La%20herramienta%20no%20emite%20diagn%C3%B3sticos%20ni%20determina%20por%20s%C3%AD%20sola%20la%20existencia%20o%20ausencia%20de%20acoso.%20No%20debe%20ser%20la%20%C3%BAnica%20base%20de%20sanciones%2C%20etiquetas%20o%20decisiones%20con%20efectos%20relevantes%20sobre%20estudiantes.%20Una%20se%C3%B1al%20requiere%20revisi%C3%B3n%3B%20su%20ausencia%20no%20justifica%20desatender%20una%20comunicaci%C3%B3n%20ni%20sustituye%20los%20protocolos%20de%20protecci%C3%B3n%20del%20centro.%0A%0AUso%20autorizado%0AQuien%20carga%2C%20consulta%20o%20entrega%20informaci%C3%B3n%20declara%20actuar%20con%20autorizaci%C3%B3n%20y%20dentro%20de%20las%20funciones%20que%20tiene%20asignadas.%20Debe%20utilizar%20%C3%BAnicamente%20los%20datos%20necesarios%20para%20la%20finalidad%20acordada%2C%20revisar%20el%20centro%2C%20periodo%20y%20%C3%A1mbito%2C%20y%20comunicar%20errores%20por%20el%20canal%20autorizado.%20Poseer%20un%20archivo%20o%20una%20contrase%C3%B1a%20no%20concede%20por%20s%C3%AD%20solo%20autorizaci%C3%B3n%20para%20cualquier%20uso.%0A%0AConfidencialidad%20y%20distribuci%C3%B3n%0ANo%20se%20publicar%C3%A1n%20resultados%20identificables%2C%20clasificaciones%20de%20estudiantes%20ni%20capturas%20en%20canales%20no%20autorizados.%20Antes%20de%20entregar%20un%20informe%20se%20revisar%C3%A1n%20los%20destinatarios%2C%20los%20%C3%A1mbitos%20y%20el%20permiso%20de%20exportaci%C3%B3n.%20Los%20informes%20y%20las%20claves%20se%20custodiar%C3%A1n%20separados%20y%20se%20compartir%C3%A1n%20por%20canales%20autorizados%2C%20seg%C3%BAn%20las%20instrucciones%20y%20los%20plazos%20de%20conservaci%C3%B3n%20del%20centro.%20Al%20terminar%20se%20cerrar%C3%A1%20la%20consulta%2C%20incluidas%20las%20vistas%20previas%20abiertas.%0A%0APDF%20y%20copias%0AEl%20PDF%20contiene%20una%20copia%20del%20%C3%A1mbito%20y%20periodo%20visibles.%20CLAVE%20crea%20una%20contrase%C3%B1a%20aleatoria%20para%20los%20PDF%20de%20cada%20consulta.%20Entrega%20la%20contrase%C3%B1a%20por%20separado.%20Los%20archivos%20descargados%20permanecen%20en%20el%20dispositivo%20tras%20cerrar%20la%20sesi%C3%B3n.%0A%0AProcesamiento%20y%20privacidad%0AEn%20esta%20edici%C3%B3n%2C%20DOVELA%20y%20CLAVE%20procesan%20los%20archivos%20seleccionados%20en%20el%20navegador%20sin%20remitir%20su%20contenido%20a%20un%20servidor%20de%20ARCO.%20No%20se%20guardan%20encuestas%2C%20claves%20ni%20aceptaciones%20de%20forma%20persistente%20por%20estas%20aplicaciones.%20Esto%20no%20elimina%20los%20archivos%20descargados%20ni%20las%20pesta%C3%B1as%20de%20vista%20previa%20abiertas.%20La%20visita%20a%20la%20web%20s%C3%AD%20implica%20solicitudes%20al%20proveedor%20de%20alojamiento%3B%20no%20debe%20describirse%20como%20ausencia%20de%20toda%20comunicaci%C3%B3n%20por%20internet.%0A%0AResponsabilidades%20de%20cada%20parte%0AEl%20centro%20o%20la%20entidad%20que%20corresponda%20determina%20la%20finalidad%2C%20la%20legitimaci%C3%B3n%2C%20las%20personas%20autorizadas%2C%20la%20conservaci%C3%B3n%20y%20la%20informaci%C3%B3n%20a%20participantes%20seg%C3%BAn%20su%20intervenci%C3%B3n%20real.%20El%20usuario%20debe%20seguir%20esas%20instrucciones%20y%20actuar%20con%20diligencia.%20El%20equipo%20proveedor%2C%20los%20autores%20y%20las%20instituciones%20vinculadas%20conservan%20las%20obligaciones%20que%20legal%20o%20contractualmente%20les%20correspondan.%20Esta%20declaraci%C3%B3n%20no%20traslada%20al%20usuario%20responsabilidades%20ajenas%2C%20no%20exonera%20de%20defectos%20imputables%20ni%20limita%20derechos%20irrenunciables.%0A%0AQu%C3%A9%20significa%20marcar%20la%20casilla%0ALa%20casilla%20expresa%20una%20declaraci%C3%B3n%20de%20lectura%20y%20compromiso%20de%20uso%20en%20esta%20sesi%C3%B3n.%20No%20sustituye%20el%20consentimiento%20de%20estudiantes%20o%20familias%20cuando%20sea%20necesario%2C%20la%20base%20jur%C3%ADdica%20del%20tratamiento%2C%20un%20contrato%20con%20el%20centro%20ni%20los%20acuerdos%20entre%20responsables%20y%20encargados.%20No%20se%20env%C3%ADa%20ni%20conserva%20un%20registro%20probatorio%20de%20aceptaci%C3%B3n%2C%20ni%20se%20verifica%20la%20identidad%20de%20quien%20marca%20la%20casilla.%0A%0AIncidencias%0AAnte%20errores%20de%20datos%20o%20indicios%20de%20acceso%20o%20difusi%C3%B3n%20no%20autorizados%2C%20se%20debe%20suspender%20el%20uso%20o%20la%20distribuci%C3%B3n%20afectados%20y%20comunicarlo%20al%20responsable%20designado%20por%20el%20centro%2C%20mediante%20su%20canal%20establecido.%20No%20se%20incluir%C3%A1n%20datos%20de%20estudiantes%20ni%20claves%20en%20solicitudes%20de%20soporte%20por%20canales%20no%20autorizados.">Descargar este texto</a></div></details></div>
          <button class="button primary wide" id="open" type="submit">Abrir informe <span aria-hidden="true">→</span></button>
        </form>
        <p id="open-error" role="alert" class="error" tabindex="-1" hidden></p>
        <p id="open-status" role="status" class="field-help"></p>
        <div class="demo-entry"><span class="pill">Datos simulados</span><h3>Explora sin archivos</h3><p>Elige un ejemplo para conocer las fichas.</p><div id="example-choices" class="example-choices"></div><button id="classroom-example" class="button secondary wide" type="button">Ver la red de 2.º ESO</button><details><summary>Demo inicial</summary><button class="button secondary wide" id="demo-button">Explorar demo inicial <span aria-hidden="true">↗</span></button><p class="demo-password">Contraseña: <code>ARCO-DEMO-2026</code></p></details></div>
      </div>
    </section>
    <section id="workspace" class="workspace" hidden>
      <div id="dataset-banner" class="dataset-banner"></div>
      <div class="workspace-tools"><nav id="breadcrumbs" aria-label="Ruta de consulta"></nav><button id="guide-open" class="button quiet">Cómo consultar</button></div>
      <aside id="guide" class="guide" hidden aria-label="Guía de consulta"></aside>
      <div id="wave-picker" class="filters" hidden></div>
      <div id="filters" class="filters" aria-label="Seleccionar ámbito"></div>
      <div id="view-heading" class="view-heading"></div>
      <div id="view-tabs" class="view-tabs" role="group" aria-label="Vista"></div>
      <div id="report"></div>
    </section>
    <p id="announcement" class="sr-only" role="status" aria-live="polite"></p>
  </main>
  <footer class="footer"><span>ARCO <b>/</b> CLAVE · V1.00</span><span>Observar. Comprender. Acompañar.</span></footer>
  <section class="arco-terms" aria-label="Condiciones de uso" style="max-width:72rem;margin:1rem auto;padding:0 1.25rem"><details><summary>Leer condiciones de uso</summary><div class="arco-terms-box"><p class="arco-terms-note">Borrador local · 2026-10-28-borrador-2</p><h3>Titular y contacto del proyecto</h3><p>Antonio Alfonso · aalfonso@us.es. Institución de vinculación académica: Universidad de Sevilla. Esta vinculación no atribuye a la Universidad la titularidad del servicio, la responsabilidad del tratamiento ni un aval institucional.</p><h3>Estado del texto</h3><p>Borrador para revisión local. Deben completarse los datos legales del prestador y la información de privacidad de cada tratamiento. Este texto no constituye todavía un aviso legal ni una política de privacidad completos. La titularidad del servicio no determina por sí sola quién es responsable del tratamiento de los datos de un centro.</p><h3>Investigación y evaluación ética</h3><p>Estas condiciones no acreditan aprobación ética. Cuando ARCO se utilice en una investigación con personas o datos personales, el estudio deberá contar con la evaluación y autorizaciones que le correspondan antes de iniciarse. Las casillas de la aplicación no sustituyen la información a participantes, los consentimientos o asentimientos aplicables ni la autorización del centro.</p><h3>Finalidad y límites del informe</h3><p>ARCO presenta una fotografía de los datos disponibles para el ámbito y periodo seleccionados. Las olas se consultan por separado; el informe no se actualiza automáticamente ni describe necesariamente la situación actual. Los resultados dependen de las respuestas, la participación, la calidad del archivo y la configuración aplicada. Una ausencia de datos no equivale a ausencia de dificultades.</p><h3>Interpretación profesional</h3><p>La interpretación y las actuaciones corresponden a profesionales competentes, atendiendo al contexto y a otras evidencias. La herramienta no emite diagnósticos ni determina por sí sola la existencia o ausencia de acoso. No debe ser la única base de sanciones, etiquetas o decisiones con efectos relevantes sobre estudiantes. Una señal requiere revisión; su ausencia no justifica desatender una comunicación ni sustituye los protocolos de protección del centro.</p><h3>Uso autorizado</h3><p>Quien carga, consulta o entrega información declara actuar con autorización y dentro de las funciones que tiene asignadas. Debe utilizar únicamente los datos necesarios para la finalidad acordada, revisar el centro, periodo y ámbito, y comunicar errores por el canal autorizado. Poseer un archivo o una contraseña no concede por sí solo autorización para cualquier uso.</p><h3>Confidencialidad y distribución</h3><p>No se publicarán resultados identificables, clasificaciones de estudiantes ni capturas en canales no autorizados. Antes de entregar un informe se revisarán los destinatarios, los ámbitos y el permiso de exportación. Los informes y las claves se custodiarán separados y se compartirán por canales autorizados, según las instrucciones y los plazos de conservación del centro. Al terminar se cerrará la consulta, incluidas las vistas previas abiertas.</p><h3>PDF y copias</h3><p>El PDF contiene una copia del ámbito y periodo visibles. CLAVE crea una contraseña aleatoria para los PDF de cada consulta. Entrega la contraseña por separado. Los archivos descargados permanecen en el dispositivo tras cerrar la sesión.</p><h3>Procesamiento y privacidad</h3><p>En esta edición, DOVELA y CLAVE procesan los archivos seleccionados en el navegador sin remitir su contenido a un servidor de ARCO. No se guardan encuestas, claves ni aceptaciones de forma persistente por estas aplicaciones. Esto no elimina los archivos descargados ni las pestañas de vista previa abiertas. La visita a la web sí implica solicitudes al proveedor de alojamiento; no debe describirse como ausencia de toda comunicación por internet.</p><h3>Responsabilidades de cada parte</h3><p>El centro o la entidad que corresponda determina la finalidad, la legitimación, las personas autorizadas, la conservación y la información a participantes según su intervención real. El usuario debe seguir esas instrucciones y actuar con diligencia. El equipo proveedor, los autores y las instituciones vinculadas conservan las obligaciones que legal o contractualmente les correspondan. Esta declaración no traslada al usuario responsabilidades ajenas, no exonera de defectos imputables ni limita derechos irrenunciables.</p><h3>Qué significa marcar la casilla</h3><p>La casilla expresa una declaración de lectura y compromiso de uso en esta sesión. No sustituye el consentimiento de estudiantes o familias cuando sea necesario, la base jurídica del tratamiento, un contrato con el centro ni los acuerdos entre responsables y encargados. No se envía ni conserva un registro probatorio de aceptación, ni se verifica la identidad de quien marca la casilla.</p><h3>Incidencias</h3><p>Ante errores de datos o indicios de acceso o difusión no autorizados, se debe suspender el uso o la distribución afectados y comunicarlo al responsable designado por el centro, mediante su canal establecido. No se incluirán datos de estudiantes ni claves en solicitudes de soporte por canales no autorizados.</p><a download="ARCO-condiciones-2026-10-28-borrador-2.txt" href="data:text/plain;charset=utf-8,Condiciones%20de%20uso%20y%20confidencialidad%0AVersi%C3%B3n%202026-10-28-borrador-2%0A%0ATitular%20y%20contacto%20del%20proyecto%0AAntonio%20Alfonso%20%C2%B7%20aalfonso%40us.es.%20Instituci%C3%B3n%20de%20vinculaci%C3%B3n%20acad%C3%A9mica%3A%20Universidad%20de%20Sevilla.%20Esta%20vinculaci%C3%B3n%20no%20atribuye%20a%20la%20Universidad%20la%20titularidad%20del%20servicio%2C%20la%20responsabilidad%20del%20tratamiento%20ni%20un%20aval%20institucional.%0A%0AEstado%20del%20texto%0ABorrador%20para%20revisi%C3%B3n%20local.%20Deben%20completarse%20los%20datos%20legales%20del%20prestador%20y%20la%20informaci%C3%B3n%20de%20privacidad%20de%20cada%20tratamiento.%20Este%20texto%20no%20constituye%20todav%C3%ADa%20un%20aviso%20legal%20ni%20una%20pol%C3%ADtica%20de%20privacidad%20completos.%20La%20titularidad%20del%20servicio%20no%20determina%20por%20s%C3%AD%20sola%20qui%C3%A9n%20es%20responsable%20del%20tratamiento%20de%20los%20datos%20de%20un%20centro.%0A%0AInvestigaci%C3%B3n%20y%20evaluaci%C3%B3n%20%C3%A9tica%0AEstas%20condiciones%20no%20acreditan%20aprobaci%C3%B3n%20%C3%A9tica.%20Cuando%20ARCO%20se%20utilice%20en%20una%20investigaci%C3%B3n%20con%20personas%20o%20datos%20personales%2C%20el%20estudio%20deber%C3%A1%20contar%20con%20la%20evaluaci%C3%B3n%20y%20autorizaciones%20que%20le%20correspondan%20antes%20de%20iniciarse.%20Las%20casillas%20de%20la%20aplicaci%C3%B3n%20no%20sustituyen%20la%20informaci%C3%B3n%20a%20participantes%2C%20los%20consentimientos%20o%20asentimientos%20aplicables%20ni%20la%20autorizaci%C3%B3n%20del%20centro.%0A%0AFinalidad%20y%20l%C3%ADmites%20del%20informe%0AARCO%20presenta%20una%20fotograf%C3%ADa%20de%20los%20datos%20disponibles%20para%20el%20%C3%A1mbito%20y%20periodo%20seleccionados.%20Las%20olas%20se%20consultan%20por%20separado%3B%20el%20informe%20no%20se%20actualiza%20autom%C3%A1ticamente%20ni%20describe%20necesariamente%20la%20situaci%C3%B3n%20actual.%20Los%20resultados%20dependen%20de%20las%20respuestas%2C%20la%20participaci%C3%B3n%2C%20la%20calidad%20del%20archivo%20y%20la%20configuraci%C3%B3n%20aplicada.%20Una%20ausencia%20de%20datos%20no%20equivale%20a%20ausencia%20de%20dificultades.%0A%0AInterpretaci%C3%B3n%20profesional%0ALa%20interpretaci%C3%B3n%20y%20las%20actuaciones%20corresponden%20a%20profesionales%20competentes%2C%20atendiendo%20al%20contexto%20y%20a%20otras%20evidencias.%20La%20herramienta%20no%20emite%20diagn%C3%B3sticos%20ni%20determina%20por%20s%C3%AD%20sola%20la%20existencia%20o%20ausencia%20de%20acoso.%20No%20debe%20ser%20la%20%C3%BAnica%20base%20de%20sanciones%2C%20etiquetas%20o%20decisiones%20con%20efectos%20relevantes%20sobre%20estudiantes.%20Una%20se%C3%B1al%20requiere%20revisi%C3%B3n%3B%20su%20ausencia%20no%20justifica%20desatender%20una%20comunicaci%C3%B3n%20ni%20sustituye%20los%20protocolos%20de%20protecci%C3%B3n%20del%20centro.%0A%0AUso%20autorizado%0AQuien%20carga%2C%20consulta%20o%20entrega%20informaci%C3%B3n%20declara%20actuar%20con%20autorizaci%C3%B3n%20y%20dentro%20de%20las%20funciones%20que%20tiene%20asignadas.%20Debe%20utilizar%20%C3%BAnicamente%20los%20datos%20necesarios%20para%20la%20finalidad%20acordada%2C%20revisar%20el%20centro%2C%20periodo%20y%20%C3%A1mbito%2C%20y%20comunicar%20errores%20por%20el%20canal%20autorizado.%20Poseer%20un%20archivo%20o%20una%20contrase%C3%B1a%20no%20concede%20por%20s%C3%AD%20solo%20autorizaci%C3%B3n%20para%20cualquier%20uso.%0A%0AConfidencialidad%20y%20distribuci%C3%B3n%0ANo%20se%20publicar%C3%A1n%20resultados%20identificables%2C%20clasificaciones%20de%20estudiantes%20ni%20capturas%20en%20canales%20no%20autorizados.%20Antes%20de%20entregar%20un%20informe%20se%20revisar%C3%A1n%20los%20destinatarios%2C%20los%20%C3%A1mbitos%20y%20el%20permiso%20de%20exportaci%C3%B3n.%20Los%20informes%20y%20las%20claves%20se%20custodiar%C3%A1n%20separados%20y%20se%20compartir%C3%A1n%20por%20canales%20autorizados%2C%20seg%C3%BAn%20las%20instrucciones%20y%20los%20plazos%20de%20conservaci%C3%B3n%20del%20centro.%20Al%20terminar%20se%20cerrar%C3%A1%20la%20consulta%2C%20incluidas%20las%20vistas%20previas%20abiertas.%0A%0APDF%20y%20copias%0AEl%20PDF%20contiene%20una%20copia%20del%20%C3%A1mbito%20y%20periodo%20visibles.%20CLAVE%20crea%20una%20contrase%C3%B1a%20aleatoria%20para%20los%20PDF%20de%20cada%20consulta.%20Entrega%20la%20contrase%C3%B1a%20por%20separado.%20Los%20archivos%20descargados%20permanecen%20en%20el%20dispositivo%20tras%20cerrar%20la%20sesi%C3%B3n.%0A%0AProcesamiento%20y%20privacidad%0AEn%20esta%20edici%C3%B3n%2C%20DOVELA%20y%20CLAVE%20procesan%20los%20archivos%20seleccionados%20en%20el%20navegador%20sin%20remitir%20su%20contenido%20a%20un%20servidor%20de%20ARCO.%20No%20se%20guardan%20encuestas%2C%20claves%20ni%20aceptaciones%20de%20forma%20persistente%20por%20estas%20aplicaciones.%20Esto%20no%20elimina%20los%20archivos%20descargados%20ni%20las%20pesta%C3%B1as%20de%20vista%20previa%20abiertas.%20La%20visita%20a%20la%20web%20s%C3%AD%20implica%20solicitudes%20al%20proveedor%20de%20alojamiento%3B%20no%20debe%20describirse%20como%20ausencia%20de%20toda%20comunicaci%C3%B3n%20por%20internet.%0A%0AResponsabilidades%20de%20cada%20parte%0AEl%20centro%20o%20la%20entidad%20que%20corresponda%20determina%20la%20finalidad%2C%20la%20legitimaci%C3%B3n%2C%20las%20personas%20autorizadas%2C%20la%20conservaci%C3%B3n%20y%20la%20informaci%C3%B3n%20a%20participantes%20seg%C3%BAn%20su%20intervenci%C3%B3n%20real.%20El%20usuario%20debe%20seguir%20esas%20instrucciones%20y%20actuar%20con%20diligencia.%20El%20equipo%20proveedor%2C%20los%20autores%20y%20las%20instituciones%20vinculadas%20conservan%20las%20obligaciones%20que%20legal%20o%20contractualmente%20les%20correspondan.%20Esta%20declaraci%C3%B3n%20no%20traslada%20al%20usuario%20responsabilidades%20ajenas%2C%20no%20exonera%20de%20defectos%20imputables%20ni%20limita%20derechos%20irrenunciables.%0A%0AQu%C3%A9%20significa%20marcar%20la%20casilla%0ALa%20casilla%20expresa%20una%20declaraci%C3%B3n%20de%20lectura%20y%20compromiso%20de%20uso%20en%20esta%20sesi%C3%B3n.%20No%20sustituye%20el%20consentimiento%20de%20estudiantes%20o%20familias%20cuando%20sea%20necesario%2C%20la%20base%20jur%C3%ADdica%20del%20tratamiento%2C%20un%20contrato%20con%20el%20centro%20ni%20los%20acuerdos%20entre%20responsables%20y%20encargados.%20No%20se%20env%C3%ADa%20ni%20conserva%20un%20registro%20probatorio%20de%20aceptaci%C3%B3n%2C%20ni%20se%20verifica%20la%20identidad%20de%20quien%20marca%20la%20casilla.%0A%0AIncidencias%0AAnte%20errores%20de%20datos%20o%20indicios%20de%20acceso%20o%20difusi%C3%B3n%20no%20autorizados%2C%20se%20debe%20suspender%20el%20uso%20o%20la%20distribuci%C3%B3n%20afectados%20y%20comunicarlo%20al%20responsable%20designado%20por%20el%20centro%2C%20mediante%20su%20canal%20establecido.%20No%20se%20incluir%C3%A1n%20datos%20de%20estudiantes%20ni%20claves%20en%20solicitudes%20de%20soporte%20por%20canales%20no%20autorizados.">Descargar este texto</a></div></details></section>
  <template id="classroom-network-template">
<article class="figure" aria-labelledby="cn-roomTitle">
  <header class="figure-head"><div><h2 id="cn-roomTitle" tabindex="-1">Red del aula</h2><p class="meta" id="cn-scope"></p>
   <button type="button" class="link help-button" id="cn-helpButton">Cómo leer la red</button><div class="view-switch" role="group" aria-label="Vista de la red">
    <button type="button" id="cn-relationsView" aria-pressed="true" aria-controls="cn-map cn-detailContent">Relaciones y acoso</button>
    <button type="button" id="cn-mediationView" aria-pressed="false" aria-controls="cn-map cn-detailContent">Mediación</button>
   </div>
  </div>
  <div class="network-layers" id="cn-relationLayers" role="group" aria-label="Capas de relaciones y acoso">
   <button type="button" data-kind="flag" aria-pressed="true"><span class="swatch" aria-hidden="true"></span>Ver flechas de acoso</button>
   <button type="button" data-kind="neg" aria-pressed="false"><span class="swatch" aria-hidden="true"></span>Ver relaciones negativas</button>
   <button type="button" data-kind="pos" aria-pressed="false"><span class="swatch" aria-hidden="true"></span>Ver relaciones positivas</button>
  </div>
  <div class="network-layers" id="cn-mediationLayers" role="group" aria-label="Nominaciones de mediación" hidden>
   <button type="button" data-med-kind="med" aria-pressed="true"><span class="swatch" aria-hidden="true"></span>Buena mediación</button>
   <button type="button" data-med-kind="medNeg" aria-pressed="true"><span class="swatch" aria-hidden="true"></span>Mala mediación</button>
  </div></header>
  <p class="notice" id="cn-layerNote" hidden></p>
  <div class="chart-top"><div class="map-options">
   <label class="map-option"><input type="checkbox" id="cn-outside" checked> Mostrar otras aulas</label>
   <label class="map-option" id="cn-mutualOption"><input type="checkbox" id="cn-mutual" aria-describedby="cn-mutualInfo"> Solo mutuas (incluyendo positivas)</label>
   <label class="map-option" id="cn-intensityOption" hidden><input type="checkbox" id="cn-intensity" checked aria-controls="cn-map"> Grosor por intensidad</label>
   <button type="button" class="link" id="cn-hideOnMap" aria-controls="cn-map cn-detailContent" hidden></button>
  </div><span id="cn-panHint" hidden>Desliza para explorar</span><button type="button" id="cn-fit" class="link" aria-pressed="false">Ver red completa</button></div>
  <details id="cn-hiddenSources" class="hidden-sources" hidden>
   <summary id="cn-hiddenSummary">Aulas ocultas</summary>
   <div id="cn-restoreList" class="restore-list"></div>
  </details>
  <div id="cn-scroll" tabindex="0" aria-label="Gráfico de la red. Puedes desplazarlo en pantallas pequeñas."><svg id="cn-map" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Red de estudiantes y aulas conectadas"></svg></div>
  <div class="figure-foot"><div class="legend" aria-label="Símbolos de la red">
   <span class="self-flag-key"><i aria-hidden="true" class="round self"></i>Se incluye en la lista de acoso</span>
   <span class="flag-key"><i aria-hidden="true" class="round peer-thin"></i><i aria-hidden="true" class="round peer-thick"></i>Aro rojo por menciones de acoso</span>
   <span id="cn-absenceKey"><i aria-hidden="true" class="round absent"></i>Sin respuestas</span>
   <span class="med-key" hidden><i aria-hidden="true" class="round med-good"></i>Buena mediación</span>
   <span class="med-key" hidden><i aria-hidden="true" class="round med-poor"></i>Mala mediación</span>
   <span class="med-self-key" hidden>Relleno por valoración propia · Aro más grueso, más personas que le nombran</span>
   <span id="cn-strengthKey" hidden><i class="line-key" aria-hidden="true"></i><i class="line-key strong" aria-hidden="true"></i>Flecha gruesa si la relación es muy buena o muy mala</span>
   <span id="cn-medEmpty" role="status" hidden></span>
  </div><span id="cn-visibleCount" role="status"></span></div>
 </article>
 <section class="inspector" aria-label="Detalle de las conexiones"><div class="inspect-head"><div><h2 id="cn-detailTitle">Explorar conexiones</h2><p id="cn-detailHint">Selecciona un estudiante del aula o un aula lateral.</p></div><div class="inspect-actions"><label class="sr" for="cn-pick">Seleccionar estudiante o aula</label><select id="cn-pick"></select><button class="link" type="button" id="cn-clearSelection" hidden>Quitar selección</button></div></div><div id="cn-detailContent"></div></section>
 <span class="sr" aria-live="polite" id="cn-announcement"></span>
<dialog id="cn-help"><div class="dialog-top"><h2>Cómo leer la red</h2><button type="button" id="cn-closeHelp" aria-label="Cerrar ayuda">×</button></div>
 <dl><dt class="help-rel">Posición de cada estudiante</dt><dd class="help-rel">Quienes reciben más menciones positivas tienden a aparecer arriba. <span id="cn-horizontalHint">Las negativas aumentan hacia la izquierda.</span> La ubicación es aproximada y se mantiene al cambiar los filtros. La posición utiliza las relaciones incluidas en tu acceso y periodo.</dd>
 <dt class="help-rel">Relleno y anillo</dt><dd class="help-rel">El interior rojo significa que la persona incluyó su propio código en la pregunta de posible acoso. El grosor del anillo indica cuántas personas distintas la mencionaron. El relleno y el anillo pueden coincidir en la vista «Relaciones y acoso».</dd>
 <dt class="help-rel">Intensidad de la relación</dt><dd class="help-rel">Con «Grosor por intensidad», una valoración buena o mala se dibuja fina y una muy buena o muy mala, gruesa. Si llegan las dos intensidades desde la misma aula, verás dos flechas.</dd>
 <dt class="help-med">Mediación</dt><dd class="help-med">Verde para buena o muy buena mediación y amarillo para mala o muy mala. Cada aro cuenta personas distintas que le han nombrado. Si recibe ambas valoraciones, el aro verde va por dentro y el amarillo por fuera. El relleno recoge la valoración que hizo de sí mismo.</dd>
 <dt>Círculo discontinuo</dt><dd>El contorno discontinuo identifica a quien figura sin respuesta en el informe. También puede recibir menciones.</dd>
 <dt>Flechas y otras aulas</dt><dd>La flecha va de quien nombra a quien recibe la mención. Solo entran menciones desde las otras aulas. Para ocultar una, selecciónala y pulsa «Ocultar esta aula». Recupera el aula en «Aulas ocultas». Las flechas, los anillos y los recuentos se calculan con las aulas incluidas. Desactiva «Mostrar otras aulas» para ver solo la propia.</dd>
 <dt class="help-rel">Solo mutuas</dt><dd class="help-rel" id="cn-mutualInfo">Una relación positiva es mutua cuando ambas personas la valoran como buena o muy buena. En una negativa, ambas la valoran como mala o muy mala. En acoso, ambas se mencionan como posibles víctimas. El filtro se aplica a las flechas. Los anillos cuentan todas las menciones de acoso del ámbito elegido.</dd>
</dl>
 <label class="flip help-rel"><input type="checkbox" id="cn-flip"> Situar más relaciones negativas a la derecha</label>
</dialog>
</template>
<!--SCRIPTS-->
</body>
</html>
`,css:`/* Manrope — bundled under SIL Open Font License 1.1.
Copyright 2018 The Manrope Project Authors (https://github.com/googlefonts/manrope)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

*/
@font-face{font-family:Manrope;font-style:normal;font-weight:200 800;font-display:swap;src:url(data:font/woff2;base64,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) format("woff2");}
/* ARCO · identidad estructural. Recursos locales, sin fuentes remotas. */
:root {
  --arco-ink: #163847;
  --arco-muted: #526773;
  --arco-primary: #146a70;
  --arco-primary-hover: #0d5259;
  --arco-soft: #e9f3f3;
  --arco-paper: #f3f6f7;
  --arco-white: #ffffff;
  --arco-line: #d3dee2;
  --arco-control-line: #758d98;
  --arco-coral: #a5363f;
  --arco-coral-soft: #fbefF0;
  --arco-gold: #a86c16;
  --arco-focus: #955e12;
  --arco-success: #23634e;
  --arco-success-soft: #eaf5ef;
  --arco-warning: #795409;
  --arco-warning-soft: #fff5df;
  --arco-radius-card: 18px;
  --arco-radius-control: 10px;
  --arco-radius-feature: 26px;
  --arco-shadow: 0 12px 36px rgb(22 56 71 / 7%);
  --arco-font: Manrope, "Segoe UI", system-ui, sans-serif;
  --arco-display: Manrope, "Segoe UI", system-ui, sans-serif;
  --arco-space-1: 4px;
  --arco-space-2: 8px;
  --arco-space-3: 12px;
  --arco-space-4: 16px;
  --arco-space-6: 24px;
  --arco-space-8: 32px;
  --arco-space-12: 48px;
  color-scheme: light;
}
html { -webkit-text-size-adjust: 100%; scroll-padding-block: 24px; }
body { font-family: var(--arco-font); font-synthesis: none; }
button,input,select,textarea { font-family: inherit; }
button,a,input,select,textarea,summary { -webkit-tap-highlight-color: rgb(20 106 112 / 12%); }
button,a,summary { touch-action: manipulation; }
:focus-visible { outline: 3px solid var(--arco-focus); outline-offset: 3px; }
button:disabled,input:disabled,select:disabled { cursor: not-allowed; }
button { transition: background-color .14s ease, border-color .14s ease, color .14s ease; }
input[type=checkbox],input[type=radio] { accent-color: var(--arco-primary); }
input[type=file]::file-selector-button { min-height: 36px; font: inherit; cursor: pointer; }
h1,h2,h3 { text-wrap: balance; }
table,.answer,.big { font-variant-numeric: tabular-nums; }
body .arco-terms summary { min-height: 44px; }
body .arco-terms :focus-visible { outline-color: var(--arco-focus); }
[hidden] { display: none !important; }
@media (prefers-reduced-motion: reduce) {
  *,*::before,*::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
@media (forced-colors: active) {
  button,a,input,select,textarea,summary { forced-color-adjust: auto; }
  :focus-visible { outline: 3px solid Highlight; }
}

:root{--ink:var(--arco-ink);--muted:var(--arco-muted);--teal:var(--arco-primary);--teal-soft:var(--arco-soft);--cream:var(--arco-paper);--line:var(--arco-line);--white:#fff;--coral:var(--arco-coral);--rose:var(--arco-coral-soft);--radius:var(--arco-radius-card);font-family:var(--arco-font);color:var(--ink);background:var(--cream);font-synthesis:none}*{box-sizing:border-box}body{margin:0}button,input,select{font:inherit}button{cursor:pointer}button:disabled{cursor:not-allowed;opacity:.55}button,input,select,summary{touch-action:manipulation}a{color:var(--teal)}[hidden]{display:none!important}:focus-visible{outline:3px solid #be832c;outline-offset:4px}.skip-link{position:absolute;top:-80px;left:16px;padding:12px;background:white;z-index:30}.skip-link:focus{top:10px}.topbar{height:88px;padding:0 clamp(20px,5vw,76px);display:flex;align-items:center;gap:20px;background:#fff;border-bottom:1px solid var(--line)}.brand{border:0;background:transparent;display:flex;align-items:center;gap:12px;color:var(--ink);font-size:22px;font-weight:750;letter-spacing:.08em;padding:4px}.brand small{font-size:12px;font-weight:500;border-left:1px solid #bdcdcf;padding-left:14px;margin-left:12px;letter-spacing:.12em}.brand-mark{font-family:var(--arco-display);font-size:45px;font-weight:900;line-height:.8;color:var(--teal)}.local-label{margin-left:auto;color:var(--muted);font-size:12px;white-space:nowrap}.local-label span{font-size:8px;color:var(--teal);margin-right:5px}.button{border:1px solid var(--arco-control-line);border-radius:10px;padding:11px 16px;min-height:44px;font-size:14px;font-weight:600;background:white;color:var(--ink);display:inline-flex;justify-content:center;align-items:center;gap:16px;transition:background .15s}.button:hover{background:#edf3f1}.button.primary{background:var(--teal);border-color:var(--teal);color:white}.button.primary:hover{background:#174f54}.button.secondary{background:transparent;border-color:var(--arco-control-line);color:var(--teal)}.button.quiet{background:transparent;border-color:transparent}.wide{width:100%}.welcome{max-width:1216px;margin:auto;padding:72px 32px 88px;display:grid;grid-template-columns:1.15fr 1fr;gap:96px;align-items:center}.eyebrow{font-size:11px;font-weight:750;letter-spacing:.16em;color:var(--teal);margin:0 0 24px}.welcome h1{font-family:var(--arco-display);font-size:clamp(46px,5.4vw,72px);font-weight:400;letter-spacing:-.045em;line-height:1.08;margin:0 0 28px}.welcome h1 em{font-weight:400;color:var(--teal)}.intro{font-size:18px;line-height:1.7;max-width:435px;color:var(--muted)}.perspectives{display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:13px;margin:32px 0}.perspectives span{padding:8px 0}.perspectives b{font-weight:400;color:#83a29c}.local-explanation{font-size:13px;line-height:1.7;color:var(--muted);max-width:370px}.open-card{background:white;padding:36px;border:1px solid var(--line);border-radius:24px}.open-card h2{margin:0 0 26px;font-family:var(--arco-display);font-weight:400;font-size:30px}.open-card .eyebrow{margin-bottom:12px}label{display:block;font-size:13px;font-weight:650;margin:18px 0 8px}input,select{width:100%;padding:11px 12px;border:1px solid var(--arco-control-line);border-radius:8px;background:white;color:var(--ink);min-height:44px}input[type=file]{font-size:12px;padding:8px}input[type=file]::file-selector-button{padding:7px 9px;border:0;border-radius:5px;background:var(--teal-soft);color:var(--ink);margin-right:8px;cursor:pointer}.field-help{font-size:12px;line-height:1.5;color:var(--muted);margin:7px 0}.open-card .primary{margin-top:24px}.demo-entry{border-top:1px solid var(--line);margin-top:25px;padding-top:23px}.pill{display:inline-block;border-radius:5px;padding:5px 8px;font-size:10px;letter-spacing:.06em;font-weight:700;background:#f3efe4;color:#71603d}.demo-entry h3{font-size:15px;margin:12px 0 8px}.demo-entry p{font-size:13px;line-height:1.6;color:var(--muted);margin:0 0 14px}.demo-entry .demo-password{font-size:11px;margin:12px 0 0}.error{background:#fae9e6;color:#782a28;border-left:4px solid #ab413a;font-size:14px;padding:14px 18px;border-radius:14px;line-height:1.5}.workspace{max-width:1280px;padding:24px 36px 60px;margin:auto}.dataset-banner{display:flex;gap:12px;align-items:center;color:var(--muted);font-size:12px;margin-bottom:18px}.dataset-banner span:last-child{overflow-wrap:anywhere}.workspace-tools{display:flex;align-items:center;justify-content:space-between;gap:12px}.breadcrumbs{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:13px}.breadcrumbs button{border:0;background:transparent;padding:6px 2px;color:var(--teal);font-size:13px}.breadcrumbs span{color:var(--muted)}.filters{display:flex;gap:12px;margin:18px 0 28px;flex-wrap:wrap;padding:18px;background:#eef1ed;border-radius:14px}.filter{flex:1;min-width:140px;max-width:280px}.filter label{margin:0 0 6px;font-size:11px;letter-spacing:.03em}.filter select{font-size:13px}.view-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:18px;margin:0 0 22px}.view-heading h1{font-family:var(--arco-display);font-size:clamp(30px,4vw,44px);font-weight:400;letter-spacing:-.03em;margin:6px 0 8px}.view-heading .eyebrow{margin:0;font-size:10px}.context{font-size:13px;color:var(--muted);line-height:1.6;margin:0}.student-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.student-actions .button{min-width:44px}.student-position{font-size:12px;color:var(--muted)}.view-tabs{display:flex;gap:5px;border-bottom:1px solid #cddbd7;margin-bottom:28px}.view-tabs .button{border:0;border-radius:8px 8px 0 0;background:transparent;margin-bottom:-1px}.view-tabs .active{border-bottom:3px solid var(--teal);color:var(--teal);background:#edf2ee}.section{margin:26px 0}.section-title{display:flex;gap:12px;align-items:center;margin:0 0 14px;font-size:17px;font-weight:650}.section-index{font-size:11px;font-weight:500;color:var(--teal);border:1px solid #bfd2cc;min-width:26px;height:26px;border-radius:50%;display:inline-flex;justify-content:center;align-items:center}.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.card{padding:24px;background:white;border:1px solid var(--line);border-radius:var(--radius);min-width:0}.card-type{font-size:11px;font-weight:600;color:var(--muted);margin:0 0 9px}.card h3{font-size:17px;font-weight:620;line-height:1.45;margin:0 0 20px}.answer{font-size:40px;line-height:1.15;font-weight:550;letter-spacing:-.04em;margin:4px 0 8px}.answer-label{font-size:13px;font-weight:400;letter-spacing:normal;margin-left:9px;color:var(--muted)}.status-answer{font-size:19px;letter-spacing:normal}.coverage{font-size:12px;line-height:1.5;color:var(--muted);margin:13px 0 0}.score{padding-top:17px;margin-top:18px;border-top:1px solid #edf1ef}.score-heading{font-size:12px;display:flex;justify-content:space-between;gap:8px;margin-bottom:10px;color:var(--muted)}.score-heading strong{color:var(--teal);font-weight:650}.score-track{height:8px;border-radius:12px;background:#e7edeb;position:relative}.score-fill{background:#4a9190;height:100%;border-radius:12px}.score-dot{position:absolute;top:50%;width:14px;height:14px;border:3px solid white;box-shadow:0 0 0 1px var(--teal);border-radius:50%;background:var(--teal);transform:translate(-50%,-50%)}.score-axis{display:flex;justify-content:space-between;font-size:10px;color:var(--muted);margin-top:7px}.distribution{display:grid;gap:15px}.category-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:7px;font-size:13px}.category-top strong{font-variant-numeric:tabular-nums;font-size:14px}.category-top small{font-size:12px;font-weight:400;color:var(--muted)}.category-track{height:7px;background:#edf1ef;border-radius:8px}.category-fill{height:100%;background:#55908d;border-radius:8px}.explanation{font-size:12px;line-height:1.6;margin-top:16px;color:var(--muted)}.explanation summary{cursor:pointer;color:var(--teal);padding:4px 0}.more{margin-top:28px;border:1px solid var(--line);border-radius:16px;background:#fafbf8;padding:0 20px 20px}.more>summary{cursor:pointer;font-weight:650;padding:20px 0;font-size:15px}.more:not([open]){padding-bottom:0}.more .section:last-child{margin-bottom:0}.card.full{grid-column:1/-1}.text-response{white-space:pre-wrap;overflow-wrap:anywhere;font-family:inherit;font-size:20px;line-height:1.6;margin:0;padding:10px 0}.text-list{list-style:none;padding:0;margin:16px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.text-list li{border:1px solid #e3eae7;border-radius:10px;padding:16px;min-width:0}.text-list blockquote{margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.6}.text-list button{font-size:11px;border:0;background:none;color:var(--teal);padding:4px 0}.pagination{display:flex;gap:12px;align-items:center;font-size:12px;color:var(--muted)}.text-filter{max-width:380px}.table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:14px;background:white}.student-table{border-collapse:separate;border-spacing:0;width:100%;font-size:13px}.student-table th{background:#eef3f0;text-align:left;padding:12px 16px;border-bottom:1px solid var(--line);min-width:145px}.student-table th button{background:none;border:0;text-align:left;color:var(--ink);font-size:12px;font-weight:650;padding:4px 0;display:flex;gap:8px;align-items:center}.student-table td{padding:15px 16px;border-bottom:1px solid #edf1ef;font-variant-numeric:tabular-nums}.student-table tr:last-child td{border-bottom:0}.student-table td:first-child,.student-table th:first-child{position:sticky;left:0;background:#fff;z-index:1;min-width:190px;border-right:1px solid #edf1ef}.student-table th:first-child{background:#eef3f0;z-index:2}.student-table tbody tr:hover td{background:#f7faf8}.student-name{background:none;border:0;color:var(--teal);font-weight:650;text-align:left;padding:4px 0}.muted-value{color:var(--muted);font-size:11px}.table-note{font-size:12px;color:var(--muted);margin:0 0 15px}.guide{background:#e8f0e9;border:1px solid #cbdcd0;padding:20px;border-radius:14px;margin:16px 0}.guide-head{display:flex;align-items:center;justify-content:space-between}.guide-head span{font-size:11px;font-weight:700;letter-spacing:.06em;color:var(--teal)}.guide h2{font-size:18px;font-weight:600;margin:6px 0 10px}.guide p{font-size:14px;line-height:1.6;max-width:720px;margin:0 0 16px}.guide-actions{display:flex;gap:8px;flex-wrap:wrap}.empty{padding:30px;border:1px dashed #b9ccc7;border-radius:12px;color:var(--muted);line-height:1.6}.footer{max-width:1280px;margin:auto;padding:25px 36px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:16px;color:var(--muted);font-size:11px}.footer b{padding:0 8px;color:#90aaa4}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@media(max-width:900px){.welcome{gap:40px;padding-top:45px}.welcome h1{font-size:50px}.open-card{padding:25px}.local-label{display:none}.topbar .button{margin-left:auto}.cards{gap:12px}.card{padding:20px}}@media(max-width:650px){.topbar{height:72px;padding:0 18px;gap:8px}.brand{font-size:18px}.brand small{font-size:10px;padding-left:8px;margin-left:6px}.topbar .button{font-size:12px;padding:9px}.welcome{grid-template-columns:1fr;padding:36px 20px 45px;gap:26px}.welcome h1{font-size:47px;margin-bottom:16px}.intro{font-size:16px;line-height:1.6}.perspectives{margin:20px 0}.local-explanation{margin-bottom:0}.open-card{padding:24px}.welcome-story .eyebrow{margin-bottom:18px}.workspace{padding:20px 16px 36px}.workspace-tools{align-items:flex-start}.workspace-tools>.button{font-size:11px;white-space:nowrap;padding:6px;min-height:34px}.filters{padding:12px;gap:10px;margin-top:12px}.filter{min-width:125px;max-width:100%}.view-heading{display:block}.student-actions{margin-top:14px}.cards,.text-list{grid-template-columns:1fr}.card{padding:22px}.view-heading h1{font-size:33px}.view-tabs{margin-bottom:20px}.section{margin:22px 0}.more{padding:0 12px 12px}.dataset-banner{gap:8px;font-size:10px;align-items:flex-start}.dataset-banner .pill{white-space:nowrap}.footer{padding:22px 20px;flex-wrap:wrap}.answer{font-size:36px}.student-table th,.student-table td{padding:12px}.student-table td:first-child,.student-table th:first-child{min-width:155px;max-width:180px}.guide{padding:16px}}@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}

/* Personal attribution persists across reports, lists, networks and scroll. */
.recipient-label{font-weight:600;color:var(--teal)}

.dataset-banner{flex-wrap:wrap}
@media(max-width:650px){.recipient-label{flex-basis:100%}}

.example-choices{display:grid;gap:10px}.example-choices .button{justify-content:flex-start;text-align:left;border-radius:14px;padding:14px 16px;min-height:48px}
/* Preserve student cell appearance when its name is a semantic row heading. */
.student-table tbody th[scope=row]{background:#fff;padding:15px 16px;border-bottom:1px solid #edf1ef;font-weight:inherit;z-index:1}.student-table tbody th[scope=row] button{color:var(--teal);font-size:inherit}.student-table tbody tr:last-child th[scope=row]{border-bottom:0}.student-table tbody tr:hover th[scope=row]{background:#f7faf8}@media(max-width:650px){.student-table tbody th[scope=row]{padding:12px}}

/* El texto importado se ajusta; la tabla conserva su desplazamiento local. */
.card h3,.section-title,.context,.explanation,.coverage{overflow-wrap:anywhere}
.button,.breadcrumbs button{max-width:100%;min-width:0;overflow-wrap:anywhere}
.explanation summary{min-height:44px;padding-block:12px}
@media(max-width:650px){
  .student-table td:first-child,.student-table th:first-child{position:static}
  .student-table th button,.student-name{white-space:normal;overflow-wrap:anywhere}
}

.arco-demo-flow header,.arco-demo-flow footer{display:none}

/* Executive report: one column first, quiet emphasis, no risk colours. */
.executive-intro{padding:20px;border:1px solid var(--line);border-radius:var(--radius);background:var(--teal-soft);margin-bottom:18px}
.executive-intro .eyebrow{margin-bottom:10px}.executive-intro h2{font:400 clamp(28px,4vw,38px)/1.2 var(--arco-display);margin:0 0 12px}.executive-intro>p:not(.eyebrow){max-width:70ch;line-height:1.6;margin:0;color:var(--muted)}
.executive-facts{display:grid;gap:20px;margin-top:24px}.executive-facts>div{display:grid;gap:6px;min-width:0}.executive-facts strong{font-size:22px;overflow-wrap:anywhere}.executive-facts span{font-size:13px;color:var(--muted)}
.executive-selection{margin:0 0 26px}.executive-selection>summary{cursor:pointer;padding:12px 0;min-height:44px;color:var(--teal);font-weight:600}.executive-selectors{display:grid;gap:16px;margin-bottom:16px}.executive-selectors>div{min-width:0}.executive-selectors select{max-width:100%}
.executive-cards{display:grid;gap:16px}.executive-card{display:flex;flex-direction:column;align-items:stretch}.executive-card>h3{min-height:0}.executive-card>.button{margin-top:auto;align-self:flex-start}.executive-card .answer{margin-top:4px}.executive-question{font-size:14px;line-height:1.6;border-top:1px solid var(--line);padding-top:16px;margin:20px 0}
.executive-categories{list-style:none;padding:0;margin:0;display:grid;gap:14px}.executive-categories li{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:14px;line-height:1.5}.executive-categories strong{font-variant-numeric:tabular-nums;white-space:nowrap}
.executive-quality{display:grid;gap:0;margin-top:16px}.executive-quality>div{display:grid;gap:7px;padding:16px 0;border-top:1px solid var(--line);font-size:14px;overflow-wrap:anywhere}.executive-quality .coverage{margin:0}
.executive-meeting{padding:24px 0 0}.executive-meeting ol{padding-left:23px;max-width:80ch;font-size:14px;line-height:1.7}.executive-meeting li+li{margin-top:12px}
@media(min-width:800px){.executive-cards,.executive-selectors,.executive-facts{grid-template-columns:repeat(3,minmax(0,1fr))}.executive-quality>div{grid-template-columns:1fr 1fr}.executive-intro{padding:24px}}

@media(max-width:500px){.executive-categories li>span{min-width:0;overflow-wrap:anywhere}.executive-categories strong{white-space:normal;overflow-wrap:anywhere}.executive-card>.button{width:100%;justify-content:center}}

@media(max-width:600px){input,select,.filter select{font-size:16px}}
.card h3,.card-type,.executive-question{overflow-wrap:anywhere}
select[aria-invalid="true"]{border-color:#a65040;box-shadow:0 0 0 1px #a65040}

.pdf-actions{flex-basis:100%;display:flex;align-items:center;flex-wrap:wrap;gap:.7rem}.pdf-actions p{margin:0;overflow-wrap:anywhere}.pdf-actions button{min-height:44px}

/* Keep the student identity visible while the table scrolls horizontally. */
@media screen{.student-table th:first-child{position:sticky;left:0;z-index:2;background:#fff}.student-table thead th:first-child{z-index:3;background:#edf3f1}.student-name{max-width:180px;text-align:left}.table-wrap{isolation:isolate}}

/* Consulta de la red: del recuento a la lista, sin modificar el informe. */
.category-count{border:0;background:transparent;color:var(--teal);padding:8px 0;min-height:44px;text-align:right;font:inherit;border-radius:4px}
.category-count:hover{text-decoration:underline;text-underline-offset:4px}
.list-selection{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:12px 16px;margin-bottom:16px;border:1px solid var(--line);border-radius:12px;background:var(--teal-soft)}
.list-selection p{margin:0;overflow-wrap:anywhere}
.list-tools{display:flex;align-items:end;gap:12px;flex-wrap:wrap}.list-tools>div{flex:1 1 240px;max-width:440px}.list-tools label{margin-top:0}
.list-mobile-sort{display:none}.student-code,.student-class{display:block;font-size:12px;line-height:1.5;color:var(--muted);font-weight:400;overflow-wrap:anywhere}
.student-table{font-variant-numeric:tabular-nums}.student-table td{overflow-wrap:anywhere}
@media screen and (max-width:650px){
 .list-mobile-sort{display:flex;gap:10px;align-items:end;margin:16px 0}.list-mobile-sort>div{flex:1;min-width:0}.list-mobile-sort label{margin-top:0}.list-mobile-sort .button{font-size:13px;padding:10px 8px;gap:4px}
 .table-wrap{overflow:visible;border:0;background:transparent}
 .student-table{display:block;min-width:0;width:100%}.student-table caption{display:block}
 .student-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 .student-table tbody{display:grid;gap:16px}
 .student-table tbody tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border:1px solid var(--line);border-radius:14px;background:#fff;overflow:hidden}
 .student-table tbody th[scope=row],.student-table tbody td{position:static;min-width:0;max-width:none;width:auto;padding:12px 14px;border:0;background:transparent;box-shadow:none}
 .student-table tbody th[scope=row]{grid-column:1/-1;border-bottom:1px solid var(--line)}
 .student-table tbody td{border-bottom:1px solid #edf1ef;display:flex;flex-direction:column;gap:8px;justify-content:space-between;font-size:16px}
 .student-table tbody td::before{content:attr(data-label);font-size:12px;font-weight:500;color:var(--muted);line-height:1.4}
 .student-table .student-name{max-width:100%;text-align:left;padding-left:0;font-size:17px}
 .student-table tbody tr:hover th[scope=row]{background:transparent}
 .list-selection{padding:12px}.list-selection .button{justify-content:flex-start}
}
/* ARCO 17/11 · Consulta: de la pregunta al dato y su contexto. */
body{font-family:var(--arco-font);font-size:15px;line-height:1.6}.topbar{height:auto;min-height:78px;padding:14px max(24px,calc((100vw - 1240px)/2));gap:20px}.brand{min-height:44px;letter-spacing:.015em;padding:0;gap:12px;font-size:21px}.brand svg{width:36px;height:36px;flex-shrink:0}.brand small{letter-spacing:.04em;font-size:13px;margin-left:14px;padding-left:14px;font-weight:600}.local-label{font-size:13px}
.button{border-radius:var(--arco-radius-control);font-size:14px;font-weight:650;gap:10px;border-color:var(--arco-control-line);text-decoration:none;max-width:100%;overflow-wrap:anywhere;min-width:0;min-height:44px}.button.primary:hover{background:var(--arco-primary-hover);border-color:var(--arco-primary-hover)}.button:hover{background:var(--arco-soft)}.button.secondary{border-color:var(--arco-control-line)}.button.quiet:hover{background:var(--arco-soft)}:focus-visible{outline-color:var(--arco-focus)}
.welcome{max-width:1184px;padding:64px 28px 72px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:72px;align-items:start}.welcome-story{padding-top:18px;min-width:0}.welcome-product{font-size:14px;font-weight:700;color:var(--teal);margin:0 0 22px}.welcome h1{font-family:var(--arco-display);font-size:clamp(36px,4.2vw,58px);font-weight:700;line-height:1.12;letter-spacing:-.045em;margin-bottom:24px}.intro{font-size:17px;line-height:1.8;max-width:48ch}.perspectives{gap:10px;margin:28px 0;font-size:13px}.perspectives span{border:1px solid var(--line);padding:6px 10px;border-radius:7px;background:#fff}.perspectives b{color:var(--muted)}.welcome-route{display:flex;align-items:center;gap:18px;border-block:1px solid var(--line);padding:22px 0;margin:30px 0 20px}.welcome-route p{font-size:14px;color:var(--muted);margin:0;line-height:1.8}.welcome-route strong{color:var(--ink);font-weight:650}.welcome-route-mark{font-size:64px;line-height:1;color:var(--teal);font-weight:400;flex:none}.local-explanation{font-size:13px;max-width:50ch;line-height:1.75}
.open-card{padding:32px;border-radius:var(--arco-radius-feature);box-shadow:var(--arco-shadow);min-width:0}.open-card h2{font:700 24px/1.3 var(--arco-display);letter-spacing:-.025em;margin-bottom:24px}.open-card label{font-size:14px;margin-top:20px}.open-card input{border-color:var(--arco-control-line);border-radius:10px;font-size:16px;min-height:48px}.open-card input[type=file]{padding:10px;font-size:13px}.open-card input[type=file]::file-selector-button{font-family:inherit;min-height:36px;margin-right:12px;background:var(--arco-soft);border-radius:6px;color:var(--teal)}.field-help{font-size:13px;line-height:1.6}.demo-entry{margin-top:28px;padding-top:26px}.pill{font-size:12px;letter-spacing:0;color:var(--arco-warning);background:var(--arco-warning-soft);padding:4px 9px;border-radius:6px;font-weight:600}.demo-entry h3{font-size:18px;margin:14px 0 8px}.demo-entry p{font-size:14px}.example-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.example-choices .button{min-height:48px;font-size:13px;justify-content:flex-start;text-align:left;border-radius:10px;line-height:1.45;padding:12px}.demo-entry details{margin-top:16px}.demo-entry summary{min-height:44px;cursor:pointer;padding:10px 0;font-size:14px}.demo-entry .demo-password{font-size:12px;overflow-wrap:anywhere}
.workspace{max-width:1280px;padding:28px 32px 64px}.dataset-banner{font-size:13px;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:12px;line-height:1.6}.workspace-tools{flex-wrap:wrap;gap:12px}.breadcrumbs{font-size:13px;gap:7px;overflow-wrap:anywhere}.breadcrumbs button{min-height:44px;max-width:100%;font:600 13px var(--arco-font)}.filters{margin:18px 0 28px;padding:18px;background:white;border:1px solid var(--line);border-radius:16px;gap:16px}.filter{min-width:0;flex:1 1 150px;max-width:none}.filter label{font-size:13px;font-weight:600;margin:0 0 7px;letter-spacing:0;color:var(--muted)}.filter select{font-size:15px;min-height:46px;border-color:var(--arco-control-line);border-radius:9px;background:var(--arco-paper)}.view-heading{gap:20px;align-items:center;margin-bottom:24px}.view-heading h1{font-family:var(--arco-display);font-size:clamp(28px,3vw,38px);font-weight:700;letter-spacing:-.035em;line-height:1.2;margin:5px 0 9px;overflow-wrap:anywhere}.view-heading .eyebrow{font-size:13px;letter-spacing:0;font-weight:600;text-transform:none}.context{font-size:14px;line-height:1.7}.student-position{font-size:13px}.view-tabs{flex-wrap:wrap;gap:8px;border-bottom:1px solid var(--line);margin:0 0 30px;padding-bottom:8px}.view-tabs .button{border-radius:9px;border:1px solid transparent;margin:0;font-weight:600}.view-tabs .active{background:var(--teal);color:#fff;border:1px solid var(--teal)}.view-tabs .active:hover{background:var(--arco-primary-hover)}
.section{margin:30px 0}.section-title{font-size:19px;line-height:1.45;gap:12px;margin-bottom:16px}.section-index{font-size:13px;border:0;border-radius:0;min-width:0;height:auto;color:var(--muted);font-weight:600}.cards{gap:18px}.card{border-radius:var(--arco-radius-card);padding:26px;box-shadow:none;min-width:0}.card-type{font-size:13px;font-weight:550;color:var(--muted);letter-spacing:0;line-height:1.5;margin-bottom:9px}.card h3{font-size:19px;line-height:1.5;font-weight:650;letter-spacing:-.015em;margin-bottom:20px;max-width:56ch}.answer{font-size:44px;font-weight:700;letter-spacing:-.04em;line-height:1.2;margin:2px 0 8px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.answer-label{display:inline-block;font-size:14px;letter-spacing:0;font-weight:500;line-height:1.6;margin-left:8px}.status-answer{font-size:21px;line-height:1.5;letter-spacing:-.01em;font-weight:600}.coverage{font-size:13px;line-height:1.7;max-width:70ch;overflow-wrap:anywhere}.score{margin-top:18px;padding-top:18px;border-color:var(--line)}.score-heading{font-size:13px;line-height:1.5;margin-bottom:12px;align-items:baseline;flex-wrap:wrap}.score-track{height:8px;background:#e5ebee}.score-fill{background:var(--teal)}.score-dot{width:16px;height:16px;background:var(--teal)}.score-axis{font-size:12px;margin-top:9px}.category-top{font-size:14px;gap:12px;align-items:center;flex-wrap:wrap}.category-top strong{font-size:15px}.category-top small{font-size:13px}.category-track{height:8px;background:#e5ebee}.category-fill{background:var(--teal)}.explanation{font-size:13px;line-height:1.7;margin-top:18px}.explanation summary{padding:12px 0;min-height:44px}.more{background:transparent;border-radius:18px;border-color:#bccdd4;padding:0 22px 22px;margin-top:32px}.more>summary{font-size:15px;padding:21px 0}.more .card{background:#fff}.text-response{font-size:20px;line-height:1.8}.text-list li{border-radius:12px;background:var(--arco-paper);border:0;padding:18px}.text-list blockquote{font-size:15px;line-height:1.7}.text-list button{font-size:13px;min-height:44px}.pagination{font-size:13px;flex-wrap:wrap}
.table-note,.table-wrap,.list-selection,.list-tools{font-size:14px}.table-note{line-height:1.65}.table-wrap{max-width:100%;border-radius:16px;overscroll-behavior-x:contain}.student-table{font-size:14px}.student-table th{background:var(--arco-soft);padding:14px 16px}.student-table th button{min-height:44px;font-size:13px;line-height:1.6}.student-table tbody th[scope=row]{font-weight:500;padding:14px 16px}.student-table tbody th[scope=row] button{font-size:14px}.student-name{min-height:44px;font-size:14px}.student-table td{padding:14px 16px}.student-table thead th:first-child{background:var(--arco-soft)}.student-table tbody tr:hover td,.student-table tbody tr:hover th[scope=row]{background:#f2f8f8}.muted-value{font-size:13px}.list-tools label{font-size:14px}.list-tools input{font-size:16px;border-radius:10px}.list-selection{background:var(--arco-soft);border-radius:12px}
.guide{border-radius:16px;background:var(--arco-soft);border-color:var(--line);padding:22px;margin:14px 0}.guide-head span{font-size:13px;letter-spacing:0}.guide h2{font-size:20px}.guide p{font-size:14px;line-height:1.75}.guide-actions{gap:10px}.empty{font-size:15px;background:#fff;border:1px dashed var(--arco-control-line);padding:26px;border-radius:14px}.error{font-size:14px;background:var(--arco-coral-soft);color:var(--arco-coral);border-color:var(--arco-coral);border-radius:10px;overflow-wrap:anywhere}.executive-intro{background:var(--arco-soft);border-radius:18px;padding:28px;border:1px solid var(--line);margin-bottom:26px}.executive-intro .eyebrow{font-size:13px;letter-spacing:0}.executive-intro h2{font:700 clamp(27px,3vw,36px)/1.25 var(--arco-display);letter-spacing:-.03em}.executive-facts{border-top:1px solid #bfd2d7;padding-top:20px;gap:20px}.executive-facts strong{font-size:24px;font-weight:700}.executive-facts span{font-size:13px}.executive-card .answer{font-size:38px}.executive-meeting{border-top:1px solid var(--line);margin-top:24px}.footer{font-size:13px;line-height:1.6;padding:26px 32px;flex-wrap:wrap}.pdf-actions{margin-top:14px;padding:14px 0;border-top:1px solid var(--line);font-size:13px}.pdf-actions .arco-terms-check{max-width:70ch}
.cards>.card:only-child{grid-column:1/-1}
@media(max-width:900px){.welcome{gap:32px;padding-top:42px}.open-card{padding:26px}.topbar{padding-inline:24px}.workspace{padding-inline:24px}.card{padding:22px}.local-label{display:none}}
@media(max-width:650px){
 .topbar{padding:12px 16px;min-height:72px;gap:12px;flex-wrap:wrap}.brand{font-size:20px;gap:8px}.brand svg{width:32px;height:32px}.brand small{font-size:12px;letter-spacing:0;margin-left:8px;padding-left:10px}.topbar .button{margin-left:auto;font-size:13px;padding:8px 10px;min-height:44px}.welcome{grid-template-columns:1fr;gap:26px;padding:28px 16px 40px}.welcome-story{padding-top:0}.welcome-product{font-size:13px;margin-bottom:16px}.welcome h1{font-size:36px;line-height:1.15;margin-bottom:18px}.intro{font-size:16px;line-height:1.75}.perspectives{margin:20px 0;gap:7px;font-size:12px}.perspectives span{padding:5px 8px}.welcome-route{padding:16px 0;margin:22px 0 16px;gap:14px}.welcome-route-mark{font-size:48px}.welcome-route p{font-size:13px}.open-card{padding:22px;border-radius:20px}.open-card h2{font-size:22px}.example-choices{grid-template-columns:1fr}.field-help{font-size:13px}.workspace{padding:20px 16px 40px}.dataset-banner{font-size:12px;gap:8px;align-items:flex-start}.recipient-label{flex-basis:100%}.workspace-tools>.button{min-height:44px;font-size:13px;padding:8px}.filters{padding:14px;gap:12px;margin:16px 0 24px;border-radius:14px}.filter{flex:1 1 calc(50% - 12px);min-width:0;max-width:none}.filter label{font-size:12px}.filter select,input,select{font-size:16px}.filter select{padding:10px 8px}.view-heading{display:block;margin-bottom:20px}.view-heading h1{font-size:28px}.context{font-size:13px}.view-tabs{gap:5px;margin-bottom:24px}.view-tabs .button{font-size:13px;padding:10px;min-height:44px;flex:1 1 auto;gap:6px}.cards,.text-list{grid-template-columns:1fr}.card{padding:22px;border-radius:16px}.card h3{font-size:18px;line-height:1.5;margin-bottom:18px}.answer{font-size:40px}.answer-label{font-size:13px}.status-answer{font-size:20px}.section{margin:26px 0}.section-title{font-size:18px}.more{padding:0 12px 16px;border-radius:16px}.more>summary{font-size:14px}.executive-intro{padding:22px;border-radius:16px}.executive-intro h2{font-size:28px}.executive-facts{gap:16px}.executive-facts strong{font-size:22px}.executive-card .answer{font-size:36px}.student-table tbody th[scope=row]{padding:14px 16px}.student-table tbody tr{border-radius:16px}.student-table tbody td{padding:14px 16px;font-size:18px;font-weight:600}.student-table tbody td::before{font-size:13px;font-weight:500;line-height:1.5}.student-table .student-name{font-size:17px}.list-mobile-sort{gap:10px}.list-mobile-sort select{font-size:16px}.footer{font-size:12px;padding:24px 16px}.guide{padding:18px}.pdf-actions{align-items:flex-start}.pdf-actions button{width:100%}
}

.clave-network{color:var(--ink,#193b4b);margin-top:1rem;min-width:0}.clave-network__controls{display:flex;align-items:end;flex-wrap:wrap;gap:.8rem}.clave-network__field{display:flex;flex:1 1 170px;flex-direction:column;gap:.35rem;font-size:.85rem;font-weight:650}.clave-network input,.clave-network select{min-height:42px;max-width:100%;width:100%;font:inherit;border:1px solid var(--arco-control-line);border-radius:.55rem;padding:.55rem .65rem;background:white;color:var(--ink,#183f49)}.clave-network__zoom{display:flex;gap:.35rem;align-items:center}.clave-network__button{font:inherit;line-height:1.2;color:#185b70;background:#f7fafb;border:1px solid var(--arco-control-line);border-radius:.5rem;padding:.55rem .7rem;cursor:pointer;min-height:40px}.clave-network__button:hover{background:#eaf4f5}.clave-network__button:disabled{opacity:.45;cursor:default}.clave-network :focus-visible{outline:3px solid #d79327;outline-offset:3px}.clave-network__legend{display:flex;flex-wrap:wrap;gap:.65rem 1.2rem;margin:1rem 0 .5rem;font-size:.85rem}.clave-network__legend span{display:inline-flex;align-items:center;gap:.4rem}.clave-network__legend i{display:inline-block;width:1.5rem;height:3px}.clave-network__hint,.clave-network__status{font-size:.8rem;line-height:1.5;color:#5d6b75;margin:.5rem 0 .8rem}.clave-network__viewport{position:relative;width:100%;aspect-ratio:1/1;max-height:740px;background:linear-gradient(140deg,#fff,#f7fafb);border:1px solid #e2e9ed;border-radius:.9rem;overflow:hidden}.clave-network__viewport svg{width:100%;height:100%;display:block;touch-action:none;cursor:grab}.clave-network__node{cursor:pointer}.clave-network__node circle{transition:stroke-width .12s}.clave-network__node:hover circle,.clave-network__node:focus circle{stroke-width:4}.clave-network__node-label{font:12px system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#193b4b;paint-order:stroke;stroke:white;stroke-width:3px;stroke-linejoin:round}.clave-network__details{margin-top:.8rem;border-top:1px solid #dfe7eb;padding-top:.8rem}.clave-network__details summary{cursor:pointer;font-weight:650;color:#185b70;padding:.5rem 0}.clave-network__table-wrap{overflow:auto}.clave-network table{width:100%;border-collapse:collapse;font-size:.82rem;white-space:nowrap}.clave-network td,.clave-network th{text-align:left;padding:.55rem;border-bottom:1px solid #e1e9ec}.clave-network th{color:#4e626d;background:#f5f8fa}.clave-network td button{border:0;background:transparent;padding:.25rem 0;min-height:32px;text-align:left;text-decoration:underline;text-underline-offset:3px}.clave-network__paging{display:flex;align-items:center;justify-content:center;gap:.75rem;margin-top:.8rem;font-size:.8rem}.clave-network__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}@media(min-width:760px){.clave-network__viewport{aspect-ratio:1.25/1}}@media(prefers-reduced-motion:reduce){.clave-network__node circle{transition:none}}

/* ARCO: controles táctiles y contenido contenido en su tarjeta. */
.clave-network__field{min-width:0}.clave-network input,.clave-network select,.clave-network__button{min-height:44px;border-radius:12px}.clave-network__button{min-width:44px;color:var(--teal,#155e63)}.clave-network__button:hover{background:#e8f1ed}.clave-network__viewport{border-radius:20px;border-color:var(--line,#d6e3df);background:#fcfdfb}.clave-network__hint,.clave-network__status{font-size:13px;color:var(--muted,#526b71)}.clave-network__table-wrap{max-width:100%;overscroll-behavior-x:contain}.clave-network td button{min-height:44px}.clave-network__paging{flex-wrap:wrap;font-size:13px}.clave-network__zoom{flex-wrap:wrap}.clave-network :focus-visible{outline-color:#885d17}
@media(max-width:650px){.clave-network__field{flex-basis:100%}.clave-network input,.clave-network select{font-size:16px}.clave-network__viewport{min-height:300px;aspect-ratio:1/1}.clave-network__controls{gap:12px}.clave-network__legend{font-size:13px}.clave-network__legend span{max-width:100%;overflow-wrap:anywhere}}

/* Presentación: geometría y colores semánticos de relaciones conservados. */
.clave-network{font-family:var(--arco-font);color:var(--ink)}.clave-network__controls{padding:18px;border:1px solid var(--line);border-radius:14px;background:var(--arco-paper);gap:14px}.clave-network__field{font-size:13px;min-width:0;gap:8px}.clave-network input,.clave-network select{font-size:15px;min-height:46px;border:1px solid var(--arco-control-line);border-radius:9px}.clave-network__button{min-height:44px;min-width:44px;border-radius:9px;border-color:var(--arco-control-line);background:white;color:var(--teal);font:600 13px var(--arco-font)}.clave-network__button[aria-pressed=true]{background:var(--teal);border-color:var(--teal);color:white}.clave-network__button:hover{background:var(--arco-soft)}.clave-network__button[aria-pressed=true]:hover{background:var(--arco-primary-hover)}.clave-network__legend{font-size:13px;gap:10px 18px;margin:18px 0 14px}.clave-network__legend span{line-height:1.5}.clave-network__viewport{border-color:var(--line);border-radius:16px;background-color:white;background-image:radial-gradient(#d8e4e8 .7px,transparent .7px);background-size:20px 20px}.clave-network__node-label{font-family:var(--arco-font);font-size:12px;fill:var(--ink)}.clave-network__status,.clave-network__hint{font-size:13px;color:var(--muted);line-height:1.7}.clave-network__details summary{min-height:44px;font-size:14px;color:var(--teal);padding:12px 0}.clave-network td,.clave-network th{font-size:13px;padding:12px}.clave-network th{background:var(--arco-soft)}.clave-network :focus-visible{outline-color:var(--arco-focus)}
@media(max-width:650px){.clave-network__controls{padding:14px;gap:12px}.clave-network__field{flex:1 1 100%;font-size:13px}.clave-network input,.clave-network select{font-size:16px}.clave-network__zoom{gap:8px;flex-wrap:wrap}.clave-network__viewport{min-height:300px;border-radius:12px}.clave-network__legend{margin-top:16px}.clave-network__table-wrap{overflow:auto}.clave-network__button{font-size:13px}}
.classroom-network { --ink:#193944;--muted:#4e6570;--page:#f2f6f7;--paper:#fff;--line:#ccd9dd;--teal:#16696b;--green:#1d7972;--amber:#9b601e;--red:#ab3441;--pale:#f8e9ec }
.classroom-network * { box-sizing:border-box }
.classroom-network button, .classroom-network select, .classroom-network input { font:inherit }
.classroom-network button, .classroom-network select { color:var(--ink) }
.classroom-network button { cursor:pointer }
.classroom-network button:focus-visible, .classroom-network select:focus-visible, .classroom-network input:focus-visible, .classroom-network #cn-scroll:focus-visible, .classroom-network summary:focus-visible { outline:3px solid #207d91;outline-offset:3px }
.classroom-network button[hidden], .classroom-network [hidden] { display:none!important }
.classroom-network h2, .classroom-network p { margin:0 }
.classroom-network button { touch-action:manipulation }
.classroom-network .inspect-actions { margin-left:auto;display:flex;gap:14px;align-items:center }
.classroom-network .plain, .classroom-network .link { background:none;border:0;padding:6px 3px;color:var(--teal);font-weight:700 }
.classroom-network .plain:hover, .classroom-network .link:hover { text-decoration:underline }
.classroom-network select { background:#fff;border:1px solid #b7c7cc;border-radius:8px;padding:8px 9px;font-size:14px;font-weight:600;min-height:41px;max-width:100% }
.classroom-network .notice { font-size:13px;padding:10px 14px;border-left:3px solid var(--amber);margin:0 0 14px;background:#faf3e8 }
.classroom-network .figure { border:1px solid #c6d5d8;border-radius:17px;background:var(--paper);overflow:hidden }
.classroom-network .figure-head { display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;padding:17px clamp(13px,2vw,26px) 15px;border-bottom:1px solid #e2eaeb }
.classroom-network .figure-head h2, .classroom-network .inspector h2, .classroom-network .dialog-top h2 { font-weight:750;letter-spacing:-.035em;font-size:clamp(20px,2vw,26px);line-height:1.18 }
.classroom-network .meta, .classroom-network .inspect-head p { font-size:13px;color:var(--muted);margin-top:4px }
.classroom-network .network-layers { display:flex;flex-wrap:wrap;gap:7px }
.classroom-network .network-layers button { border:1px solid var(--layer-line);border-radius:20px;background:var(--layer-bg);color:var(--layer-ink);padding:7px 11px;display:inline-flex;align-items:center;gap:7px;min-height:37px;font-size:12px;font-weight:750 }
.classroom-network .network-layers [data-kind=pos] { --layer-line:#a1c7bf;--layer-bg:#edf6f2;--layer-ink:#215c52 }
.classroom-network .network-layers [data-kind=neg] { --layer-line:#dbc298;--layer-bg:#fbf4e9;--layer-ink:#785018 }
.classroom-network .network-layers [data-kind=flag] { --layer-line:#dcb0b8;--layer-bg:#fbf0f3;--layer-ink:#922d42 }
.classroom-network .network-layers button[aria-pressed=false] { background:white;border-color:#c4cfd1;color:#526972 }
.classroom-network .network-layers button[aria-pressed=false] .swatch { opacity:.4 }
.classroom-network .swatch { width:19px;height:0;border-top:2px solid currentColor }
.classroom-network .network-layers [data-kind=neg] .swatch { border-top-style:dashed }
.classroom-network .network-layers [data-kind=flag] .swatch { border-top:3px dotted currentColor }
.classroom-network .chart-top { display:flex;justify-content:space-between;align-items:center;padding:12px clamp(13px,2vw,26px) 1px;min-height:32px;color:#415963;font-size:12px;font-weight:720 }
.classroom-network .chart-top .link { font-size:12px }
.classroom-network .chart-top { gap:7px;flex-wrap:wrap }
.classroom-network .chart-top #cn-panHint { color:var(--muted);font-size:10.5px;font-weight:550;margin-left:auto }
@media(max-width:430px) {
.classroom-network .chart-top #cn-panHint { order:3;flex-basis:100%;text-align:right;padding-bottom:2px }
}
.classroom-network .chart-top #cn-fit[hidden] { display:none }
.classroom-network #cn-scroll { width:100%;overflow:auto;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#9ab5bb transparent }
.classroom-network #cn-map { display:block;max-width:none;margin:0 auto;font-family:inherit }
.classroom-network #cn-map text { pointer-events:none;user-select:none }
.classroom-network #cn-map .shape { cursor:pointer }
.classroom-network .shape .focus { fill:none;stroke:#195267;stroke-width:3;opacity:0;pointer-events:none }
.classroom-network .shape:hover .focus, .classroom-network .shape:focus-visible .focus, .classroom-network .shape.selected .focus { opacity:1 }
.classroom-network .shape:focus { outline:0 }
.classroom-network .figure-foot { display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:#f7faf9;border-top:1px solid #dce7e6;padding:10px clamp(13px,2vw,26px);font-size:12px;color:var(--muted) }
.classroom-network .legend { display:flex;gap:15px;flex-wrap:wrap;align-items:center }
.classroom-network .legend strong { color:var(--ink);font-weight:750 }
.classroom-network .legend span { display:inline-flex;gap:6px;align-items:center }
.classroom-network .round { width:15px;height:15px;display:inline-block;flex:none;border-radius:50%;box-sizing:border-box;background:#fff }
.classroom-network .round.self { border:1px solid #96313f;background:var(--red) }
.classroom-network .round.peer-thin { border:2px solid var(--red) }
.classroom-network .round.peer-thick { width:18px;height:18px;border:4px solid var(--red);margin-left:-3px }
.classroom-network .round.absent { border:2px dashed #526f78 }
.classroom-network .network-layers button[data-kind=flag][aria-pressed=true] { color:white;background:#9a3344;border-color:#9a3344 }
.classroom-network .view-switch { display:inline-flex;gap:2px;max-width:100%;margin-top:9px;padding:2px;border:1px solid #c3d1d4;border-radius:9px;background:#f2f6f6 }
.classroom-network .view-switch button { min-height:33px;padding:4px 11px;border:0;border-radius:6px;background:transparent;color:var(--muted);font-size:12px;font-weight:720 }
.classroom-network .view-switch button[aria-pressed=true] { color:#fff;background:#245963 }
.classroom-network .network-layers [data-med-kind=med] { --layer-line:#9dc8ac;--layer-bg:#edf7ef;--layer-ink:#21623f }
.classroom-network .network-layers [data-med-kind=medNeg] { --layer-line:#d8b63c;--layer-bg:#fff8d7;--layer-ink:#6d5500 }
.classroom-network .network-layers [data-med-kind=medNeg] .swatch { border-top-style:dashed }
.classroom-network .round.med-good { background:#27774e;border:1px solid #206341 }
.classroom-network .round.med-poor { background:#f2ca47;border:1px solid #937300 }
.classroom-network:not(.mediation-view) .help-med, .classroom-network.mediation-view .help-rel { display:none!important }
.classroom-network .line-key { width:17px;border-top:2px solid #415d66 }
.classroom-network .line-key.strong { border-width:4px;margin-left:-2px }
.classroom-network .type-med { color:#21633f }
.classroom-network .type-medNeg { color:#715600 }
.classroom-network .map-options { display:flex;flex-wrap:wrap;align-items:center;gap:2px 20px }
.classroom-network .hidden-sources { margin:0 clamp(13px,2vw,26px) 2px;color:var(--teal);font-size:12px;font-weight:700 }
.classroom-network .hidden-sources summary { width:fit-content;max-width:100%;cursor:pointer;padding:8px 3px }
.classroom-network .restore-list, .classroom-network .room-actions { display:flex;align-items:center;flex-wrap:wrap;gap:4px 16px }
.classroom-network .restore-list .link, .classroom-network #cn-hideOnMap, .classroom-network .room-actions .link { min-height:36px }
.classroom-network .room-actions { margin:7px 0;font-size:13px }
.classroom-network .map-option { display:inline-flex;align-items:center;gap:8px;min-height:32px;cursor:pointer }
.classroom-network .map-option input { width:17px;height:17px;accent-color:var(--teal);margin:0;cursor:pointer }
.classroom-network #cn-map .room-field { fill:#f8fbfa;stroke:#e1eaea;stroke-width:1 }
.classroom-network .inspector { margin-top:16px;border-top:1px solid #c7d5d8;padding:16px 2px 0 }
.classroom-network .inspect-head { display:flex;align-items:center;justify-content:space-between;gap:12px }
.classroom-network .inspect-head h2 { font-size:20px }
.classroom-network .inspect-actions { gap:10px;flex-wrap:wrap }
.classroom-network .inspect-actions .link { font-size:12px }
.classroom-network #cn-detailHint>span { display:block;line-height:1.5 }
.classroom-network .totals { display:grid;grid-template-columns:minmax(0,1fr);gap:3px;margin:12px 0;color:var(--muted);font-size:13px }
.classroom-network .totals b { color:var(--ink) }
.classroom-network .mentions { max-height:18rem;max-width:48rem;overflow:auto;list-style:none;margin:10px 0 0;padding:0;border:1px solid var(--line);border-radius:9px;background:white;font-size:13px;line-height:1.45 }
.classroom-network .mentions:focus-visible { outline:3px solid #207d91;outline-offset:2px }
.classroom-network .mentions li { padding:7px 12px;overflow-wrap:anywhere }
.classroom-network .mentions li+li { border-top:1px solid #e6ecee }
.classroom-network .mentions li>div { display:block }
.classroom-network .mention-kind { font-size:12px;font-weight:650 }
.classroom-network .participation { margin:10px 0 0;font-size:13px;color:var(--muted) }
.classroom-network .type-pos { color:#206b5b }
.classroom-network .type-neg { color:#815012 }
.classroom-network .type-flag { color:#9d3548 }
.classroom-network .empty { font-size:13px;margin:10px 0 }
.classroom-network .sr { position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0 }
.classroom-network dialog { border:1px solid var(--line);border-radius:16px;padding:22px;color:var(--ink);background:#fff;width:min(520px,calc(100% - 28px));max-height:86dvh;overflow:auto }
.classroom-network dialog::backdrop { background:rgb(14 42 53 / .4) }
.classroom-network .dialog-top { display:flex;align-items:center;justify-content:space-between;gap:10px }
.classroom-network .dialog-top button { border:1px solid var(--line);border-radius:50%;background:#fff;width:35px;height:35px;font-size:21px;line-height:1 }
.classroom-network .dialog-top h2 { font-size:23px }
.classroom-network dt { font-size:14px;font-weight:800;margin-top:14px }
.classroom-network dd { margin:4px 0 0;font-size:13px;color:var(--muted);line-height:1.55 }
.classroom-network .flip { display:flex;gap:9px;align-items:center;padding-top:13px;border-top:1px solid var(--line);font-size:13px;font-weight:700 }
.classroom-network .flip input { accent-color:var(--teal);width:17px;height:17px }
@media(max-width:760px) {
.classroom-network .figure-head { gap:12px }
.classroom-network .network-layers button { min-height:39px }
.classroom-network .inspect-head { align-items:flex-start;flex-wrap:wrap }
.classroom-network .inspect-actions { margin-left:0 }
}
@media(max-width:560px) {
.classroom-network .figure-head { padding:13px 11px 11px }
.classroom-network .network-layers { gap:5px }
.classroom-network .network-layers button { font-size:11px;padding:5px 8px;gap:5px;min-height:38px }
.classroom-network .swatch { width:12px }
.classroom-network .figure-foot { font-size:11.5px }
.classroom-network .legend { gap:9px }
.classroom-network .meta, .classroom-network .inspect-head p { font-size:12px }
.classroom-network .chart-top { font-size:11.5px }
.classroom-network .mentions li { padding:7px 9px }
}
@media(forced-colors:active) {
.classroom-network .shape .focus { stroke:Highlight }
.classroom-network .network-layers [aria-pressed=true] { border:2px solid Highlight }
}
.classroom-network { min-width:0; margin:1.35rem 0; color:var(--ink); }
.classroom-network .figure-head { background:var(--paper); position:static; color:var(--ink); }
.classroom-network .help-button { float:right; margin-inline-start:.85rem; }
.classroom-network .notice { margin:0; }
.classroom-network button:disabled { opacity:.48; cursor:default; }
.classroom-network .view-switch { width:fit-content; }
.classroom-network .figure-head > div { max-width:100%; min-width:0; }
.classroom-network #cn-map { max-width:none; }
.classroom-network #cn-detailContent .open-person { display:block; width:fit-content; margin-block:8px; }
.classroom-network #cn-roomTitle { scroll-margin-block-start:5rem; }
.classroom-network .figure-head h2, .classroom-network .inspector h2 { font-family:inherit; }
`,scripts:[`/* ARCO interface copy. Workbook values, identifiers, answers and credentials are application data. */
(() => {
  'use strict';
  const data = document.getElementById('arco-i18n-data');
  if (!data || window.ArcoI18n) return;
  const attributes = ['aria-label','aria-description','aria-valuetext','title','alt','placeholder','label','data-label','content'];
  const skip = 'script,style,noscript,code,pre,textarea,[contenteditable=true],[translate=no],[data-arco-verbatim]';
  const trim = text => text.replace(/\\s+/g,' ').trim();
  const slots = text => text.match(/\\{\\d+\\}/g) || [];
  const textRecords = new WeakMap(), attributeRecords = new WeakMap(), termRecords = new WeakMap();
  const fileControls = new WeakMap();
  const routes = new Set(['index.html','DEMO.html','SALMER.html','DOVELA.html','CLAVE.html','GUIA.html','CLAVE-SALMER.html','Red_del_aula.html']);
  const returnLanguages = new Set(['es','en']);
  let selected = 'es', ready = false, catalogue, exact = new Map(), patterns = [], studyWords = new Set();
  let loading = null, observer, pending = false;
  const updated = new Set();
  function install(pack) {
    if (pack?.version !== 1 || !pack.secciones || typeof pack.secciones !== 'object') throw Error('ARCO_LEXICON_FORMAT');
    const entries = new Map(), formats = [];
    for (const section of Object.values(pack.secciones)) {
      for (const [source, entry] of Object.entries(section)) {
        const variables = slots(source).sort().join('|');
        if (entries.has(source) || !source || !entry || ['es','en'].some(k =>
          typeof entry[k] !== 'string' || !entry[k].trim() || entry[k].length > 6000 ||
          slots(entry[k]).sort().join('|') !== variables)) throw Error('ARCO_LEXICON_ENTRY');
        entries.set(source, entry);
        if (!variables || /\\}\\{/.test(source)) continue;
        const tokens = source.split(/(\\{\\d+\\})/), literals = tokens.filter((_,i)=>!(i%2));
        if (literals.join('').trim().length < 2) continue;
        formats.push({source,entry,tokens,weight:literals.join('').length});
      }
    }
    formats.sort((a,b)=>b.weight-a.weight);
    exact=entries; patterns=formats; catalogue=pack;
  }
  // Literals are matched with indexOf, so custom copy is never evaluated as a regular expression.
  function capture(text, pattern) {
    const tokens = pattern.tokens, first=tokens[0], end=tokens.at(-1);
    if (!text.startsWith(first) || !text.endsWith(end)) return null;
    let pos=first.length;
    const args=[];
    for (let n=1;n<tokens.length;n+=2) {
      const after=tokens[n+1], last=n+1===tokens.length-1;
      const next=last?text.length-after.length:text.indexOf(after,pos);
      if (next<pos) return null;
      const index=Number(tokens[n].slice(1,-1)), value=text.slice(pos,next);
      if (args[index]!==undefined && args[index]!==value) return null;
      args[index]=value;pos=next+after.length;
    }
    // "de" also appears in ordinary Spanish sentences; this pattern represents a numeric count.
    if (/^\\{0\\} de \\{1\\}/.test(pattern.source) && !/^[\\d., –-]+$/.test(args[0])) return null;
    return pos===text.length?args:null;
  }
  function formatted(key, values, translateParameters=false) {
    const template=exact.get(key)?.[selected] ?? key;
    return template.replace(/\\{(\\d+)\\}/g,(token,index)=>{
      const value=values[index];
      if(value===undefined||value===null)return value===undefined?token:'';
      const original=String(value);
      return translateParameters&&!studyWords.has(trim(original))?convert(original,1):original;
    });
  }
  function convert(original,depth=0) {
    if(typeof original!=='string'||!original.trim()||depth>5||original.length>5000)return original;
    const key=trim(original), entry=exact.get(key), whitespace=result=>
      original.slice(0, original.length-original.trimStart().length) + result + original.slice(original.trimEnd().length);
    if(depth && studyWords.has(key))return original;
    if(entry && !slots(key).length)return whitespace(entry[selected]);
    if(selected==='en' && /^-?\\d+,\\d{1,2}$/.test(key))return whitespace(key.replace(',','.'));
    const arrow=key.match(/^(.*?)\\s+([↑↓↕→↗←])$/);
    if(arrow && exact.has(arrow[1]))return whitespace(convert(arrow[1],depth+1)+' '+arrow[2]);
    if(/^(?:https?:|blob:|data:|[0-9a-f]{24,}|[\\wÀ-ž .()-]+\\.(?:xlsx?|csv|arco|dovela|pdf|json))$/i.test(key))return original;
    if(original.trim().includes('\\n'))return original.split('\\n').map(line=>convert(line,depth+1)).join('\\n');
    const counted=key.match(/^([\\d.,]+(?:\\s*[%/]\\s*[\\d.,]+)?)\\s+(.+)$/);
    if(counted && exact.has(counted[2]))return whitespace(counted[1]+' '+convert(counted[2],depth+1));
    for (const pattern of patterns) {
      const args=capture(key,pattern);
      if(!args)continue;
      const message=pattern.entry[selected].replace(/\\{(\\d+)\\}/g,(_,n)=>{
        const value=args[n];return value===undefined?'':studyWords.has(trim(value))?value:convert(value,depth+1);
      });
      return whitespace(message);
    }
    const sentences=key.split(/(?<=[.!?])\\s+(?=[¿¡A-ZÁÉÍÓÚÜÑ])/u);
    if(sentences.length>1)return whitespace(sentences.map(part=>convert(part,depth+1)).join(' '));
    for (const sep of [' · ',' › ',' → ',': ','; ']) {
      if(key.includes(sep))return whitespace(key.split(sep).map(text=>convert(text,depth+1)).join(sep));
    }


    return original;
  }
  function isProtected(element) {return !element || Boolean(element.closest(skip));}
  function apply(record,now,write) {
    if(!record || now!==record.written)record={source:now,written:now};
    const target=convert(record.source);
    if(target!==now)write(target);
    record.written=target;
    return record;
  }
  function translateText(node) {
    const owner=node.parentElement;
    if(!owner||isProtected(owner)||!node.data.trim())return;
    if(owner.tagName==='OPTION'&&!owner.hasAttribute('value'))owner.value=owner.textContent;
    textRecords.set(node,apply(textRecords.get(node),node.data,v=>{node.data=v;}));
  }
  function localURL(raw) {
    if(!raw||raw.startsWith('#'))return raw;
    let url;try{url=new URL(raw,location.href);}catch{return raw;}
    if(!['http:','https:','file:'].includes(url.protocol)||url.origin!==location.origin||!routes.has(url.pathname.split('/').pop()))return raw;
    if(selected==='en')url.searchParams.set('lang','en');
    else if(url.searchParams.has('lang'))url.searchParams.delete('lang');
    else return raw;
    return url.href;
  }
  function prepareFile(input) {
    if(input.hidden||input.closest('[hidden]')||input.closest('.arco-file')||fileControls.has(input))return;
    const wrap=document.createElement('span'),action=document.createElement('span'),name=document.createElement('span');
    wrap.className='arco-file';action.className='arco-file-action';name.className='arco-file-name';
    action.setAttribute('aria-hidden','true');name.setAttribute('aria-hidden','true');
    input.before(wrap);wrap.append(input,action,name);
    fileControls.set(input,{action,name});updateFile(input);
  }
  function updateFile(input) {
    const ui=fileControls.get(input);if(!ui)return;
    const files=input.files;
    const action=convert(input.multiple?'Elegir archivos':'Elegir archivo');
    const caption=!files?.length?convert('Ningún archivo seleccionado'):files.length===1?files[0].name:formatted('{0} archivos seleccionados',[files.length]);
    ui.name.setAttribute('translate','no');ui.action.setAttribute('translate','no');
    if(ui.action.textContent!==action)ui.action.textContent=action;
    if(ui.name.textContent!==caption)ui.name.textContent=caption;
  }
  function termDownload(a){
    if(!a.hasAttribute('download')||!a.download.startsWith('ARCO-condiciones-'))return;
    const prefix='data:text/plain;charset=utf-8,',current=a.getAttribute('href')||'';
    if(!current.startsWith(prefix))return;
    let original=termRecords.get(a);
    if(original===undefined){
      try{original=decodeURIComponent(current.slice(prefix.length));}catch{return;}
      termRecords.set(a,original);
    }
    const href=prefix+encodeURIComponent(original.split('\\n').map(s=>convert(s)).join('\\n'));
    if(current!==href)a.setAttribute('href',href);
  }
  function translateElement(el) {
    if(el.matches(skip)||isProtected(el))return;
    let records=attributeRecords.get(el);
    for(const attr of attributes){
      const value=el.getAttribute(attr);if(!value)continue;
      if(attr==='content' && !(el.tagName==='META'&&['description','og:description','og:title'].includes(el.name||el.getAttribute('property'))))continue;
      if(!records){records=new Map();attributeRecords.set(el,records);}
      records.set(attr,apply(records.get(attr),value,v=>el.setAttribute(attr,v)));
    }
    if(el.tagName==='A'){
      if(el.hasAttribute('download'))termDownload(el);
      else{
        const from=el.getAttribute('href');
        const to=el.id==='preview-link'&&from?.startsWith('blob:')?from.split('#')[0]+'#lang='+selected:localURL(from);
        if(to&&to!==from)el.setAttribute('href',to);
      }
    }
    if(el.matches('input[type=file]')){prepareFile(el);updateFile(el);}
  }
  function visit(root){
    if(root.nodeType===3){translateText(root);return;}
    if(root.nodeType!==1||isProtected(root))return;
    translateElement(root);
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
      acceptNode(node){if(node.nodeType===1 && node.matches(skip))return NodeFilter.FILTER_REJECT;
        return node.nodeType===3&&!node.data.trim()?NodeFilter.FILTER_SKIP:NodeFilter.FILTER_ACCEPT;}
    });
    let item;while((item=walker.nextNode()))item.nodeType===3?translateText(item):translateElement(item);
  }
  function flush() {
    pending=false;
    const roots=new Set(updated);updated.clear();
    for(const root of roots){
      if(!root.isConnected)continue;
      let parent=root.parentNode;
      while(parent&&!roots.has(parent))parent=parent.parentNode;
      if(!parent)visit(root);
    }
  }
  function queue(node){updated.add(node);if(!pending){pending=true;queueMicrotask(flush);}}
  function display(){
    document.documentElement.lang=selected==='en'?'en-GB':'es';
    if(!ready)return;
    observer.disconnect();updated.clear();
    document.querySelectorAll('[data-arco-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.arcoLang===selected)));
    visit(document.documentElement);
    observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:[...attributes,'href','hidden']});
  }
  function saveLocation(){
    if(!['file:','http:','https:'].includes(location.protocol))return;
    const url=new URL(location.href);
    if(selected==='en')url.searchParams.set('lang','en');else url.searchParams.delete('lang');
    if(url.href!==location.href)try{history.replaceState(history.state,'',url.href);}catch{/* Some file viewers restrict URL history. */}
  }
  function setLanguage(next,updateURL=true){
    if(!returnLanguages.has(next))return;
    selected=next;if(updateURL)saveLocation();
    display();
    document.querySelectorAll('iframe').forEach(frame=>{
      try{const child=frame.contentWindow?.ArcoI18n;if(child&&child.language!==next)child.setLanguage(next,false);}catch{/* Other origins manage their own UI. */}
    });
    document.dispatchEvent(new CustomEvent('arco:languagechange',{detail:{language:next}}));
  }
  async function loadPublic(){
    if(!data.hasAttribute('data-public-lexicon')||!/^https?:$/.test(location.protocol))return;
    if(loading)return loading;
    loading=(async()=>{
      try{
        const url=new URL('lexico-arco.json',location.href);
        const response=await fetch(url,{method:'GET',mode:'same-origin',credentials:'omit',cache:'no-cache',redirect:'error',referrerPolicy:'no-referrer'});
        if(!response.ok)throw Error('HTTP');
        const text=await response.text();if(text.length>2000000)throw Error('SIZE');
        const shared=JSON.parse(text);if(!shared?.secciones||!Object.values(shared.secciones).some(section=>Object.keys(section).length))throw Error('EMPTY');
        install(shared);document.documentElement.dataset.lexiconState='ready';
        const note=document.getElementById('arco-language-status');if(note)note.hidden=true;
        display();
      }catch{
        document.documentElement.dataset.lexiconState='error';
        const note=document.getElementById('arco-language-status');if(note)note.hidden=false;
      }finally{loading=null;}
    })();
    return loading;
  }
  function boot(){
    if(ready)return;ready=true;
    const selector=document.getElementById('arco-language');
    document.addEventListener('click',event=>{
      const choice=event.target.closest?.('[data-arco-lang]');
      if(choice)setLanguage(choice.dataset.arcoLang);
      if(event.target.closest?.('[data-arco-retry]'))void loadPublic();
    });
    document.addEventListener('change',event=>{if(event.target.matches?.('input[type=file]'))queueMicrotask(()=>updateFile(event.target));},true);
    window.addEventListener('popstate',()=>{const l=new URL(location.href).searchParams.get('lang');setLanguage(l==='en'?'en':'es',false);});
    try{if(parent!==window && parent.ArcoI18n){selected=parent.ArcoI18n.language;if(selector)selector.hidden=true;}}catch{}
    observer=new MutationObserver(changes=>{
      for(const change of changes){
        if(change.type==='childList')change.addedNodes.forEach(queue);
        else if(change.type==='characterData'){if(textRecords.get(change.target)?.written!==change.target.data)queue(change.target);}
        else if(change.attributeName==='hidden'||change.attributeName==='href'||attributeRecords.get(change.target)?.get(change.attributeName)?.written!==change.target.getAttribute(change.attributeName))queue(change.target);
      }
    });
    display();void loadPublic();
  }
  const embedded=JSON.parse(data.textContent);install(embedded);
  const uri=new URL(location.href);
  const preferred=uri.searchParams.get('lang')||(uri.protocol==='blob:'?new URLSearchParams(uri.hash.slice(1)).get('lang'):null)||data.dataset.initialLanguage;
  selected=preferred==='en'?'en':'es';
  window.ArcoI18n=Object.freeze({
    get language(){return selected;},get locale(){return selected==='en'?'en-GB':'es-ES';},get catalogue(){return catalogue;},
    text:convert,sourceText:element=>Array.from(element.childNodes,n=>n.nodeType===3?(textRecords.get(n)?.source??n.data):n.textContent).join(''),format:formatted,setLanguage,link:localURL,refresh:display,
    protectParameters(values){studyWords=new Set(values.filter(s=>typeof s==='string'&&s.trim()).map(trim));}
  });
  document.documentElement.lang=selected==='en'?'en-GB':'es';
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();`,`/* Versioned draft, shared by the local site and self-contained HTML. No tracking. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ArcoTerms=api;})(globalThis,()=>{
  'use strict';
  const version='2026-10-28-borrador-2';
  const title='Condiciones de uso y confidencialidad';
  const sections=[
    ['Titular y contacto del proyecto','Antonio Alfonso · aalfonso@us.es. Institución de vinculación académica: Universidad de Sevilla. Esta vinculación no atribuye a la Universidad la titularidad del servicio, la responsabilidad del tratamiento ni un aval institucional.'],
    ['Estado del texto','Borrador para revisión local. Deben completarse los datos legales del prestador y la información de privacidad de cada tratamiento. Este texto no constituye todavía un aviso legal ni una política de privacidad completos. La titularidad del servicio no determina por sí sola quién es responsable del tratamiento de los datos de un centro.'],
    ['Investigación y evaluación ética','Estas condiciones no acreditan aprobación ética. Cuando ARCO se utilice en una investigación con personas o datos personales, el estudio deberá contar con la evaluación y autorizaciones que le correspondan antes de iniciarse. Las casillas de la aplicación no sustituyen la información a participantes, los consentimientos o asentimientos aplicables ni la autorización del centro.'],
    ['Finalidad y límites del informe','ARCO presenta una fotografía de los datos disponibles para el ámbito y periodo seleccionados. Las olas se consultan por separado; el informe no se actualiza automáticamente ni describe necesariamente la situación actual. Los resultados dependen de las respuestas, la participación, la calidad del archivo y la configuración aplicada. Una ausencia de datos no equivale a ausencia de dificultades.'],
    ['Interpretación profesional','La interpretación y las actuaciones corresponden a profesionales competentes, atendiendo al contexto y a otras evidencias. La herramienta no emite diagnósticos ni determina por sí sola la existencia o ausencia de acoso. No debe ser la única base de sanciones, etiquetas o decisiones con efectos relevantes sobre estudiantes. Una señal requiere revisión; su ausencia no justifica desatender una comunicación ni sustituye los protocolos de protección del centro.'],
    ['Uso autorizado','Quien carga, consulta o entrega información declara actuar con autorización y dentro de las funciones que tiene asignadas. Debe utilizar únicamente los datos necesarios para la finalidad acordada, revisar el centro, periodo y ámbito, y comunicar errores por el canal autorizado. Poseer un archivo o una contraseña no concede por sí solo autorización para cualquier uso.'],
    ['Confidencialidad y distribución','No se publicarán resultados identificables, clasificaciones de estudiantes ni capturas en canales no autorizados. Antes de entregar un informe se revisarán los destinatarios, los ámbitos y el permiso de exportación. Los informes y las claves se custodiarán separados y se compartirán por canales autorizados, según las instrucciones y los plazos de conservación del centro. Al terminar se cerrará la consulta, incluidas las vistas previas abiertas.'],
    ['PDF y copias','El PDF contiene una copia del ámbito y periodo visibles. CLAVE crea una contraseña aleatoria para los PDF de cada consulta. Entrega la contraseña por separado. Los archivos descargados permanecen en el dispositivo tras cerrar la sesión.'],
    ['Procesamiento y privacidad','En esta edición, DOVELA y CLAVE procesan los archivos seleccionados en el navegador sin remitir su contenido a un servidor de ARCO. No se guardan encuestas, claves ni aceptaciones de forma persistente por estas aplicaciones. Esto no elimina los archivos descargados ni las pestañas de vista previa abiertas. La visita a la web sí implica solicitudes al proveedor de alojamiento; no debe describirse como ausencia de toda comunicación por internet.'],
    ['Responsabilidades de cada parte','El centro o la entidad que corresponda determina la finalidad, la legitimación, las personas autorizadas, la conservación y la información a participantes según su intervención real. El usuario debe seguir esas instrucciones y actuar con diligencia. El equipo proveedor, los autores y las instituciones vinculadas conservan las obligaciones que legal o contractualmente les correspondan. Esta declaración no traslada al usuario responsabilidades ajenas, no exonera de defectos imputables ni limita derechos irrenunciables.'],
    ['Qué significa marcar la casilla','La casilla expresa una declaración de lectura y compromiso de uso en esta sesión. No sustituye el consentimiento de estudiantes o familias cuando sea necesario, la base jurídica del tratamiento, un contrato con el centro ni los acuerdos entre responsables y encargados. No se envía ni conserva un registro probatorio de aceptación, ni se verifica la identidad de quien marca la casilla.'],
    ['Incidencias','Ante errores de datos o indicios de acceso o difusión no autorizados, se debe suspender el uso o la distribución afectados y comunicarlo al responsable designado por el centro, mediante su canal establecido. No se incluirán datos de estudiantes ni claves en solicitudes de soporte por canales no autorizados.']
  ];
  const labels={
    import:'He leído las condiciones de uso y confirmo que tengo autorización para tratar estos datos.',
    open:'He leído las condiciones de uso y me comprometo a consultar estos datos dentro de mis funciones y a preservar su confidencialidad.',
    delivery:'He revisado los destinatarios, sus ámbitos y el permiso PDF. Entregaré el informe y las claves únicamente a personas autorizadas.',
    pdf:'Me comprometo a custodiar los PDF y compartirlos únicamente con personas autorizadas.'
  };
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const css=\`.arco-terms{font-size:.9rem;line-height:1.55;color:#354b50;max-width:100%;overflow-wrap:anywhere;margin:.8rem 0}.arco-terms summary{cursor:pointer;min-height:36px;display:list-item;padding:.35rem 0;text-decoration:underline}.arco-terms-check{display:flex!important;align-items:flex-start;gap:.6rem;min-height:44px;font-weight:400!important;margin:.65rem 0}.arco-terms-check input{width:20px!important;min-width:20px;height:20px!important;flex:0 0 20px;margin:.25rem 0 0!important;accent-color:#17666c}.arco-terms h3{font-size:1rem;margin:1rem 0 .2rem}.arco-terms p{margin:.35rem 0 .7rem}.arco-terms :focus-visible{outline:3px solid #17666c;outline-offset:3px}.arco-terms-note{font-size:.85rem;color:#41595c}.arco-terms-box{background:#f4f7f7;border:1px solid #d5e0df;border-radius:12px;padding:.8rem}.arco-terms a{color:#15545b;text-decoration:underline}.pdf-actions .arco-terms{max-width:34rem}\`;
  function text(){return title+'\\nVersión '+version+'\\n\\n'+sections.map(([h,p])=>h+'\\n'+p).join('\\n\\n');}
  function details(){return \`<details><summary>Leer condiciones de uso</summary><div class="arco-terms-box"><p class="arco-terms-note">Borrador local · \${version}</p>\${sections.map(([h,p])=>\`<h3>\${escape(h)}</h3><p>\${escape(p)}</p>\`).join('')}<a download="ARCO-condiciones-\${version}.txt" href="data:text/plain;charset=utf-8,\${encodeURIComponent(text())}">Descargar este texto</a></div></details>\`;}
  function panel(kind,id){if(!Object.hasOwn(labels,kind)||!/^[a-z][a-z0-9-]*$/.test(id))throw Error('Control de condiciones no válido.');return \`<div class="arco-terms"><label class="arco-terms-check" for="\${id}"><input id="\${id}" type="checkbox" required><span>\${escape(labels[kind])}</span></label>\${kind==='pdf'?'<p class="arco-terms-note">Una confirmación por consulta.</p>':''}\${details()}</div>\`;}
  return Object.freeze({version,title,sections,labels,css,text,details,panel});
});
`,`/* Local PDF export. Snapshot only the visible report; never fetch or persist data. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ClavePDF=factory();})(globalThis,()=>{
  'use strict';
  const ui=text=>globalThis.ArcoI18n?.text(text)||text;
  const clean=value=>String(value??'').replace(/\\s+/g,' ').trim();
  function authorised(recipient,permissions){
    return permissions?.export_pdf===true&&((recipient?.type==='INTERNAL'&&/^ID:[A-Z0-9]{4,9}$/.test(recipient.value))||recipient?.type==='DNI_MASKED'&&/^[0-9]{2}\\*{2}[0-9]{2}\\*[0-9][A-Z]$/.test(recipient.value))&&typeof recipient.username==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(recipient.username);
  }
  function capture(host,metadata){
    const blocks=[];
    const text=n=>n.nodeType===3?n.textContent:[...n.childNodes].map(text).join(' ');
    const add=(type,value,extra={})=>{value=clean(value);if(value)blocks.push({type,text:value,...extra});};
    function visit(n){
      if(n.nodeType!==1)return;
      const tag=n.tagName.toLowerCase();
      if(n.hidden||n.getAttribute('aria-hidden')==='true'&&tag!=='svg'||n.matches('.executive-selection,.clave-network__controls,.clave-network__zoom,.clave-network__sr,.sr-only'))return;
      if((tag==='details'||tag==='dialog')&&!n.open||n.matches('.classroom-network .chart-top,.classroom-network .network-layers,.classroom-network .view-switch,.classroom-network .inspect-actions,.classroom-network .sr'))return;
      if(['button','input','select','label','script','style'].includes(tag)){
        if(tag==='input'&&n.type==='search'&&n.value)add('note','Filtro de texto: '+n.value);
        return;
      }
      if(tag==='article'&&n.querySelector('svg'))blocks.push({type:'keep',height:480});
      if(tag==='svg'){
        const clone=n.cloneNode(true),originals=[n,...n.querySelectorAll('*')],copies=[clone,...clone.querySelectorAll('*')];
        originals.forEach((node,i)=>{const c=copies[i];if(!c)return;const style=getComputedStyle(node);for(const property of ['fill','stroke','stroke-width','font-size','font-weight','opacity','fill-opacity','stroke-opacity']){const value=style.getPropertyValue(property);if(value)c.setAttribute(property,value);}if(node.tagName.toLowerCase()==='text'){c.setAttribute('stroke','none');c.setAttribute('stroke-width','0');}c.removeAttribute('tabindex');c.removeAttribute('role');});
        clone.setAttribute('font-family','DejaVu');
        blocks.push({type:'svg',svg:new XMLSerializer().serializeToString(clone)});return;
      }
      if(n.matches('.classroom-network .legend')){
        add('note',[...n.children].filter(c=>!c.hidden).map(c=>c.textContent.trim()).join(' · '));return;
      }
      if(tag==='table'){
        const rows=[...n.rows].filter(r=>!r.hidden).map(r=>[...r.cells].map(c=>clean(text(c))));
        if(rows.length)blocks.push({type:'table',rows});return;
      }
      if(n.matches('.score-track,.category-track')){
        const fill=n.querySelector('.score-fill,.category-fill');const percent=parseFloat(fill?.style.width);
        if(Number.isFinite(percent))blocks.push({type:'bar',percent:Math.max(0,Math.min(100,percent))});return;
      }
      if(n.matches('.score-axis')){add('note',text(n));return;}
      if(n.matches('.score-heading,.category-top,.clave-network__legend,.pagination,.clave-network__paging')){
        add('note',[...n.childNodes].filter(c=>c.nodeType!==1||c.tagName!=='BUTTON'||c.matches('.category-count')).map(text).join(' '));return;
      }
      if(/^h[1-6]$/.test(tag)){add(tag==='h2'?'section':'heading',text(n));return;}
      if(n.matches('.answer')&&n.querySelector('.answer-label')){
        add('value',[...n.childNodes].filter(c=>c.nodeType===3).map(text).join(' '));add('note',text(n.querySelector('.answer-label')));return;
      }
      if(['p','blockquote','summary','li'].includes(tag)){
        add(n.matches('.answer')?'value':n.matches('.coverage,.card-type')?'note':'text',text(n));return;
      }
      if(n.children.length&&[...n.children].every(c=>['SPAN','STRONG','SMALL','EM'].includes(c.tagName))){add('text',text(n));return;}
      if(!n.children.length){add('text',text(n));return;}
      [...n.children].forEach(visit);
    }
    visit(host);
    return {...metadata,blocks};
  }
  function newPassword(crypto=globalThis.crypto) {
    if(!crypto?.getRandomValues) throw Error('El navegador no puede crear la clave del PDF.');
    const hex=Array.from(crypto.getRandomValues(new Uint8Array(16)),byte=>byte.toString(16).padStart(2,'0')).join('');
    return hex.match(/.{8}/g).join('-');
  }
  async function create(snapshot,{recipient,permissions,password,PDFDocument=globalThis.PDFDocument,svgToPDF=globalThis.SVGtoPDF,fonts=globalThis.CLAVE_PDF_FONTS,crypto=globalThis.crypto}={}){
    if(!authorised(recipient,permissions))throw Error('Este perfil no tiene permiso para exportar PDF.');
    if(!PDFDocument||!fonts||!crypto?.getRandomValues)throw Error('No se pudo iniciar la exportación. Abre el archivo completo CLAVE.html.');
    if(!/^[0-9a-f]{8}(?:-[0-9a-f]{8}){3}$/.test(password)||password===recipient.username)throw Error('Falta la clave independiente del PDF.');
    const owner=[...crypto.getRandomValues(new Uint8Array(32))].map(n=>n.toString(16).padStart(2,'0')).join('');
    const doc=new PDFDocument({size:'A4',margins:{top:45,bottom:48,left:42,right:42},bufferPages:true,pdfVersion:'1.7ext3',userPassword:password,ownerPassword:owner,permissions:{printing:'highResolution',accessibility:true},info:{Title:ui('ARCO · Informe de CLAVE'),Author:'ARCO',Subject:ui('Vista consultada')}});
    const chunks=[];
    const completed=new Promise((resolve,reject)=>{doc.on('data',c=>chunks.push(c));doc.on('error',reject);doc.on('end',()=>{const size=chunks.reduce((n,c)=>n+c.length,0),bytes=new Uint8Array(size);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length;}resolve(bytes);});});
    const decode=b64=>Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
    doc.registerFont('DejaVu',decode(fonts.regular));doc.registerFont('DejaVuBold',decode(fonts.bold));doc.font('DejaVu');
    const left=42,width=doc.page.width-84,bottom=()=>doc.page.height-56;
    let y=45;
    const page=()=>{doc.addPage();y=45;};
    const ensure=h=>{if(y+h>bottom())page();};
    function paragraph(value,{size=10,bold=false,color='#234453',gap=7}={}){
      const content=String(value||'');doc.font(bold?'DejaVuBold':'DejaVu').fontSize(size).fillColor(color);
      // PDFKit wraps text and paginates long paragraphs without truncation.
      ensure(size*2);doc.text(content,left,y,{width,lineGap:3});y=doc.y+gap;
    }
    paragraph('ARCO / CLAVE',{size:10,bold:true,color:'#237575'});
    paragraph(snapshot.title,{size:21,bold:true});
    paragraph(snapshot.context,{size:10});
    paragraph(ui(snapshot.view),{size:12,bold:true});
    paragraph((snapshot.synthetic?ui('DATOS SIMULADOS')+' · ':'')+ui('Exportado el')+' '+snapshot.date,{size:9,color:'#536870'});
    paragraph(ui('Incluye la vista seleccionada y los apartados desplegados.'),{size:8,color:'#536870'});
    for(const block of snapshot.blocks){
      if(block.type==='keep'){ensure(block.height);
      }else if(block.type==='section'||block.type==='heading'){
        doc.font('DejaVuBold').fontSize(block.type==='section'?14:12);
        const h=doc.heightOfString(block.text,{width:width-20})+18;
        const next=snapshot.blocks[snapshot.blocks.indexOf(block)+1];ensure(h+(next?.type==='svg'?345:38));doc.roundedRect(left,y,width,h,7).fill('#edf4f3');
        doc.fillColor('#173f50').text(block.text,left+10,y+8,{width:width-20});y+=h+9;
      }else if(block.type==='bar'){
        ensure(18);doc.roundedRect(left,y,width,7,3).fill('#e8eeef');if(block.percent>0)doc.roundedRect(left,y,width*block.percent/100,7,Math.min(3,width*block.percent/200)).fill('#28847b');y+=15;
      }else if(block.type==='svg'){
        if(!svgToPDF)throw Error('No se ha podido exportar la red. Inténtalo de nuevo con el archivo completo.');
        const h=330;ensure(h+15);svgToPDF(doc,block.svg,left,y,{width,height:h,preserveAspectRatio:'xMidYMid meet',fontCallback:(_,bold)=>bold?'DejaVuBold':'DejaVu'});y+=h+15;
      }else if(block.type==='table'){
        const cols=Math.max(...block.rows.map(r=>r.length));
        // Keep the first (student) column in each horizontal group.
        for(let first=1;first<Math.max(cols,2);first+=3){
          const indices=[0,...Array.from({length:Math.min(3,cols-first)},(_,i)=>first+i)];
          const cw=width/indices.length;
          if(cols>4)paragraph(ui('Tabla · columnas')+' '+(first+1)+'–'+Math.min(cols,first+3),{size:9});
          const row=(cells,header=false)=>{
            const values=indices.map(i=>String(cells[i]||''));doc.font(header?'DejaVuBold':'DejaVu').fontSize(8);
            const h=Math.max(...values.map(v=>doc.heightOfString(v,{width:cw-12,lineGap:2})))+14;
            if(h>bottom()-45){ // Extremely long cells are expanded, never clipped.
              values.forEach((v,i)=>paragraph((block.rows[0][indices[i]]||'Dato')+': '+v,{size:9}));return;
            }
            if(y+h>bottom()){page();if(!header)row(block.rows[0],true);}
            if(header)doc.rect(left,y,width,h).fill('#e3eeed');
            const top=y;doc.font(header?'DejaVuBold':'DejaVu').fontSize(8).fillColor('#234453');
            values.forEach((v,i)=>doc.text(v,left+i*cw+6,top+6,{width:cw-12,lineGap:2}));
            y=top+h;doc.moveTo(left,y).lineTo(left+width,y).strokeColor('#d9e2e4').stroke();
          };
          block.rows.forEach((r,i)=>row(r,i===0));y+=12;
        }
      }else paragraph(block.text,{size:block.type==='value'?18:block.type==='note'?9:10,bold:block.type==='value',color:block.type==='note'?'#536870':'#234453'});
    }
    const range=doc.bufferedPageRange();
    for(let i=range.start;i<range.start+range.count;i++){
      doc.switchToPage(i);doc.page.margins.bottom=0;const h=doc.page.height;
      doc.save().fillOpacity(1).fillColor('#536870').font('DejaVu').fontSize(8).text('ARCO · '+(i+1)+' / '+range.count,left,h-32,{width,lineBreak:false,align:'center'}).restore();
    }
    doc.end();return completed;
  }
  return {authorised,capture,create,newPassword};
});
`,`/* CLAVE: local declarative data reader. No DOM, storage or network access. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ClaveData = api;
})(globalThis, function () {
  'use strict';
  const MAX_BYTES = 40 * 1024 * 1024;
  const HEADERS = {
    entities: ['id', 'parent_id', 'level', 'label'],
    values: ['entity_id', 'indicator_id', 'raw_value', 'value', 'status'],
    aggregates: ['entity_id', 'indicator_id', 'statistic', 'category', 'value', 'n_valid', 'n_total', 'status'],
    edges: ['indicator_id', 'source_id', 'target_id', 'relation', 'weight'],
    normalization: ['reference_id', 'center_id', 'indicator_id', 'minimum', 'maximum', 'direction', 'period_id', 'n_valid']
  };
  const LIMITS = { entities: 10000, values: 250000, aggregates: 500000, edges: 150000, normalization: 100000 };
  const fail = message => { throw new Error(message); };
  const check = (condition, message) => { if (!condition) fail(message); };
  const object = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const text = v => typeof v === 'string' && v.length > 0 && v.length <= 20000;
  const key = (...parts) => JSON.stringify(parts);
  const same = (a, b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) < 0.000002;
  function number(v, where) {
    check(typeof v === 'string' && /^[-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[-+]?\\d+)?$/i.test(v), where + ': número no válido.');
    const n = Number(v); check(Number.isFinite(n), where + ': número fuera de rango.'); return n;
  }
  function count(v, where) { const n = number(v, where); check(Number.isSafeInteger(n) && n >= 0, where + ': recuento no válido.'); return n; }
  function exactKeys(o, expected, where) {
    check(object(o) && Object.keys(o).length === expected.length && expected.every(k => Object.hasOwn(o, k)), where + ': estructura no válida.');
  }
  function parseCSV(input, table) {
    check(typeof input === 'string' && input.length <= MAX_BYTES, 'CSV demasiado grande.');
    if (table) check(Object.hasOwn(HEADERS, table), 'Tabla CSV no compatible.');
    let csv = input.replace(/^\\uFEFF/, ''), rows = [], row = [], cell = '', state = 'start';
    const addCell = () => {
      check(cell.length <= 20000, 'CSV: campo demasiado largo.');
      // Known contracts bound even the header; generic CSV uses its first row.
      const width = table ? HEADERS[table].length : rows[0]?.length;
      check(width === undefined || row.length < width, 'CSV: número de columnas incorrecto.');
      row.push(cell); cell = '';
    };
    const addRow = () => { addCell(); rows.push(row); row = []; check(rows.length <= (LIMITS[table] || 500000) + 1, 'CSV: demasiadas filas.'); };
    for (let i = 0; i < csv.length; i++) {
      const c = csv[i];
      if (state === 'quoted') {
        if (c === '"') { if (csv[i + 1] === '"') { cell += '"'; i++; } else state = 'closed'; }
        else cell += c;
      } else if (c === ',') { addCell(); state = 'start'; }
      else if (c === '\\n' || c === '\\r') { if (c === '\\r' && csv[i + 1] === '\\n') i++; addRow(); state = 'start'; }
      else if (state === 'closed') fail('CSV: hay caracteres después de cerrar las comillas.');
      else if (c === '"') { check(state === 'start', 'CSV: comillas no válidas.'); state = 'quoted'; }
      else { cell += c; state = 'plain'; }
      check(cell.length <= 20000, 'CSV: campo demasiado largo.');
    }
    check(state !== 'quoted', 'CSV: comillas sin cerrar.');
    if (row.length || cell.length || state !== 'start') addRow();
    check(rows.length > 0, 'CSV vacío.');
    const headers = rows.shift();
    check(headers.every(text) && new Set(headers).size === headers.length, 'CSV: encabezados repetidos o vacíos.');
    if (table) check(HEADERS[table] && key(...headers) === key(...HEADERS[table]), table + '.csv: encabezados incompatibles.');
    return rows.map((r, i) => {
      check(r.length === headers.length, (table || 'CSV') + ': número de columnas incorrecto en fila ' + (i + 2) + '.');
      return Object.fromEntries(headers.map((h, j) => [h, r[j]]));
    });
  }
  function createModel(bundle) {
    check(object(bundle) && object(bundle.manifest) && object(bundle.tables), 'Falta el manifiesto o las tablas.');
    const { manifest: m, tables: t } = bundle;
    check(['1.0.0', '1.1.0', '1.2.0', '1.3.0'].includes(m.schema_version), 'Versión de datos no compatible. Actualiza CLAVE para abrir una edición posterior.');
    if(m.schema_version==='1.2.0'||m.schema_version==='1.3.0'&&m.provenance!==undefined){
      exactKeys(m.provenance,['generator','version','engine_version','configuration_sha256'],'Procedencia del informe');
      check(m.provenance.generator==='DOVELA'&&/^[0-9A-Za-z.-]{1,64}$/.test(m.provenance.version)&&/^[0-9A-Za-z.-]{1,64}$/.test(m.provenance.engine_version)&&/^[a-f0-9]{64}$/.test(m.provenance.configuration_sha256),'Procedencia del informe no válida.');
    } else check(m.provenance===undefined,'La procedencia requiere la versión de datos 1.2.0.');
    const scoped = m.schema_version === '1.1.0' || (['1.2.0','1.3.0'].includes(m.schema_version)&&m.access!==undefined);
    if (scoped) {
      exactKeys(m.access, ['roots', 'normalization_reference'], 'Ámbito de acceso');
      check(Array.isArray(m.access.roots) && m.access.roots.length > 0 && m.access.roots.length <= LIMITS.entities && m.access.roots.every(text) && new Set(m.access.roots).size === m.access.roots.length && m.access.normalization_reference === 'source_center_period', 'Ámbito de acceso no válido.');
    } else check(m.access === undefined, 'El ámbito de acceso requiere la versión de datos 1.1.0.');
    check(text(m.dataset_id) && text(m.title) && typeof m.synthetic === 'boolean', 'Manifiesto: identificación incompleta.');
    check(object(m.period) && text(m.period.id) && text(m.period.label), 'Manifiesto: periodo incompleto.');
    check(Array.isArray(m.hierarchy) && m.hierarchy.length >= 2 && m.hierarchy.length <= 16, 'Jerarquía no válida.');
    const levels = new Map();
    m.hierarchy.forEach((l, i) => {
      check(object(l) && text(l.id) && text(l.label) && !levels.has(l.id) && l.parent === (i ? m.hierarchy[i - 1].id : null), 'Jerarquía: niveles repetidos o padres incorrectos.');
      levels.set(l.id, l);
    });
    check(m.hierarchy[0].id === 'center' && m.hierarchy.at(-1).id === 'student', 'La jerarquía debe empezar en centro y terminar en estudiante.');
    check(Array.isArray(m.sections) && m.sections.length > 0 && m.sections.length <= 100, 'Secciones no válidas.');
    const sections = new Set();
    m.sections.forEach(s => { check(object(s) && text(s.id) && text(s.label) && Number.isFinite(s.order) && !sections.has(s.id), 'Sección no válida o repetida.'); sections.add(s.id); });
    check(Array.isArray(m.indicators) && m.indicators.length > 0 && m.indicators.length <= 200, 'Indicadores no válidos.');
    const indicators = new Map(), options = new Map();
    const aggregations = { scale: 'mean', categorical: 'distribution', text: 'list', network: 'network' };
    m.indicators.forEach(ind => {
      check(object(ind) && text(ind.id) && !indicators.has(ind.id) && text(ind.label) && text(ind.question) && sections.has(ind.section_id) && Number.isFinite(ind.order) && typeof ind.summary === 'boolean', 'Indicador incompleto o repetido.');
      check(Object.hasOwn(aggregations, ind.type) && aggregations[ind.type] === ind.aggregation, 'Tipo o agregación de indicador no compatible.');
      check(Array.isArray(ind.levels) && ind.levels.length > 0 && new Set(ind.levels).size === ind.levels.length && ind.levels.every(l => levels.has(l)), 'Niveles de indicador no válidos.');
      if (ind.type === 'categorical') {
        check(Array.isArray(ind.options) && ind.options.length > 0 && ind.options.length <= 100, 'Categorías no válidas.');
        const ids = new Set(); ind.options.forEach(o => { check(object(o) && text(o.id) && text(o.label) && !ids.has(o.id), 'Categoría repetida o incompleta.'); ids.add(o.id); }); options.set(ind.id, ids);
      }
      if (ind.normalization !== undefined) {
        const n = ind.normalization;
        check(ind.type === 'scale' && object(n) && ['minmax','theoretical'].includes(n.method) && n.reference === 'center_period' && ['higher_better', 'lower_better'].includes(n.direction) && n.degenerate === 'unavailable', 'Normalización no compatible.');
        if(n.options_version!==undefined){
          check(m.schema_version==='1.3.0'&&n.options_version===1&&Number.isInteger(n.min_valid)&&n.min_valid>=0&&n.min_valid<=5000&&typeof n.show_reference==='boolean','Opciones de referencia no compatibles.');
          check(Object.keys(n).every(k=>['method','reference','direction','degenerate','options_version','min_valid','show_reference','bounds'].includes(k)),'Opciones de referencia desconocidas.');
          if(n.method==='theoretical'){exactKeys(n.bounds,['minimum','maximum'],'Límites teóricos');check(Number.isFinite(n.bounds.minimum)&&Number.isFinite(n.bounds.maximum)&&n.bounds.maximum>n.bounds.minimum,'Límites teóricos no válidos.');}
          else check(n.bounds===undefined,'El método observado no admite límites teóricos.');
        }else check(n.method==='minmax'&&n.min_valid===undefined&&n.show_reference===undefined&&n.bounds===undefined,'Las opciones nuevas requieren la versión 1.3.0.');
      }
      if (ind.type === 'network') {
        const n = ind.network;
        check(object(n) && n.directed === true && n.reference === 'center' && Number.isFinite(n.weight_min) && Number.isFinite(n.weight_max) && n.weight_min > 0 && n.weight_max >= n.weight_min && Array.isArray(n.relations) && n.relations.length > 0 && n.relations.length <= 100, 'Configuración de red no válida.');
        const ids = new Set(); n.relations.forEach(r => { check(object(r) && text(r.id) && text(r.label) && !ids.has(r.id), 'Relación repetida o incompleta.'); ids.add(r.id); }); options.set(ind.id, ids);
      }
      indicators.set(ind.id, ind);
    });
    exactKeys(m.files, Object.keys(HEADERS), 'Archivos del manifiesto');
    Object.keys(HEADERS).forEach(name => {
      check(m.files[name] === name + '.csv', 'Nombre de archivo no compatible: ' + name + '.');
      check(Array.isArray(t[name]) && t[name].length <= LIMITS[name], name + ': tabla ausente o demasiado grande.');
      t[name].forEach((r, i) => { exactKeys(r, HEADERS[name], name + ', fila ' + (i + 2)); check(Object.values(r).every(v => typeof v === 'string' && v.length <= 20000), name + ': todos los campos deben ser texto CSV.'); });
    });
    const entities = new Map(), childrenIndex = new Map(), paths = new Map(), descendants = new Map();
    t.entities.forEach((e, i) => { check(text(e.id) && text(e.label) && levels.has(e.level) && !entities.has(e.id), 'entities.csv, fila ' + (i + 2) + ': entidad no válida o ID repetido.'); entities.set(e.id, e); childrenIndex.set(e.id, []); descendants.set(e.id, []); });
    check(entities.size > 0, 'No hay entidades para consultar.');
    t.entities.forEach(e => {
      const expected = levels.get(e.level).parent;
      check(expected === null ? e.parent_id === '' : entities.get(e.parent_id)?.level === expected, 'entities.csv: padre o nivel incorrecto.');
      if (e.parent_id) childrenIndex.get(e.parent_id).push(e);
    });
    t.entities.forEach(e => { const p = []; let node = e; while (node) { p.unshift(node); node = entities.get(node.parent_id); } paths.set(e.id, p); if (e.level === 'student') for (const ancestor of p) descendants.get(ancestor.id).push(e); });
    const individuals = t.entities.filter(e => e.level === 'student');
    check(individuals.length > 0, 'No hay estudiantes para consultar.');
    if (scoped) {
      const roots = new Set(m.access.roots), ancestors = new Set();
      for (const id of roots) {
        check(entities.has(id) && descendants.get(id).length > 0, 'Ámbito de acceso: raíz inexistente o sin estudiantes.');
        const p = paths.get(id);
        check(!p.slice(0, -1).some(e => roots.has(e.id)), 'Ámbito de acceso: las raíces se solapan.');
        p.forEach(e => ancestors.add(e.id));
      }
      for (const e of t.entities) check(ancestors.has(e.id) || paths.get(e.id).some(p => roots.has(p.id)), 'Ámbito de acceso: entidad fuera de las raíces autorizadas.');
    }
    for(const i of indicators.values()){
      const n=i.network;
      if(i.type!=='network'||!n)continue;
      if(n.classroom_layer!==undefined)check(['relationships','peer_mentions','mediation'].includes(n.classroom_layer),'Tipo de red del aula no admitido.');
      if(n.self_nominations===undefined)continue;
      check(['peer_mentions','mediation'].includes(n.classroom_layer)&&Array.isArray(n.self_nominations)&&n.self_nominations.length<=individuals.length,'Autoselecciones de la red no válidas.');
      const seen=new Set(),relations=new Set(n.relations.map(r=>r.id));
      for(const answer of n.self_nominations){
        exactKeys(answer,['id','relation'],'Autoselección de la red');
        check(entities.get(answer.id)?.level==='student'&&!seen.has(answer.id)&&(answer.relation===null||relations.has(answer.relation)),'Autoselección fuera de ámbito o duplicada.');
        seen.add(answer.id);
      }
    }
    const participation = new Map();
    if (m.network_coverage !== undefined) {
      check(Array.isArray(m.network_coverage) && m.network_coverage.length <= 20, 'Cobertura de red no válida.');
      const groupIds = new Set(individuals.map(s => s.parent_id));
      const types = new Map([['network','network'],['self','categorical'],['received_flag','categorical'],
        ['sent','scale'],['received','scale'],['reciprocal','scale']]);
      for (const source of m.network_coverage) {
        exactKeys(source, source.people===undefined ? ['measures','groups'] : ['measures','groups','people'], 'Cobertura de la pregunta');
        const people=new Map();
        if(source.people!==undefined){
          check(Array.isArray(source.people)&&source.people.length===individuals.length,'Faltan personas en la cobertura.');
          for(const person of source.people){
            exactKeys(person,['id','eligible','valid'],'Informantes por persona');
            check(entities.get(person.id)?.level==='student'&&!people.has(person.id)&&Number.isSafeInteger(person.eligible)&&
              Number.isSafeInteger(person.valid)&&person.valid>=0&&person.valid<=person.eligible&&person.eligible<10000,'Cobertura individual fuera de ámbito o de rango.');
            people.set(person.id,{eligible:person.eligible,valid:person.valid});
          }
        }
        check(Array.isArray(source.groups) && source.groups.length === groupIds.size, 'Faltan grupos en la cobertura de la red.');
        const seen = new Set(), counts = new Map();
        for (const group of source.groups) {
          exactKeys(group, ['id','answered'], 'Participación del grupo');
          check(groupIds.has(group.id) && !seen.has(group.id) && Number.isSafeInteger(group.answered) &&
            group.answered >= 0 && group.answered <= descendants.get(group.id).length, 'Participación fuera de ámbito o de rango.');
          seen.add(group.id);
          for (const ancestor of paths.get(group.id)) counts.set(ancestor.id, (counts.get(ancestor.id) || 0) + group.answered);
        }
        check(Array.isArray(source.measures) && source.measures.length > 0 && source.measures.length <= indicators.size, 'Indicadores de participación no válidos.');
        for (const measure of source.measures) {
          exactKeys(measure, ['id','operation'], 'Indicador de red');
          check(indicators.has(measure.id) && !participation.has(measure.id) &&
            indicators.get(measure.id).type === types.get(measure.operation), 'Indicador de participación incompatible o repetido.');
          participation.set(measure.id, {operation:measure.operation, counts, people});
        }
      }
    }
    const valueIndex = new Map(), aggregateIndex = new Map(), edgeIndex = new Map(), refs = new Map();
    const valueIndicators = m.indicators.filter(i => i.type !== 'network');
    // Bound the declared matrices before allocating verification statistics. A
    // sparse malicious file must not trigger entities × indicators expansion.
    const nonIndividualCount = t.entities.length - individuals.length;
    const aggregateWidth = valueIndicators.reduce((n, i) => n + (i.type === 'scale' ? 2 : i.type === 'categorical' ? 2 * i.options.length : 0), 0);
    check(individuals.length * valueIndicators.length <= LIMITS.values, 'La matriz estudiante–indicador supera el límite de valores.');
    check(nonIndividualCount * aggregateWidth <= LIMITS.aggregates, 'La matriz de agregados supera el límite de resultados.');
    check(t.entities.filter(e => e.level === 'center').length * valueIndicators.filter(i => i.normalization).length <= LIMITS.normalization, 'La matriz de normalización supera el límite de referencias.');
    t.values.forEach((r, i) => {
      const where = 'values.csv, fila ' + (i + 2), ind = indicators.get(r.indicator_id), k = key(r.entity_id, r.indicator_id);
      check(entities.get(r.entity_id)?.level === 'student' && ind && ind.type !== 'network' && !valueIndex.has(k), where + ': referencia o combinación repetida no válida.');
      check(['observed', 'not_answered', 'not_applicable', 'insufficient'].includes(r.status), where + ': estado no válido.');
      if (r.status !== 'observed') { check(r.value === '', where + ': un dato ausente no puede tener puntuación.'); if (r.status !== 'insufficient') check(r.raw_value === '', where + ': una respuesta ausente no puede tener valor original.'); }
      else {
        check(r.value !== '', where + ': valor observado vacío.');
        if (ind.type === 'scale') { const n = number(r.value, where); check(n >= 0 && n <= 10, where + ': escala fuera de 0–10.'); check(r.raw_value !== '', where + ': falta el valor original.'); }
        if (ind.type === 'categorical') check(options.get(ind.id).has(r.value), where + ': categoría desconocida.');
        if (ind.type === 'text') check(r.raw_value === r.value, where + ': texto original modificado.');
      }
      if (ind.type === 'scale' && r.raw_value !== '') number(r.raw_value, where);
      valueIndex.set(k, r);
    });
    check(t.values.length === individuals.length * valueIndicators.length, 'values.csv: faltan combinaciones estudiante–indicador.');
    // Validation statistics are computed only to verify DOVELA, never used for display.
    const stats = new Map();
    for (const e of t.entities) if (e.level !== 'student') for (const ind of valueIndicators) if (['scale', 'categorical'].includes(ind.type)) stats.set(key(e.id, ind.id), { n: 0, sum: 0, rawN: 0, rawSum: 0, counts: new Map() });
    for (const r of t.values) {
      const ind = indicators.get(r.indicator_id); if (!['scale', 'categorical'].includes(ind.type)) continue;
      for (const e of paths.get(r.entity_id).slice(0, -1)) {
        const s = stats.get(key(e.id, ind.id));
        if (r.status === 'observed') { s.n++; if (ind.type === 'scale') s.sum += Number(r.value); else s.counts.set(r.value, (s.counts.get(r.value) || 0) + 1); }
        if (ind.type === 'scale' && r.raw_value !== '') { s.rawN++; s.rawSum += Number(r.raw_value); }
      }
    }
    const aggregateKeys = new Set();
    for (let i = 0; i < t.aggregates.length; i++) {
      const r = t.aggregates[i], where = 'aggregates.csv, fila ' + (i + 2), ind = indicators.get(r.indicator_id), entity = entities.get(r.entity_id);
      check(entity && entity.level !== 'student' && ind && ['scale', 'categorical'].includes(ind.type), where + ': referencia no válida.');
      const k = key(r.entity_id, r.indicator_id, r.statistic, r.category); check(!aggregateKeys.has(k), where + ': agregado repetido.'); aggregateKeys.add(k);
      const s = stats.get(key(r.entity_id, ind.id)); let expected, valid;
      if (ind.type === 'scale') { check(r.category === '' && ['mean', 'raw_mean'].includes(r.statistic), where + ': estadístico no válido.'); valid = r.statistic === 'mean' ? s.n : s.rawN; expected = (r.statistic === 'mean' ? s.sum : s.rawSum) / valid; }
      else { check(options.get(ind.id).has(r.category) && ['count', 'percent'].includes(r.statistic), where + ': categoría o estadístico no válido.'); valid = s.n; expected = (s.counts.get(r.category) || 0) * (r.statistic === 'percent' ? 100 / valid : 1); }
      check(count(r.n_total, where) === descendants.get(entity.id).length && count(r.n_valid, where) === valid, where + ': participación incoherente.');
      check(valid ? r.status === 'observed' && same(number(r.value, where), expected) : r.status === 'insufficient' && r.value === '', where + ': resultado incoherente con los valores individuales.');
      const ik = key(entity.id, ind.id); if (!aggregateIndex.has(ik)) aggregateIndex.set(ik, []); aggregateIndex.get(ik).push(r);
    }
    for (const e of t.entities) if (e.level !== 'student') for (const ind of valueIndicators) {
      if (ind.type === 'scale') for (const stat of ['mean', 'raw_mean']) check(aggregateKeys.has(key(e.id, ind.id, stat, '')), 'aggregates.csv: falta un resultado de escala.');
      if (ind.type === 'categorical') for (const o of ind.options) for (const stat of ['count', 'percent']) check(aggregateKeys.has(key(e.id, ind.id, stat, o.id)), 'aggregates.csv: falta un resultado de categoría.');
    }
    const refIds = new Set();
    for (const r of t.normalization) {
      const ind = indicators.get(r.indicator_id), k = key(r.center_id, r.indicator_id);
      check(text(r.reference_id) && !refIds.has(r.reference_id) && !refs.has(k) && entities.get(r.center_id)?.level === 'center' && ind?.normalization && r.direction === ind.normalization.direction && r.period_id === m.period.id, 'normalization.csv: referencia incoherente o repetida.');
      const raw = descendants.get(r.center_id).map(e => valueIndex.get(key(e.id, ind.id))).filter(v => v.raw_value !== '').map(v => Number(v.raw_value));
      const n = count(r.n_valid, 'normalization.csv');
      if (scoped) {
        // Original centre references travel with the encrypted subset. Verify
        // internal consistency, without claiming to verify excluded records.
        check(n >= raw.length, 'normalization.csv: recuento de referencia inferior a los datos disponibles.');
        if (!n) check(r.minimum === '' && r.maximum === '', 'normalization.csv: una referencia vacía no admite extremos.');
        else {
          const min = number(r.minimum, 'normalization.csv'), max = number(r.maximum, 'normalization.csv');
          check(min <= max && raw.every(v => v >= min && v <= max), 'normalization.csv: extremos de referencia incompatibles con los datos disponibles.');
        }
      } else {
        check(n === raw.length, 'normalization.csv: recuento incorrecto.');
        check(raw.length ? same(number(r.minimum, 'normalization.csv'), Math.min(...raw)) && same(number(r.maximum, 'normalization.csv'), Math.max(...raw)) : r.minimum === '' && r.maximum === '', 'normalization.csv: extremos incorrectos.');
      }
      refIds.add(r.reference_id); refs.set(k, r);
    }
    for (const e of t.entities) if (e.level === 'center') for (const ind of valueIndicators.filter(i => i.normalization)) check(refs.has(key(e.id, ind.id)), 'normalization.csv: falta una referencia de centro.');
    for (const r of t.values) {
      const ind = indicators.get(r.indicator_id); if (!ind.normalization || r.raw_value === '') continue;
      const ref = refs.get(key(paths.get(r.entity_id)[0].id, ind.id)), min = ind.normalization.method==='theoretical'?ind.normalization.bounds.minimum:Number(ref.minimum), max = ind.normalization.method==='theoretical'?ind.normalization.bounds.maximum:Number(ref.maximum);
      if(ind.normalization.method==='theoretical')check(Number(r.raw_value)>=min&&Number(r.raw_value)<=max,'values.csv: valor fuera de límites teóricos.');
      if (min === max||Number(ref.n_valid)<(ind.normalization.min_valid??0)) check(r.status === 'insufficient' && r.value === '', 'values.csv: referencia insuficiente para puntuar.');
      else { const raw = Number(r.raw_value), expected = 10 * (ref.direction === 'higher_better' ? raw - min : max - raw) / (max - min); check(r.status === 'observed' && same(Number(r.value), expected), 'values.csv: puntuación incompatible con la normalización.'); }
    }
    const edgeKeys = new Set();
    t.edges.forEach((r, i) => {
      const where = 'edges.csv, fila ' + (i + 2), ind = indicators.get(r.indicator_id), source = entities.get(r.source_id), target = entities.get(r.target_id), k = key(r.indicator_id, r.source_id, r.target_id, r.relation);
      check(ind?.type === 'network' && source?.level === 'student' && target?.level === 'student' && source.id !== target.id && paths.get(source.id)[0].id === paths.get(target.id)[0].id && options.get(ind.id).has(r.relation) && !edgeKeys.has(k), where + ': vínculo no válido o repetido.');
      const w = number(r.weight, where); check(w >= ind.network.weight_min && w <= ind.network.weight_max, where + ': intensidad fuera de rango.'); edgeKeys.add(k);
      if (!edgeIndex.has(ind.id)) edgeIndex.set(ind.id, []); edgeIndex.get(ind.id).push(r);
    });
    return { manifest: m, tables: t, entities, indicators,
      networkInformants(id, indicator) { return participation.get(indicator)?.people.get(id) || null; },
      networkParticipation(id, indicator) {
        const source = participation.get(indicator);
        return source?.counts.has(id) ? {operation:source.operation, answered:source.counts.get(id), total:descendants.get(id).length} : null;
      },
      children: id => (childrenIndex.get(id) || []).slice(), students: id => (descendants.get(id) || []).slice(), path: id => (paths.get(id) || []).slice(),
      value: (id, indicator) => valueIndex.get(key(id, indicator)) || null,
      aggregates: (id, indicator) => (aggregateIndex.get(key(id, indicator)) || []).slice(), edges: indicator => (edgeIndex.get(indicator) || []).slice() };
  }
  function base64(value, expected, where) {
    check(typeof value === 'string' && value.length <= MAX_BYTES && value.length % 4 === 0 && /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value), where + ': codificación no válida.');
    const bytes = Uint8Array.from(atob(value), c => c.charCodeAt(0));
    check(expected ? bytes.length === expected : bytes.length >= 16, where + ': tamaño no válido.'); return bytes;
  }
  async function openPackage(buffer, password) {
    check(buffer instanceof ArrayBuffer || ArrayBuffer.isView(buffer), 'No se ha seleccionado un archivo válido.');
    check(buffer.byteLength > 0 && buffer.byteLength <= MAX_BYTES, 'El archivo debe ocupar como máximo 40 MiB.');
    check(typeof password === 'string' && password.length > 0 && password.length <= 1024, 'Introduce una contraseña válida.');
    check(globalThis.crypto?.subtle, 'Abre el archivo CLAVE.html guardado en tu equipo con Chrome o Edge. La vista previa de DOVELA no permite abrir otros archivos protegidos.');
    const decoder = new TextDecoder('utf-8', { fatal: true }), encoder = new TextEncoder(); let envelope;
    try { envelope = JSON.parse(decoder.decode(buffer)); } catch { fail('El archivo no es un paquete ARCO válido.'); }
    if (object(envelope) && envelope.format === 'ARCO' && [2,3].includes(envelope.version)) {
      exactKeys(envelope, ['format', 'version', 'recipients'], 'Paquete');
      check(Array.isArray(envelope.recipients) && envelope.recipients.length > 0 && envelope.recipients.length <= 10, 'Destinatarios del paquete no válidos.');
      const ids = new Set();
      for (const recipient of envelope.recipients) {
        exactKeys(recipient, ['id', 'envelope'], 'Destinatario');
        check(typeof recipient.id === 'string' && /^[A-F0-9]{8}$/.test(recipient.id) && !ids.has(recipient.id), 'Identificador de destinatario no válido o repetido.');
        ids.add(recipient.id);
        exactKeys(recipient.envelope, ['format', 'version', 'kdf', 'cipher', 'ciphertext'], 'Paquete de destinatario');
        check(recipient.envelope.format === 'ARCO' && recipient.envelope.version === 1, 'Versión de paquete de destinatario no compatible.');
      }
      if(envelope.version === 3){
        // No public password hash: every attempt uses the full slow KDF.
        // Bounded to ten recipients; only the matching authenticated payload is returned.
        for(const recipient of envelope.recipients){
          try{return await openPackage(encoder.encode(JSON.stringify(recipient.envelope)),password);}catch(_){/* Try the next independently protected scope. */}
        }
        fail('No se ha podido abrir el archivo. Revisa la contraseña y que el archivo esté completo.');
      }
      const id = /^[A-F0-9]{8}-.+$/.test(password) ? password.slice(0, 8) : '';
      const recipient = envelope.recipients.find(r => r.id === id);
      check(recipient, 'No se ha podido abrir el archivo. Revisa la contraseña y que el archivo esté completo.');
      // Exactly one recipient and one derivation. Never try other passwords or
      // recipients; the complete password, including its prefix, derives the key.
      envelope = recipient.envelope;
    }
    exactKeys(envelope, ['format', 'version', 'kdf', 'cipher', 'ciphertext'], 'Paquete');
    check(envelope.format === 'ARCO' && envelope.version === 1, 'Versión de paquete no compatible.');
    exactKeys(envelope.kdf, ['name', 'hash', 'iterations', 'salt'], 'Derivación de clave');
    exactKeys(envelope.cipher, ['name', 'iv'], 'Cifrado');
    check(envelope.kdf.name === 'PBKDF2' && envelope.kdf.hash === 'SHA-256' && envelope.kdf.iterations === 600000 && envelope.cipher.name === 'AES-GCM', 'Protección del paquete no compatible.');
    const salt = base64(envelope.kdf.salt, 16, 'Sal'), iv = base64(envelope.cipher.iv, 12, 'Vector'), ciphertext = base64(envelope.ciphertext, 0, 'Contenido');
    let plain;
    try {
      const secret = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveKey']);
      const derived = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' }, secret, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: encoder.encode('ARCO:1'), tagLength: 128 }, derived, ciphertext);
    } catch { fail('No se ha podido abrir el archivo. Revisa la contraseña y que el archivo esté completo.'); }
    let payload;
    try {
      check(plain.byteLength <= MAX_BYTES, 'El contenido del paquete supera el límite de tamaño.');
      payload = JSON.parse(decoder.decode(plain));
    } catch { fail('El contenido del paquete no es válido o supera el límite de tamaño.'); }
    finally { if (plain) new Uint8Array(plain).fill(0); }
    return createReport(payload);
  }
  function createReport(payload) {
    if (payload?.format === 'ARCO_PERSONAL') {
      check([1,2].includes(payload.version), 'Versión de informe personal no compatible.');
      exactKeys(payload, payload.version===2?['format','version','recipient','permissions','report']:['format','version','recipient','report'], 'Informe personal');
      exactKeys(payload.recipient, payload.version===2?['type','value','username']:['type','value'], 'Destinatario');
      if(payload.version===2){
        exactKeys(payload.permissions,['export_pdf'],'Permisos');
        check(typeof payload.permissions.export_pdf==='boolean','Permiso de PDF no válido.');
        const username=payload.recipient.username;
        check(typeof username==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(username),'Nombre de usuario no válido.');
      }
      const identity=payload.recipient;
      check(typeof identity.value === 'string' && ((payload.version===2&&identity.type==='INTERNAL'&&/^ID:[A-Z0-9]{4,9}$/.test(identity.value)) || (identity.type === 'DNI' && /^[0-9]{8}[A-Z]$/.test(identity.value)) || (identity.type === 'DNI_MASKED' && /^[0-9]{2}\\*{2}[0-9]{2}\\*[0-9][A-Z]$/.test(identity.value))), 'DNI del destinatario no válido.');
      check(!payload.report?.format || payload.report.format === 'ARCO_SERIES', 'Contenido de informe personal no válido.');
      const model = createReport(payload.report);
      return {...model, permissions:{export_pdf:payload.version===2&&payload.permissions.export_pdf}, recipient: identity.type==='INTERNAL'?{...identity}:{type:'DNI_MASKED',value:[...identity.value].map((char,index)=>[2,3,6].includes(index)?'*':char).join(''),...(payload.version===2?{username:identity.username}:{})}};
    }
    if (payload?.format === 'ARCO_SERIES') {
      exactKeys(payload, ['format', 'version', 'reports'], 'Informe de varias olas');
      check(payload.version === 1 && Array.isArray(payload.reports) && payload.reports.length >= 1 && payload.reports.length <= 3, 'El informe admite entre una y tres olas.');
      const models = payload.reports.map(p => { check(!p?.format, 'No se pueden anidar colecciones de olas.'); return createReport(p); });
      check(new Set(models.map(m => m.manifest.period.id)).size === models.length, 'Los identificadores de las olas no pueden repetirse.');
      return {...models[0], waves: models};
    }
    exactKeys(payload, ['manifest', 'files'], 'Contenido');
    exactKeys(payload.files, Object.keys(HEADERS).map(n => n + '.csv'), 'Tablas del paquete');
    const tables = {}; for (const name of Object.keys(HEADERS)) tables[name] = parseCSV(payload.files[name + '.csv'], name);
    return createModel({ manifest: payload.manifest, tables });
  }
  function participationText({answered, total}) {
    const percentage = (100 * answered / total).toLocaleString('es-ES', {maximumFractionDigits:1});
    return (answered === 1 ? 'Ha respondido ' : 'Han respondido ') + answered + ' de ' + total +
      ' ' + (total === 1 ? 'persona' : 'personas') + ' de este ámbito a la pregunta (' + percentage + ' %).';
  }
  return { createModel, createReport, openPackage, parseCSV, participationText, HEADERS, MAX_BYTES };
});
`,`(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ClaveNetwork = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const palette = ['#167d8d', '#c35c4f', '#6655a2', '#a87c15', '#486f47', '#8c547c'];
  const ns = 'http://www.w3.org/2000/svg';
  let instanceCount = 0;
  const compare = (a, b) => String(a.label || a.id).localeCompare(String(b.label || b.id), 'es', { numeric: true }) || a.id.localeCompare(b.id);
  function entity(model, id) { const map = model.entities || model.entitiesMap; return map instanceof Map ? map.get(id) : map[id]; }
  function centerId(model, id) {
    const current = entity(model, id);
    if (current && current.level === 'center') return current.id;
    const parent = model.path(id).find(item => item.level === 'center');
    return parent ? parent.id : null;
  }
  function buildGraph(model, entityId, indicator) {
    const current = entity(model, entityId);
    if (!current) return { nodes: [], edges: [], focalId: null, centerId: null };
    const scope = current.level === 'student' ? [current] : model.students(entityId);
    const included = new Set(scope.map(item => item.id));
    // Scoped to this graph: a new wave or report must resolve its own hierarchy.
    const centers = new Map();
    const centerFor = id => {
      if (!centers.has(id)) centers.set(id, centerId(model, id));
      return centers.get(id);
    };
    const center = centerFor(entityId);
    const edges = model.edges(indicator.id).filter(edge => {
      const source = entity(model, edge.source_id), target = entity(model, edge.target_id);
      return source && target && source.level === 'student' && target.level === 'student' &&
        (included.has(source.id) || included.has(target.id)) &&
        centerFor(source.id) === center && centerFor(target.id) === center;
    });
    const ids = new Set(included);
    edges.forEach(edge => { ids.add(edge.source_id); ids.add(edge.target_id); });
    const nodes = Array.from(ids, id => ({ ...entity(model, id), external: current.level !== 'student' && !included.has(id) })).sort(compare);
    return { nodes, edges, focalId: current.level === 'student' ? current.id : null, centerId: center };
  }
  function layoutGraph(graph) {
    const ring = graph.nodes.filter(node => node.id !== graph.focalId);
    const radius = Math.max(210, ring.length * 8);
    const margin = 155;
    const size = (radius + margin) * 2;
    const middle = size / 2;
    const positions = new Map();
    ring.forEach((node, index) => {
      const angle = -Math.PI / 2 + index * Math.PI * 2 / Math.max(1, ring.length);
      positions.set(node.id, { x: middle + radius * Math.cos(angle), y: middle + radius * Math.sin(angle), angle });
    });
    if (graph.focalId) positions.set(graph.focalId, { x: middle, y: middle, angle: 0 });
    return { positions, size, middle, radius };
  }
  // Weighted undirected modularity local moves, deterministic and presentation-only.
  // Negative ties are never treated as cohesion; directions remain visible in the drawing.
  function communityLayout(graph) {
    const nodes=[...graph.nodes].sort((a,b)=>a.id.localeCompare(b.id));
    const adjacency=new Map(nodes.map(n=>[n.id,new Map()]));
    const hasPositive=graph.edges.some(e=>e.relation==='positive');
    for(const edge of graph.edges){
      if(edge.source_id===edge.target_id||edge.relation==='negative'||(hasPositive&&edge.relation!=='positive'))continue;
      const a=adjacency.get(edge.source_id),b=adjacency.get(edge.target_id),w=Number(edge.weight);
      if(!a||!b||!Number.isFinite(w)||w<=0)continue;
      a.set(edge.target_id,(a.get(edge.target_id)||0)+w);b.set(edge.source_id,(b.get(edge.source_id)||0)+w);
    }
    const degree=new Map(nodes.map(n=>[n.id,[...adjacency.get(n.id).values()].reduce((a,b)=>a+b,0)]));
    const total=[...degree.values()].reduce((a,b)=>a+b,0),membership=new Map(nodes.map(n=>[n.id,n.id])),sums=new Map(degree);
    for(let pass=0;pass<40&&total>0;pass++){
      let changed=false;
      for(const node of nodes){
        const id=node.id,k=degree.get(id),old=membership.get(id);if(!k)continue;
        const weights=new Map();for(const [neighbor,w]of adjacency.get(id)){const c=membership.get(neighbor);weights.set(c,(weights.get(c)||0)+w);}
        sums.set(old,sums.get(old)-k);
        let best=old,gain=(weights.get(old)||0)-k*(sums.get(old)||0)/total;
        for(const c of [...weights.keys()].sort()){const candidate=weights.get(c)-k*(sums.get(c)||0)/total;if(candidate>gain+1e-10){gain=candidate;best=c;}}
        membership.set(id,best);sums.set(best,(sums.get(best)||0)+k);if(best!==old)changed=true;
      }
      if(!changed)break;
    }
    const grouped=new Map();for(const n of nodes){const c=membership.get(n.id);if(!grouped.has(c))grouped.set(c,[]);grouped.get(c).push(n);}
    const groups=[...grouped.values()].sort((a,b)=>b.length-a.length||a[0].id.localeCompare(b[0].id));
    const connected=groups.filter(g=>g.some(n=>degree.get(n.id)>0)),isolated=groups.flat().filter(n=>degree.get(n.id)===0);
    const sets=[...connected,...(isolated.length?[isolated]:[])];
    const boxes=[],positions=new Map(),communities=new Map();
    const cols=Math.max(1,Math.ceil(Math.sqrt(sets.length))),cellWidth=Math.max(280,...sets.map(g=>Math.min(4,Math.ceil(Math.sqrt(g.length)))*155+60));
    const cellHeight=Math.max(170,...sets.map(g=>Math.ceil(g.length/Math.min(4,Math.ceil(Math.sqrt(g.length))))*72+95));
    sets.forEach((group,index)=>{
      const isIsolated=group.every(n=>degree.get(n.id)===0),x=45+(index%cols)*(cellWidth+35),y=45+Math.floor(index/cols)*(cellHeight+35);
      const count=Math.min(4,Math.ceil(Math.sqrt(group.length))),color=isIsolated?'#748086':palette[index%palette.length];
      boxes.push({x,y,width:cellWidth,height:cellHeight,color,label:isIsolated?'Sin vínculos para agrupar':'Comunidad '+(index+1)});
      group.forEach((n,i)=>{positions.set(n.id,{x:x+30+(i%count)*155,y:y+68+Math.floor(i/count)*72,angle:0});communities.set(n.id,{index,color,label:boxes[index].label});});
    });
    const size=Math.max(730,90+cols*(cellWidth+35),90+Math.ceil(sets.length/cols)*(cellHeight+35));
    return {positions,boxes,communities,size,middle:size/2,radius:size/2-155,count:connected.length};
  }
  function mount(container, options) {
    const { model, entityId, indicator, onStudentSelect } = options;
    const graph = buildGraph(model, entityId, indicator);
    let layout = layoutGraph(graph), communityMode = false, clustered = null;
    const config = indicator.network || {};
    const relations = config.relations || [];
    const instance = 'clave-net-' + (++instanceCount);
    const controller = new AbortController();
    const signal = controller.signal;
    const listen = (node, name, fn) => node.addEventListener(name, fn, { signal });
    const el = (tag, cls, text) => { const node = document.createElement(tag); if (cls) node.className = cls; if (text != null) node.textContent = text; return node; };
    const svgEl = (tag, attrs) => { const node = document.createElementNS(ns, tag); Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, String(value))); return node; };
    const relationIndex = id => Math.max(0, relations.findIndex(item => item.id === id));
    const relationColor = id => palette[relationIndex(id) % palette.length];
    const relationLabel = id => (relations.find(item => item.id === id) || {}).label || id;
    const root = el('div', 'clave-network');
    const controls = el('div', 'clave-network__controls');
    const relationField = el('label', 'clave-network__field', 'Relación');
    const select = el('select');
    select.append(new Option('Todas las relaciones', ''));
    relations.forEach(item => {const option=new Option(item.label,item.id);if(!model.manifest.synthetic)option.setAttribute('translate','no');select.append(option);});
    relationField.append(select);
    const searchField = el('label', 'clave-network__field', 'Buscar estudiante');
    const search = el('input'); search.type = 'search'; search.placeholder = 'Nombre o código';
    searchField.append(search); controls.append(relationField, searchField);
    const zoomBar = el('div', 'clave-network__zoom');
    function button(text, label) { const b = el('button', 'clave-network__button', text); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; }
    const minus = button('−', 'Alejar la red'), plus = button('+', 'Ampliar la red'), reset = button('Ajustar');
    const alternate = button('Otra visualización', 'Otra visualización: agrupar por comunidades'); alternate.setAttribute('aria-pressed','false'); controls.append(alternate);
    zoomBar.append(minus, plus, reset); controls.append(zoomBar); root.append(controls);
    const legend = el('div', 'clave-network__legend');
    relations.forEach(item => { const part = el('span'); const swatch = el('i'); swatch.style.background = relationColor(item.id); swatch.setAttribute('aria-hidden', 'true'); const caption=el('span','',item.label);if(!model.manifest.synthetic)caption.setAttribute('translate','no');part.append(swatch,caption); legend.append(part); });
    root.append(legend);
    const groupHint=el('p','clave-network__hint');groupHint.hidden=true;root.append(groupHint);
    root.append(el('p', 'clave-network__hint', 'Las flechas van de quien nombra a quien recibe la mención. Un trazo más grueso representa mayor intensidad.'));
    const viewport = el('div', 'clave-network__viewport'); viewport.tabIndex = 0; viewport.setAttribute('aria-label', 'Red de relaciones. Puedes ampliar y desplazar el dibujo.');
    const canvas = svgEl('svg', { viewBox: \`0 0 \${layout.size} \${layout.size}\`, role: 'group', 'aria-label': indicator.label || 'Red de relaciones' });
    const defs = svgEl('defs');
    relations.forEach((item, index) => {
      const marker = svgEl('marker', { id: \`\${instance}-arrow-\${index}\`, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse', markerUnits: 'strokeWidth' });
      marker.append(svgEl('path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: relationColor(item.id) })); defs.append(marker);
    });
    canvas.append(defs); viewport.append(canvas); root.append(viewport);
    const status = el('p', 'clave-network__status'); status.setAttribute('aria-live', 'polite'); root.append(status);
    if (graph.nodes.some(node => node.external)) root.append(el('p', 'clave-network__hint', 'Los nodos de contorno discontinuo pertenecen a otra aula o curso del mismo centro.'));
    const details = el('details', 'clave-network__details'); details.append(el('summary', '', 'Consultar relaciones en una tabla'));
    const tableWrap = el('div', 'clave-network__table-wrap'); tableWrap.tabIndex = 0; tableWrap.setAttribute('role', 'region'); tableWrap.setAttribute('aria-label', 'Tabla de relaciones, desplazable horizontalmente');
    const table = el('table');
    table.append(el('caption', 'clave-network__sr', \`\${indicator.label || 'Relaciones'} · \${entity(model, entityId)?.label || entityId}. El origen es quien nombra.\`));
    const thead = el('thead'), heading = el('tr'); ['Quien nombra', 'Persona nombrada', 'Relación', 'Intensidad'].forEach(label => { const th = el('th', '', label); th.scope = 'col'; heading.append(th); }); thead.append(heading); table.append(thead);
    const tbody = el('tbody'); table.append(tbody); tableWrap.append(table); details.append(tableWrap);
    const paging = el('div', 'clave-network__paging'), previous = button('Anterior'), next = button('Siguiente'), pageText = el('span');
    pageText.setAttribute('role', 'status'); pageText.setAttribute('aria-atomic', 'true');
    paging.append(previous, pageText, next); details.append(paging); root.append(details); container.replaceChildren(root);
    let page = 0, filtered = [], zoom = 1, panX = 0, panY = 0, dragging = null;
    let graphController = null, tableController = null;
    const view = () => {
      const width = layout.size / zoom;
      canvas.setAttribute('viewBox', \`\${(layout.size-width)/2+panX} \${(layout.size-width)/2+panY} \${width} \${width}\`);
      minus.disabled = zoom <= 0.75; plus.disabled = zoom >= 4;
    };
    listen(plus, 'click', () => { zoom = Math.min(4, zoom * 1.3); view(); });
    listen(minus, 'click', () => { zoom = Math.max(0.75, zoom / 1.3); view(); });
    listen(reset, 'click', () => { zoom = 1; panX = 0; panY = 0; view(); });
    listen(viewport, 'keydown', event => {
      if (event.target !== viewport) return;
      const step = layout.size / zoom / 10;
      if (event.key === 'ArrowLeft') panX -= step; else if (event.key === 'ArrowRight') panX += step;
      else if (event.key === 'ArrowUp') panY -= step; else if (event.key === 'ArrowDown') panY += step; else return;
      event.preventDefault(); view();
    });
    listen(canvas, 'pointerdown', event => { if (event.target.closest('[role="button"]')) return; dragging = { x: event.clientX, y: event.clientY, panX, panY }; canvas.setPointerCapture(event.pointerId); });
    listen(canvas, 'pointermove', event => { if (!dragging) return; const factor = layout.size / zoom / canvas.getBoundingClientRect().width; panX = dragging.panX - (event.clientX-dragging.x)*factor; panY = dragging.panY - (event.clientY-dragging.y)*factor; view(); });
    listen(canvas, 'pointerup', () => { dragging = null; }); listen(canvas, 'pointercancel', () => { dragging = null; });
    function openStudent(id) { if (typeof onStudentSelect === 'function') onStudentSelect(id); }
    function studentButton(id) { const e = entity(model, id); const b = button(e.label || e.id);b.setAttribute('translate','no'); b.addEventListener('click', () => openStudent(id), { signal: tableController.signal }); return b; }
    function renderTable() {
      if (tableController) tableController.abort(); tableController = new AbortController();
      tbody.replaceChildren(); const start = page * 40;
      filtered.slice(start, start + 40).forEach(edge => { const row = el('tr'); [edge.source_id, edge.target_id].forEach(id => { const cell = el('td'); cell.append(studentButton(id)); row.append(cell); }); row.append(el('td', '', relationLabel(edge.relation)), el('td', '', edge.weight)); tbody.append(row); });
      if (!filtered.length) { const row = el('tr'), td = el('td', '', 'No hay relaciones para esta selección.'); td.colSpan = 4; row.append(td); tbody.append(row); }
      previous.disabled = page === 0; next.disabled = start + 40 >= filtered.length;
      pageText.textContent = filtered.length ? \`\${start+1}–\${Math.min(start+40, filtered.length)} de \${filtered.length}\` : '0 relaciones';
    }
    listen(previous, 'click', () => { page--; renderTable(); if (previous.disabled) next.focus(); });
    listen(next, 'click', () => { page++; renderTable(); if (next.disabled) previous.focus(); });
    function render() {
      if (graphController) graphController.abort(); graphController = new AbortController();
      page = 0; const query = search.value.trim().toLocaleLowerCase('es');
      const matches = new Set(graph.nodes.filter(node => \`\${node.label} \${node.id}\`.toLocaleLowerCase('es').includes(query)).map(node => node.id));
      filtered = graph.edges.filter(edge => (!select.value || edge.relation === select.value) && (!query || matches.has(edge.source_id) || matches.has(edge.target_id)));
      Array.from(canvas.children).filter(child => child !== defs).forEach(child => child.remove());
      if(communityMode)for(const box of layout.boxes){
        const bg=svgEl('rect',{x:box.x,y:box.y,width:box.width,height:box.height,rx:20,fill:box.color,'fill-opacity':.065,stroke:box.color,'stroke-opacity':.3});canvas.append(bg);
        const label=svgEl('text',{x:box.x+18,y:box.y+27,fill:box.color,'font-size':15,'font-weight':600});label.textContent=box.label;canvas.append(label);
      }
      const edgeLayer = svgEl('g', { 'aria-hidden': 'true', class: 'clave-network__edges' });
      const multi = new Map();
      filtered.forEach(edge => { const key = [edge.source_id, edge.target_id].sort().join('|'); if (!multi.has(key)) multi.set(key, []); multi.get(key).push(edge); });
      filtered.forEach(edge => {
        const a = layout.positions.get(edge.source_id), b = layout.positions.get(edge.target_id);
        if (!a || !b) return;
        const group = multi.get([edge.source_id, edge.target_id].sort().join('|'));
        const slot = group.indexOf(edge);
        const dx = b.x-a.x, dy = b.y-a.y, length = Math.max(1, Math.hypot(dx, dy));
        const sign = edge.source_id < edge.target_id ? 1 : -1;
        const bend = (slot-(group.length-1)/2) * 25 * sign;
        const sx = a.x + dx/length*11, sy = a.y+dy/length*11, tx = b.x-dx/length*13, ty = b.y-dy/length*13;
        const cx = (sx+tx)/2-dy/length*bend, cy = (sy+ty)/2+dx/length*bend;
        const min = Number(config.weight_min || 1), max = Number(config.weight_max || 2);
        const proportion = max > min ? Math.max(0, Math.min(1, (Number(edge.weight)-min)/(max-min))) : 0.5;
        const path = svgEl('path', { d: edge.source_id === edge.target_id ? \`M \${a.x-8} \${a.y-8} C \${a.x-45} \${a.y-65}, \${a.x+45} \${a.y-65}, \${a.x+8} \${a.y-8}\` : \`M \${sx} \${sy} Q \${cx} \${cy} \${tx} \${ty}\`, fill: 'none', stroke: relationColor(edge.relation), 'stroke-width': 1.5+2.5*proportion, opacity: query ? 0.9 : 0.62 });
        if (config.directed !== false) path.setAttribute('marker-end', \`url(#\${instance}-arrow-\${relationIndex(edge.relation)})\`);
        edgeLayer.append(path);
      }); canvas.append(edgeLayer);
      const active = new Set(); filtered.forEach(edge => { active.add(edge.source_id); active.add(edge.target_id); });
      graph.nodes.forEach(node => {
        const p = layout.positions.get(node.id), focal = node.id === graph.focalId;
        const group = svgEl('g', { role: 'button', tabindex: '0', 'aria-label': \`\${node.label || node.id}\${node.external ? ', fuera de este ámbito' : ''}\${communityMode?', '+layout.communities.get(node.id).label:''}. Abrir ficha\`, class: 'clave-network__node' });
        if (query && !matches.has(node.id) && !active.has(node.id)) group.setAttribute('opacity', '0.22');
        group.append(svgEl('circle', { cx: p.x, cy: p.y, r: focal ? 13 : 9, fill: communityMode ? layout.communities.get(node.id).color : focal ? '#153f53' : '#fff', stroke: focal ? '#153f53' : node.external ? '#6d7980' : communityMode ? '#fff' : '#167d8d', 'stroke-width': focal ? 3 : 2, 'stroke-dasharray': node.external ? '4 3' : 'none' }));
        const right = Math.cos(p.angle) >= 0;
        const text = svgEl('text', { x: p.x + (communityMode?16:focal ? 0 : right ? 16 : -16), y: p.y + (communityMode?4:focal ? 31 : 4), 'text-anchor': communityMode?'start':focal ? 'middle' : right ? 'start' : 'end', class: 'clave-network__node-label' });
        text.setAttribute('translate','no');const displayLabel = node.label || node.id;
        text.textContent = displayLabel.length > (communityMode?18:26) ? displayLabel.slice(0, communityMode?17:25) + '…' : displayLabel;
        if (!focal&&!communityMode) text.setAttribute('transform', \`rotate(\${p.angle*180/Math.PI+(right?0:180)} \${p.x} \${p.y})\`);
        const title = svgEl('title'); title.textContent = \`\${node.label || node.id} · \${node.id}\`; group.append(title, text);
        group.addEventListener('click', () => openStudent(node.id), { signal: graphController.signal });
        group.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openStudent(node.id); } }, { signal: graphController.signal }); canvas.append(group);
      });
      status.textContent = graph.edges.length === 0 ? \`\${graph.nodes.length} estudiantes incluidos. El archivo no contiene relaciones para este ámbito.\` : \`\${graph.nodes.length} estudiantes · \${filtered.length} relaciones mostradas\${query ? ' para la búsqueda' : ''}.\`;
      if(communityMode)status.textContent+=\` \${layout.count} comunidades de relaciones.\`;
      renderTable();
    }
    listen(alternate,'click',()=>{
      communityMode=!communityMode;
      if(communityMode&&!clustered){const ids=new Set(graph.nodes.map(n=>n.id));clustered=communityLayout({...graph,edges:model.edges(indicator.id).filter(e=>ids.has(e.source_id)&&ids.has(e.target_id))});}
      layout=communityMode?clustered:layoutGraph(graph);zoom=1;panX=0;panY=0;dragging=null;
      alternate.textContent=communityMode?'Volver a la vista circular':'Otra visualización';alternate.setAttribute('aria-label',communityMode?'Volver a la vista circular':'Otra visualización: agrupar por comunidades');alternate.setAttribute('aria-pressed',String(communityMode));
      groupHint.hidden=!communityMode;groupHint.textContent='Los colores sugieren comunidades exploratorias de esta red. Las flechas indican el tipo de relación.';
      render();view();
    });
    listen(select, 'change', render); listen(search, 'input', render); render(); view();
    return function cleanup() { controller.abort(); if (graphController) graphController.abort(); if (tableController) tableController.abort(); root.remove(); };
  }
  return { buildGraph, layoutGraph, communityLayout, mount };
});
`,`/* Map only documented ARCO network identifiers. Other networks keep their configured view. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.ClaveClassroomData=api;
})(globalThis,function(){
  'use strict';
  const legacy=new Map([
    ['relaciones','relationships'],['red','relationships']
  ]);
  const styles={
    relationships:{positive:'pos',negative:'neg'},
    peer_mentions:{mention:'flag'},
    mediation:{positive:'med',negative:'medNeg'}
  };
  function sources(model,room){
    if(!model.children(room.id).some(child=>child.level==='student'))return [];
    return model.manifest.indicators.flatMap(ind=>{
      if(ind.type!=='network'||!ind.levels.includes(room.level))return [];
      const knownSchoolReport=['buenas_recibidas','malas_recibidas','amistades_emitidas','amistades_recibidas'].some(id=>model.indicators.has(id));
      const role=ind.network.classroom_layer||(knownSchoolReport&&legacy.get(ind.id)),mapping=styles[role];
      if(!mapping)return [];
      const relations=new Map(ind.network.relations.filter(r=>Object.hasOwn(mapping,r.id)).map(r=>[r.id,mapping[r.id]]));
      return relations.size?[{ind,role,relations}]:[];
    });
  }
  function forRoom(model,room,allowed){
    const inputs=sources(model,room);
    if(!inputs.length||!allowed(room.id))return null;
    const center=model.path(room.id)[0],rooms=new Map(), people=new Map(), layers=new Set(), nominations=new Map();
    const available=id=>{const levels=model.indicators.get(id)?.levels;return levels?.includes(room.level)&&levels.includes('student');};
    const selfFlagId=['acoso_declarado','autoseleccion'].find(available);
    const participationId=['participacion','participation'].find(id=>available(id)&&model.indicators.get(id).type==='categorical');
    const flagCountId=['menciones_acoso','menciones_recibidas'].find(id=>available(id)&&model.indicators.get(id).type==='scale');
    const school={rooms,people,layers,edges:[],aggregateFlags:false,hasSelfFlag:Boolean(selfFlagId),hasSelfMediation:false,mediationResponses:0,note:''};
    for(const entity of model.students(center.id)){
      if(!allowed(entity.id)||!allowed(entity.parent_id))continue;
      let group=rooms.get(entity.parent_id);
      if(!group){
        const path=model.path(entity.parent_id),cl=path.at(-1),course=path.length>2?path.at(-2).label:'';
        group={id:cl.id,name:[course,cl.label].filter(Boolean).join(' · '),members:[]};
        rooms.set(cl.id,group);
      }
      const label=entity.label||entity.id;
      const participation=participationId&&model.value(entity.id,participationId);
      const flag=selfFlagId&&model.value(entity.id,selfFlagId);
      const participated=participation?.status==='observed'?
        ({completa:true,parcial:true,sin_respuesta:false}[participation.value]??null):null;
      const person={id:entity.id,room:group.id,label,alias:label,pos:0,neg:0,flag:0,med:0,medNeg:0,participated,
        selfFlag:flag?.status==='observed'?({si:true,no:false}[flag.value]??null):null,selfMediation:null};
      people.set(person.id,person);group.members.push(person);
    }
    const compare=(a,b)=>a.localeCompare(b,'es',{numeric:true});
    for(const group of rooms.values()){
      group.members.sort((a,b)=>compare(a.label,b.label)||compare(a.id,b.id));
      group.members.forEach((p,i)=>{
        if(Array.from(p.label).length>5)p.alias=String(i+1).padStart(2,'0');
      });
      // If a natural code and a numbered label coincide, number the whole classroom.
      if(new Set(group.members.map(p=>p.alias)).size!==group.members.length)
        group.members.forEach((p,i)=>{p.alias=String(i+1).padStart(2,'0');});
    }
    for(const {ind,role,relations} of inputs){
      for(const kind of relations.values())layers.add(kind);
      const own=ind.network.self_nominations;
      if(own&&role==='peer_mentions')school.hasSelfFlag=true;
      if(own&&role==='mediation')school.hasSelfMediation=true;
      if(role==='mediation'){
        const participation=model.networkParticipation(center.id,ind.id);
        // Historical reports may contain edge lists without a coverage table.
        school.mediationResponses=Math.max(school.mediationResponses,participation?.answered??model.edges(ind.id).length);
      }
      for(const answer of own||[]){
        const p=people.get(answer.id);if(!p)continue;
        if(role==='peer_mentions')p.selfFlag=answer.relation!==null;
        if(role==='mediation')p.selfMediation=answer.relation===null?'none':relations.get(answer.relation)||null;
      }
      for(const r of model.edges(ind.id)){
        const kind=relations.get(r.relation);
        if(!kind||!people.has(r.source_id)||!people.has(r.target_id))continue;
        const key=JSON.stringify([r.source_id,r.target_id,kind]),prev=nominations.get(key),weight=Number(r.weight);
        if(!prev||weight>prev.weight)nominations.set(key,{from:r.source_id,to:r.target_id,kind,weight});
      }
    }
    for(const e of nominations.values()){
      e.mutual=nominations.has(JSON.stringify([e.to,e.from,e.kind]));
      people.get(e.to)[e.kind]++;school.edges.push(e);
    }
    if(!layers.has('flag')&&flagCountId&&allowed(center.id)){
      for(const p of people.values()){
        const row=model.value(p.id,flagCountId);
        if(!row||row.raw_value===''||!Number.isSafeInteger(Number(row.raw_value))||Number(row.raw_value)<0)continue;
        p.reportedFlags=Number(row.raw_value);p.flag=p.reportedFlags;school.aggregateFlags=true;
      }
    }
    if(!layers.has('flag')&&(selfFlagId||flagCountId))
      school.note='Este informe no incluye el detalle de quién nombró a quién en la pregunta de acoso.';
    return school;
  }
  return {sources,forRoom};
});
`,`/* Classroom projection and stable geometry. All inputs are already scoped to a report. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.ClaveClassroomLayout=api;
})(globalThis,function(){
  'use strict';
  const collator=new Intl.Collator('es',{numeric:true,sensitivity:'base'});
  const compare=(a,b)=>collator.compare(String(a),String(b));
  function view(s,roomId){
    const room=s.rooms.get(roomId),others=new Map(),internal=[];
    const localCounts=new Map(room.members.map(p=>[p.id,{pos:0,neg:0,flag:0,med:0,medNeg:0}]));
    const incoming=s.edges.filter(e=>localCounts.has(e.to));
    for(const edge of incoming){
      if(localCounts.has(edge.from)){
        internal.push(edge);
        localCounts.get(edge.to)[edge.kind]++;
      }else{
        const origin=s.people.get(edge.from).room;
        if(!others.has(origin))others.set(origin,{room:s.rooms.get(origin),edges:[]});
        others.get(origin).edges.push(edge);
      }
    }
    return {room,incoming,internal,localCounts,external:[...others.values()].sort((a,b)=>compare(a.room.name,b.room.name))};
  }
  const coreRadius=16;
  function ringWidth(count){
    return count>0 ? 2.6+3.2*(Math.log2(1+count)-1) : 0;
  }
  function mediatorWidth(count){
    return count>0?2.6+1.9*Math.log2(count):0;
  }
  function footprint(flag){
    return coreRadius+(flag>0?2+ringWidth(flag):1);
  }
  function mediationFootprint(good=0,poor=0){
    const inner=coreRadius+(good>0?2+mediatorWidth(good):1);
    return poor>0?inner+2+mediatorWidth(poor):inner;
  }
  function maxFootprint(person){
    return Math.max(footprint(person.flag),mediationFootprint(person.med,person.medNeg));
  }
  function fraction(seed){
    let h=2166136261;
    for(const ch of seed)h=Math.imul(h^ch.charCodeAt(0),16777619);
    h=Math.imul(h^(h>>>16),0x85ebca6b);
    h=Math.imul(h^(h>>>13),0xc2b2ae35);
    return ((h^(h>>>16))>>>0)/4294967296;
  }
  function midranks(people,kind){
    const sorted=people.map(p=>p[kind]).sort((a,b)=>a-b);
    const ranks=new Map();
    for(let first=0;first<sorted.length;){
      let after=first+1;
      while(after<sorted.length&&sorted[after]===sorted[first])after++;
      ranks.set(sorted[first],sorted.length===1?0.5:(first+after-1)/(2*(sorted.length-1)));
      first=after;
    }
    return ranks;
  }
  function layout(view,reverse=false){
    const people=view.room.members, left=153, top=14, width=710;
    const maxRadius=Math.max(...people.map(maxFootprint));
    const pad=maxRadius+16, pitch=2*maxRadius+19, usableW=width-2*pad;
    const columns=Math.max(2,Math.floor(usableW/pitch+0.5));
    const height=Math.max(318,2*pad+(Math.ceil(people.length/columns)-1)*pitch,
                          Math.ceil(view.external.length/2)*62+20);
    const usableH=height-2*pad,rows=Math.max(Math.ceil(people.length/columns),Math.floor(usableH/pitch+1e-8)+1);
    const dx=usableW/(columns-0.5),dy=rows===1?0:usableH/(rows-1);
    const slots=[];
    for(let row=0;row<rows;row++){
      for(let col=0;col<columns;col++){
        const k=row+'/'+col;
        slots.push({x:left+pad+(col+0.5*(row%2))*dx+(fraction('x'+k)-0.5)*5,
                    y:top+pad+(rows===1?usableH/2:row*dy)+(fraction('y'+k)-0.5)*5});
      }
    }
    const xRank=midranks(people,'neg'),yRank=midranks(people,'pos');
    const points=people.map(p=>{
      const rx=1-xRank.get(p.neg),ry=1-yRank.get(p.pos);
      // Stable offsets break ties; toggles never enter this calculation.
      const ax=left+pad+8+rx*(usableW-16)+(fraction('x:'+p.id)-0.5)*14;
      const ay=top+pad+8+ry*(usableH-16)+(fraction('y:'+p.id)-0.5)*14;
      return {id:p.id,ax,ay,r:maxFootprint(p),priority:Math.hypot(rx-0.5,ry-0.5)};
    }).sort((a,b)=>b.priority-a.priority||compare(a.id,b.id));
    // Start on separated, staggered seats, then approach the observed ranks
    // only when the entire visible ring still has clearance from its neighbours.
    for(const p of points){
      let best=0,score=Infinity;
      slots.forEach((s,i)=>{const dist=(s.x-p.ax)**2+(s.y-p.ay)**2;if(dist<score){best=i;score=dist;}});
      Object.assign(p,slots.splice(best,1)[0]);
    }
    const gap=11;
    for(let pass=0;pass<12;pass++){
      let moved=false;
      for(const p of points){
        if(Math.hypot(p.ax-p.x,p.ay-p.y)<0.35)continue;
        for(const step of [0.65,0.32,0.15,0.07]){
          const x=p.x+(p.ax-p.x)*step, y=p.y+(p.ay-p.y)*step;
          if(points.some(q=>q!==p&&Math.hypot(x-q.x,y-q.y)<p.r+q.r+gap))continue;
          p.x=x;p.y=y;moved=true;break;
        }
      }
      if(!moved)break;
    }
    const W=2*left+width,H=2*top+height,positions=new Map(),ports=new Map();
    for(const p of points)positions.set(p.id,{x:reverse?W-p.x:p.x,y:p.y});
    for(const side of [0,1]){
      const group=view.external.filter((_,i)=>i%2===side);
      group.forEach((d,i)=>ports.set(d.room.id,{x:side?W-63:63,y:top+height*(i+1)/(group.length+1),side}));
    }
    return {W,H,positions,ports,field:{x:left,y:top,width,height}};
  }
  return {compare,view,layout,coreRadius,ringWidth,mediatorWidth,footprint,mediationFootprint,maxFootprint};
});
`,`/* Native classroom figure. CLAVE supplies only the selected wave and allowed cohort. */
(function(){
'use strict';
function mount(host,{school,roomId,onRoom,onStudent,state,saveState}){
  const RedAula=window.ClaveClassroomLayout;
  host.classList.add('classroom-network');
  host.append(document.getElementById('classroom-network-template').content.cloneNode(true));
  const $=id=>host.querySelector('#cn-'+id), svgNS='http://www.w3.org/2000/svg';
  const relationKinds=['pos','neg','flag'], medKinds=['med','medNeg'], kinds=[...relationKinds,...medKinds];
  const names={pos:'Relación positiva',neg:'Relación negativa',flag:'Posible acoso señalado',med:'Buena mediación',medNeg:'Mala mediación'};
  const ink={pos:'#288174',neg:'#9a631f',flag:'#b43a4b',med:'#27774e',medNeg:'#ac8300'};
  const initialLayer=['flag','pos','neg'].find(k=>school.layers.has(k));
  const active=new Set((state?.active??[initialLayer]).filter(k=>school.layers.has(k)));
  const medActive=new Set((state?.mediators??medKinds).filter(k=>school.layers.has(k)));
  let mode=state?.mode||(initialLayer?'relations':'mediation');
  const inMediation=()=>mode==='mediation';
  const hiddenByMode={relations:new Set(state?.hidden?.relations),mediation:new Set(state?.hidden?.mediation)};
  const outsideByMode={relations:true,mediation:true,...state?.outside};
  let mutedOrigins;
  let chosen=state?.chosen??null,flipped=state?.flipped??false,fit=state?.fit??false,previousWidth=0;
  const graph=RedAula.view(school,roomId);
  let geo=RedAula.layout(graph,flipped);
  const map=$('map'),scroll=$('scroll'),tokens=new Map();
  function svg(t,attrs={},value){const el=document.createElementNS(svgNS,t);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(value!==undefined)el.textContent=value;return el;}
  function h(t,cls,txt){const el=document.createElement(t);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;}
  function st(kind,id){return kind+':'+id;}
  function quantity(n,one,many){return n+' '+(n===1?one:many);}
  function notify(txt){$('announcement').textContent=txt;}
  function restoreRoomFilters(){
    mutedOrigins=hiddenByMode[mode];
    $('hiddenSources').open=false;
  }
  function setMode(next){
    if(mode===next)return;
    outsideByMode[mode]=$('outside').checked;
    mode=next;
    $('outside').checked=outsideByMode[mode];
    restoreRoomFilters();
    render();
    notify((inMediation()?'Mediación':'Relaciones y acoso')+' · '+graph.room.name);
  }
  function populatePicker(rooms){
    const sel=$('pick');sel.replaceChildren(new Option('Seleccionar…',''));
    function addGroup(title,list){const group=document.createElement('optgroup');group.label=title;for(const [token,label] of list){
      const option=new Option(label,token);if(token.startsWith('s:'))option.setAttribute('translate','no');group.append(option);
    }if(list.length)sel.append(group);}
    addGroup('Estudiantes',graph.room.members.map(p=>[st('s',p.id),p.alias===p.label?p.label:p.alias+' · '+p.label]));
    addGroup('Otras aulas',rooms.map(x=>[st('r',x.room.id),x.room.name]));
  }
  function onChoice(key,announce=true){
    chosen=key||null;render();
    if(announce)notify(chosen?$('detailTitle').textContent:'Selección quitada');
  }
  function svgAction(group,token){
    group.setAttribute('role','button');group.setAttribute('tabindex','0');group.setAttribute('aria-pressed',String(chosen===token));group.setAttribute('data-token',token);
    tokens.set(token,group);group.addEventListener('click',()=>onChoice(chosen===token?null:token));
    group.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const next=chosen===token?null:token;onChoice(next);tokens.get(token)?.focus({preventScroll:true});}});
  }
  const endpointToken=id=>{const r=school.people.get(id).room;return r===graph.room.id?st('s',id):st('r',r);};
  const matches=e=>!chosen||endpointToken(e.from)===chosen||endpointToken(e.to)===chosen;
  const crossEnabled=()=>$('outside').checked;
  function sourceScope(){
    if(!crossEnabled())return {sources:[],edges:graph.internal,counts:graph.localCounts};
    if(!mutedOrigins.size)return {sources:graph.external,edges:graph.incoming,counts:school.people};

    const sources=graph.external.filter(({room})=>!mutedOrigins.has(room.id));
    const edges=graph.internal.slice();
    const counts=new Map(Array.from(graph.localCounts,([id,within])=>[id,{...within}]));
    for(const source of sources){
      for(const edge of source.edges){
        edges.push(edge);
        counts.get(edge.to)[edge.kind]++;
      }
    }
    return {sources,edges,counts};
  }
  function hideSelectedRoom(focusId){
    if(!chosen?.startsWith('r:'))return;
    const id=chosen.slice(2);
    mutedOrigins.add(id);
    chosen=null;
    render();
    notify(school.rooms.get(id).name+' oculta en la red de '+graph.room.name+'.');
    $(focusId).focus({preventScroll:true});
  }
  function restoreRoom(id){
    mutedOrigins.delete(id);
    render();
    notify('Se vuelve a incluir '+school.rooms.get(id).name+' en la red de '+graph.room.name+'.');
    $(mutedOrigins.size?'hiddenSummary':'outside').focus({preventScroll:true});
  }
  function updateRoomControls(){
    const hide=$('hideOnMap');
    hide.hidden=!chosen?.startsWith('r:');
    if(!hide.hidden)hide.textContent='Ocultar '+school.rooms.get(chosen.slice(2)).name;
    const panel=$('hiddenSources'),list=$('restoreList');
    list.replaceChildren();
    panel.hidden=!crossEnabled()||mutedOrigins.size===0;
    if(panel.hidden){panel.open=false;return;}
    $('hiddenSummary').textContent='Aulas ocultas ('+mutedOrigins.size+')';
    for(const {room} of graph.external){
      if(!mutedOrigins.has(room.id))continue;
      const button=h('button','link','Mostrar '+room.name);
      button.type='button';
      button.addEventListener('click',()=>restoreRoom(room.id));
      list.append(button);
    }
  }
  function visibleMention(edge){
    if(inMediation())return medActive.has(edge.kind);
    return active.has(edge.kind)&&(!$('mutual').checked||edge.mutual);
  }
  function visibleRooms(sources){
    return sources.map(({room,edges})=>({room,count:edges.filter(visibleMention).length}))
      .filter(entry=>entry.count>0);
  }
  function defs(){
    const defs=svg('defs');
    for(const kind of (inMediation()?medKinds:relationKinds)){const marker=svg('marker',{id:'cn-head-'+kind,markerUnits:'userSpaceOnUse',markerWidth:13,markerHeight:13,refX:6.4,refY:3.5,orient:'auto',viewBox:'0 0 7 7'});marker.append(svg('path',{d:'M0.7 0.7 L6.4 3.5 L0.7 6.3 Z',fill:ink[kind]}));defs.append(marker);}
    return defs;
  }
  function label(layer,x,y,text,attrs={}){layer.append(svg('text',Object.assign({x,y,fill:'#536972','font-size':11,'font-weight':650},attrs),text));}
  function bundleEdges(visible){
    const groups=new Map(),parallels=new Map(),varyWidth=$('intensity').checked;
    for(const e of visible){
      const strength=varyWidth&&(e.kind==='pos'||e.kind==='neg')?e.weight:0;
      const a=endpointToken(e.from),b=endpointToken(e.to),id=JSON.stringify([a,b,e.kind,strength]);
      if(!groups.has(id))groups.set(id,{from:a,to:b,kind:e.kind,strength,count:0});
      groups.get(id).count++;
    }
    for(const bundle of groups.values()){
      const id=JSON.stringify([bundle.from,bundle.to].sort());
      if(!parallels.has(id))parallels.set(id,[]);parallels.get(id).push(bundle);
    }
    for(const peers of parallels.values()){
      peers.sort((a,b)=>RedAula.compare(a.from,b.from)||kinds.indexOf(a.kind)-kinds.indexOf(b.kind)||a.strength-b.strength);
      peers.forEach((b,i)=>{b.offset=(i-(peers.length-1)/2)*22+(peers.length===1?5:0);});
    }
    return [...groups.values()];
  }
  function nodeRadius(counts){
    if(!inMediation())return RedAula.footprint(counts.flag);
    return RedAula.mediationFootprint(medActive.has('med')?counts.med:0,medActive.has('medNeg')?counts.medNeg:0);
  }
  function point(token,kind,leaving,counts){
    const id=token.slice(2);
    if(token[0]==='s'){
      const received=counts.get(id);
      return {...geo.positions.get(id),r:nodeRadius(received)};
    }
    const p=geo.ports.get(id);
    const channel=inMediation()?(kind==='med'?-4:4):(relationKinds.indexOf(kind)-1)*8;
    return {x:p.x+(p.side?-52:52),y:p.y+channel+(leaving?-2:2),r:3};
  }
  let routeGeometry;
  function routesForLayout(){
    if(routeGeometry?.layout===geo)return routeGeometry;
    // The layout leaves 11 units between the largest student rings. Disks with
    // this margin stay disjoint and leave room for the arrowhead and stroke.
    const disks=graph.room.members.map(p=>({
      ...geo.positions.get(p.id),token:st('s',p.id),r:RedAula.maxFootprint(p)+5.35
    }));
    routeGeometry={layout:geo,disks,paths:new Map()};
    return routeGeometry;
  }
  const xy=p=>p.x+' '+p.y;
  const between=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
  function onRay(p,angle,radius){
    return {x:p.x+Math.cos(angle)*radius,y:p.y+Math.sin(angle)*radius};
  }
  function quadraticPoints(start,control,end){
    // Equal parameter steps bound the curve-to-chord error to 0.25 units.
    const bend=Math.hypot(start.x-2*control.x+end.x,start.y-2*control.y+end.y);
    const steps=Math.max(1,Math.ceil(Math.sqrt(bend)));
    const pts=[start];
    for(let i=1;i<steps;i++){
      const t=i/steps;
      pts.push(between(between(start,control,t),between(control,end,t),t));
    }
    pts.push(end);
    return pts;
  }
  function insideInterval(a,b,disk){
    const dx=b.x-a.x,dy=b.y-a.y,len2=dx*dx+dy*dy;
    if(!len2)return null;
    const px=disk.x-a.x,py=disk.y-a.y;
    const centre=(px*dx+py*dy)/len2,perp=px*dy-py*dx;
    const span2=(disk.r*disk.r-perp*perp/len2)/len2;
    if(span2<=0)return null;
    const span=Math.sqrt(span2),lo=Math.max(0,centre-span),hi=Math.min(1,centre+span);
    return hi-lo>1e-8?[lo,hi]:null;
  }
  function crossings(points,disks){
    const hits=[];
    for(const disk of disks){
      let previous;
      for(let i=0;i<points.length-1;i++){
        const cut=insideInterval(points[i],points[i+1],disk);
        if(!cut)continue;
        const first=i+cut[0],last=i+cut[1];
        if(previous&&first<=previous.last+1e-7)previous.last=last;
        else{previous={disk,first,last};hits.push(previous);}
      }
    }
    return hits.sort((a,b)=>a.first-b.first);
  }
  function pathAroundDisks(points,disks){
    const path=['M '+xy(points[0])];
    function at(step){
      const i=Math.min(points.length-2,Math.floor(step));
      return between(points[i],points[i+1],step-i);
    }
    function clearSection(start,end){
      if(end<=start+1e-8)return;
      for(let i=Math.floor(start)+1;i<end-1e-8;i++)path.push('L '+xy(points[i]));
      path.push('L '+xy(at(end)));
    }
    let cursor=0;
    for(const {disk,first,last} of crossings(points,disks)){
      clearSection(cursor,first);
      const entry=at(first),exit=at(last);
      const turn=(entry.x-disk.x)*(exit.y-disk.y)-(entry.y-disk.y)*(exit.x-disk.x);
      path.push('A '+disk.r+' '+disk.r+' 0 0 '+(turn>=0?1:0)+' '+xy(exit));
      cursor=last;
    }
    clearSection(cursor,points.length-1);
    return path.join(' ');
  }
  function clearArrival(target,angle,disks){
    const end=onRay(target,angle,target.r+1.7),tail=onRay(target,angle,target.r+13.7);
    if(disks.some(disk=>insideInterval(tail,end,disk)))return null;
    return {end,tail};
  }
  function routeBetween(a,z,offset,disks){
    const dx=z.x-a.x,dy=z.y-a.y,length=Math.hypot(dx,dy)||1;
    const minX=Math.min(a.x,z.x,geo.field.x),maxX=Math.max(a.x,z.x,geo.field.x+geo.field.width);
    const side=Math.sign(offset)||1;
    let first,best;
    for(const extra of [0,28,-28,56,-56]){
      const bend=offset+side*extra;
      const c={x:Math.max(minX,Math.min(maxX,(a.x+z.x)/2-dy*bend/length)),
               y:Math.max(7,Math.min(geo.H-7,(a.y+z.y)/2+dx*bend/length))};
      const start=onRay(a,Math.atan2(c.y-a.y,c.x-a.x),a.r+1);
      const angle=Math.atan2(c.y-z.y,c.x-z.x);
      if(!first)first={start,c,angle};
      const arrival=clearArrival(z,angle,disks);
      if(!arrival)continue;
      const points=quadraticPoints(start,c,arrival.end);
      const hits=crossings(points,disks).length;
      if(!hits)return 'M '+xy(start)+' Q '+xy(c)+' '+xy(arrival.end);
      if(!best||hits<best.hits)best={start,c,...arrival,hits};
    }
    if(!best){
      // Approach a crowded destination from a free angle with space for its tip.
      for(let step=0;step<72&&!best;step++){
        const delta=Math.ceil(step/2)*(step%2?1:-1)*Math.PI/36;
        const arrival=clearArrival(z,first.angle+delta,disks);
        if(arrival)best={...first,...arrival};
      }
    }
    if(!best){
      // A custom layout with a completely enclosed destination can still show
      // the edge; the current fixed layout reserves a gap between all students.
      const end=onRay(z,first.angle,z.r+1.7);
      return pathAroundDisks(quadraticPoints(first.start,first.c,end),disks);
    }
    const points=quadraticPoints(best.start,best.c,best.tail);
    return pathAroundDisks(points,disks)+' L '+xy(best.end);
  }
  function edgePath(b,counts){
    const a=point(b.from,b.kind,true,counts),z=point(b.to,b.kind,false,counts);
    const routing=routesForLayout(),key=JSON.stringify([b.from,b.to,b.kind,b.offset,a.r,z.r]);
    let path=routing.paths.get(key);
    if(path===undefined){
      const disks=routing.disks.filter(d=>d.token!==b.from&&d.token!==b.to);
      path=routeBetween(a,z,b.offset*(b.from<b.to?1:-1),disks);
      routing.paths.set(key,path);
    }
    return path;
  }
  function drawEdges(layer,all,counts){
    const busy=all.length>90;
    for(const kind of kinds) for(const b of all){
      if(b.kind!==kind)continue;
      const related=!chosen||chosen===b.from||chosen===b.to;
      const opacity=!related?0.065:chosen?0.98:busy?({pos:0.22,neg:0.44,flag:0.73,med:0.35,medNeg:0.60})[kind]:({pos:0.47,neg:0.68,flag:0.88,med:0.60,medNeg:0.86})[kind];
      const width=kind==='flag'?2.2+Math.min(1.6,Math.log2(b.count)*0.33):b.strength===2?4.1:1.6;
      const sw=width+(chosen&&related?0.6:0);
      const path=svg('path',{d:edgePath(b,counts),fill:'none',stroke:ink[kind],'stroke-width':sw,opacity,'marker-end':'url(#cn-head-'+kind+')','stroke-linecap':'round','stroke-linejoin':'round','data-kind':kind,'data-strength':b.strength,'data-from':b.from,'data-to':b.to,'data-count':b.count});
      const dash=kind==='flag'?'1.3 4.1':kind==='neg'?(b.strength===2?'9 7':'6 4'):kind==='medNeg'?'7 5':'';
      if(dash)path.setAttribute('stroke-dasharray',dash);
      layer.append(path);
    }
  }
  function hasPeerCount(person){
    return school.layers.has('flag')||(school.aggregateFlags&&Number.isInteger(person.reportedFlags)&&crossEnabled()&&!mutedOrigins.size);
  }
  function selfSummary(p){
    if(p.selfFlag===null)return 'Pregunta de acoso sin respuesta';
    return p.selfFlag?'Se incluyó en la lista de acoso':'No se incluyó en la lista de acoso';
  }
  function mediationAvailability(){
    return 'No constan respuestas de mediación en el ámbito consultado.';
  }
  function selfMediationText(p){
    if(p.selfMediation===null)return 'Sin respuesta propia de mediación confirmada';
    if(p.selfMediation==='none')return 'No se incluyó en la pregunta de mediación';
    if(!medActive.has(p.selfMediation))return '';
    return p.selfMediation==='med'?'Se valoró con buena mediación':'Se valoró con mala mediación';
  }
  function mediationCountText(count,kind){
    return quantity(count,'persona le nombra','personas le nombran')+(kind==='med'?' por buena mediación':' por mala mediación');
  }
  function participationText(person){
    if(person.participated===null)return 'Participación no disponible en este informe';
    return person.participated?'Ha participado en la encuesta':'Sin respuestas a la encuesta';
  }
  function appendRing(group,css,radius,width,color,absent){
    const ring=svg('circle',{class:css,r:radius,fill:'none',stroke:color,'stroke-width':width});
    if(absent)ring.setAttribute('stroke-dasharray','5 4');
    group.append(ring);
  }
  function drawNodes(layer,visible,countsByStudent){
    const neighbors=new Set(),mediation=inMediation();
    if(chosen)for(const e of visible.filter(matches)){neighbors.add(endpointToken(e.from));neighbors.add(endpointToken(e.to));}
    for(const p of graph.room.members){
      const counts=countsByStudent.get(p.id),coords=geo.positions.get(p.id),token=st('s',p.id),focus=token===chosen;
      const peers=mediation?0:counts.flag,selfFlag=!mediation&&p.selfFlag===true;
      const good=mediation&&medActive.has('med')?counts.med:0,poor=mediation&&medActive.has('medNeg')?counts.medNeg:0;
      const own=mediation&&medActive.has(p.selfMediation)?p.selfMediation:null;
      const labels=[p.alias===p.label?p.label:p.alias+' · '+p.label];
      if(mediation){
        if(!school.mediationResponses)labels.push(mediationAvailability());
        else{
          const self=school.hasSelfMediation?selfMediationText(p):'';
          if(self)labels.push(self);
          for(const k of medKinds)if(medActive.has(k))labels.push(mediationCountText(counts[k],k));
        }
      }else{
        if(school.layers.has('pos'))labels.push(quantity(counts.pos,'positiva recibida','positivas recibidas'));
        if(school.layers.has('neg'))labels.push(quantity(counts.neg,'negativa recibida','negativas recibidas'));
        if(school.hasSelfFlag)labels.push(selfSummary(p));
        if(hasPeerCount(p))labels.push(quantity(peers,'mención de posible acoso de otra persona','menciones de posible acoso de otras personas'));
      }
      labels.push(participationText(p));
      const g=svg('g',{transform:'translate('+coords.x+' '+coords.y+')',class:'shape student'+(focus?' selected':''),'aria-label':labels.join(' · ')});
      g.append(svg('title',{},labels.join('\\n')),svg('circle',{r:nodeRadius(counts)+3,class:'focus'}));
      const dim=chosen&&!focus&&!neighbors.has(token);
      const fill=selfFlag?'#ab3441':own==='med'?ink.med:own==='medNeg'?'#f2ca47':'#fff';
      const stroke=selfFlag?'#a53043':own==='med'?'#205d40':own==='medNeg'?'#856706':peers&&p.participated!==false?'none':dim?'#98afb3':'#52747c';
      const core=svg('circle',{class:'student-core',r:RedAula.coreRadius,fill,stroke,'stroke-width':p.participated?1.7:2.1});
      if(p.participated===false)core.setAttribute('stroke-dasharray','4 3.5');
      g.append(core);
      if(peers){
        const width=RedAula.ringWidth(peers);
        appendRing(g,'peer-ring',RedAula.coreRadius+2+width/2,width,'#ad3447',p.participated===false);
      }
      if(good){
        const width=RedAula.mediatorWidth(good);
        appendRing(g,'med-positive-ring',RedAula.coreRadius+2+width/2,width,ink.med,p.participated===false);
      }
      if(poor){
        const width=RedAula.mediatorWidth(poor);
        appendRing(g,'med-negative-ring',RedAula.mediationFootprint(good,poor)-width/2,width,ink.medNeg,p.participated===false);
      }
      const textInk=selfFlag||own==='med'?'#fff':own==='medNeg'?'#453600':peers?'#812f40':dim?'#596d74':'#1c4350';
      g.append(svg('text',{'text-anchor':'middle',y:3.8,'font-size':p.alias.length>3?8.5:10.5,'font-weight':800,fill:textInk ,translate:'no'},p.alias));
      svgAction(g,token);layer.append(g);
    }
  }

  function drawRooms(layer,rooms){
    for(const d of rooms){
      const p=geo.ports.get(d.room.id),token=st('r',d.room.id),selected=token===chosen,inside=p.side?-52:52;
      const g=svg('g',{transform:'translate('+p.x+' '+p.y+')',class:'shape external'+(selected?' selected':''),'aria-label':'Desde '+d.room.name+' hacia '+graph.room.name+', '+quantity(d.count,'mención visible','menciones visibles')});
      g.append(svg('title',{},d.room.name+'\\nVer las menciones u ocultar esta aula'));
      g.append(svg('rect',{x:-54,y:-23,width:108,height:46,rx:10,class:'focus'}));
      g.append(svg('rect',{x:-51,y:-20,width:102,height:40,rx:8,fill:'#edf3f4',stroke:'#b0c6ca','stroke-width':1.4}));
      g.append(svg('circle',{cx:inside,cy:0,r:2.5,fill:'#71969a'}));
      const title=d.room.name;
      label(g,0,-1,title,{'text-anchor':'middle',fill:'#254b56','font-size':Math.min(12,Math.max(7,145/title.length)),'font-weight':780});
      label(g,0,13,quantity(d.count,'mención','menciones'),{'text-anchor':'middle','font-size':10.3});
      svgAction(g,token);layer.append(g);
    }
  }
  function descriptor(id){const p=school.people.get(id);return p.label+' · '+school.rooms.get(p.room).name;}
  function detail(visible,scope){
    const content=$('detailContent'),chooser=$('pick');content.replaceChildren();
    $('clearSelection').hidden=!chosen;chooser.value=chosen||'';
    $('detailTitle').removeAttribute('translate');
    if(!chosen){$('detailTitle').textContent='Explorar conexiones';$('detailHint').textContent='Selecciona un estudiante del aula o un aula lateral.';return;}
    const local=chosen[0]==='s',id=chosen.slice(2);
    if(local){
      const p=school.people.get(id);$('detailTitle').textContent=p.label;$('detailTitle').setAttribute('translate','no');
      const counts=scope.counts.get(p.id);
      const where=school.aggregateFlags&&crossEnabled()&&!mutedOrigins.size?'en el centro':!scope.sources.length?'en esta aula':'desde las aulas incluidas';
      const hint=$('detailHint'),totals=h('div','totals');
      hint.replaceChildren(h('span',null,graph.room.name));
      const self=inMediation()?(school.mediationResponses&&school.hasSelfMediation?selfMediationText(p):''):(school.hasSelfFlag?selfSummary(p):'');
      if(self)hint.append(h('span',null,self));
      if(inMediation()&&!school.mediationResponses){
        totals.append(h('span',null,mediationAvailability()));
      }else{
        totals.append(h('span',null,(!inMediation()&&$('mutual').checked?'Todas las menciones recibidas ':'Menciones recibidas ')+where));
        const measures=inMediation()?[['med','por buena mediación'],['medNeg','por mala mediación']]:
                         [['flag','de posible acoso por otras personas'],['neg','negativas'],['pos','positivas']];
        for(const [k,title] of measures){
          if((k==='flag'?!hasPeerCount(p):!school.layers.has(k))||(inMediation()?!medActive.has(k):k!=='flag'&&!active.has(k)))continue;
          const item=h('span');item.dataset.measure=k;
          item.append(h('b',null,String(counts[k])),document.createTextNode(' '+title));totals.append(item);
        }
      }
      content.append(totals);
    }else{
      const r=school.rooms.get(id);$('detailTitle').textContent='Conexiones con '+r.name;
      $('detailHint').textContent='Menciones desde '+r.name+' hacia '+graph.room.name+'.';
      const actions=h('div','room-actions');
      const hide=h('button','link','Ocultar esta aula');
      hide.type='button';hide.addEventListener('click',()=>hideSelectedRoom('pick'));
      const open=h('button','link open-room','Abrir esta aula');
      open.type='button';open.addEventListener('click',()=>onRoom(id));
      actions.append(hide,open);content.append(actions);
    }
    if(!inMediation()||school.mediationResponses)appendMentions(content,visible.filter(matches));
    if(local){
      const open=h('button','link open-person','Abrir ficha individual');
      open.type='button';open.addEventListener('click',()=>onStudent(id));content.append(open);
      content.append(h('p','participation',participationText(school.people.get(id))));
    }
  }
  function appendMentions(content,matching){
    if(!matching.length){
      content.append(h('p','empty',inMediation()?'No hay nominaciones de mediación para esta selección con estos filtros.':'La selección no tiene flechas con estos filtros.'));return;
    }
    matching.sort((a,b)=>RedAula.compare(descriptor(a.from),descriptor(b.from))||RedAula.compare(descriptor(a.to),descriptor(b.to))||kinds.indexOf(a.kind)-kinds.indexOf(b.kind));
    const list=h('ul','mentions');list.tabIndex=0;list.setAttribute('aria-label','Quién nombra a quién');
    for(const e of matching){
      const from=h('div',null,'Quién nombra '),to=h('div',null,'A quién ');
      const sender=h('strong','mention-from',descriptor(e.from)),receiver=h('strong','mention-to',descriptor(e.to));
      sender.setAttribute('translate','no');receiver.setAttribute('translate','no');from.append(sender);to.append(receiver);
      let label=names.flag;
      if(e.kind==='med')label=e.weight===2?'Muy buena mediación':'Buena mediación';
      if(e.kind==='medNeg')label=e.weight===2?'Muy mala mediación':'Mala mediación';
      if(e.kind==='neg')label=e.weight===2?'Muy mala relación':'Mala relación';
      if(e.kind==='pos')label=e.weight===2?'Muy buena relación':'Buena relación';
      const item=h('li');
      item.append(from,to,h('div','mention-kind type-'+e.kind,label));
      list.append(item);
    }
    content.append(list);
  }
  function render(){
    tokens.clear();
    const scope=sourceScope(),visible=scope.edges.filter(visibleMention),rooms=visibleRooms(scope.sources);
    const mediation=inMediation(),hasRelations=!mediation&&(active.has('pos')||active.has('neg'));
    host.classList.toggle('mediation-view',mediation);
    $('relationsView').setAttribute('aria-pressed',String(!mediation));
    $('mediationView').setAttribute('aria-pressed',String(mediation));
    $('relationLayers').hidden=mediation;
    $('mediationLayers').hidden=!mediation;
    $('mutualOption').hidden=mediation;
    $('intensityOption').hidden=!hasRelations;
    $('strengthKey').hidden=!hasRelations||!$('intensity').checked;
    for(const key of host.querySelectorAll('.flag-key'))key.hidden=mediation||!(school.layers.has('flag')||school.aggregateFlags&&crossEnabled()&&!mutedOrigins.size);
    for(const key of host.querySelectorAll('.med-key')){
      const kind=key.querySelector('.med-good')?'med':'medNeg';
      key.hidden=!mediation||!school.layers.has(kind)||!school.mediationResponses;
    }
    host.querySelector('.self-flag-key').hidden=mediation||!school.hasSelfFlag;
    host.querySelector('.med-self-key').hidden=!mediation||!school.hasSelfMediation;
    for(const button of $('mediationLayers').querySelectorAll('button')){
      button.disabled=!school.layers.has(button.dataset.medKind);
      button.setAttribute('aria-pressed',String(medActive.has(button.dataset.medKind)));
    }
    for(const button of $('relationLayers').querySelectorAll('button')){
      button.disabled=!school.layers.has(button.dataset.kind);
      button.setAttribute('aria-pressed',String(active.has(button.dataset.kind)));
    }
    $('relationsView').disabled=!relationKinds.some(k=>school.layers.has(k));
    $('mediationView').disabled=!medKinds.some(k=>school.layers.has(k));
    $('outside').disabled=!graph.external.length&&!school.aggregateFlags;
    $('absenceKey').hidden=!graph.room.members.some(p=>p.participated===false);
    const empty=$('medEmpty');empty.hidden=!mediation||school.mediationResponses>0;
    if(!empty.hidden)empty.textContent=mediationAvailability();

    if(chosen?.startsWith('r:')&&!rooms.some(d=>st('r',d.room.id)===chosen))chosen=null;
    populatePicker(rooms);updateRoomControls();
    const bits=[quantity(graph.room.members.length,'estudiante','estudiantes'),
                crossEnabled()?quantity(rooms.length,'aula conectada visible','aulas conectadas visibles'):'Solo esta aula'];
    
    $('scope').textContent=bits.join(' · ');
    const preserve=document.activeElement?.getAttribute?.('data-token');
    map.replaceChildren();map.setAttribute('viewBox','0 0 '+geo.W+' '+geo.H);
    map.append(svg('title',{},'Red de '+graph.room.name),svg('desc',{},mediation?'Nominaciones de buena y mala mediación. Cada flecha sale de quien valora.':'La posición orientativa resume las relaciones positivas y negativas recibidas.'),defs());
    map.append(svg('rect',{...geo.field,'class':'room-field',rx:14,'aria-hidden':true}));
    const edges=svg('g',{class:'edges','aria-hidden':'true','pointer-events':'none'}),external=svg('g',{class:'rooms'}),nodes=svg('g',{class:'nodes'});
    drawEdges(edges,bundleEdges(visible),scope.counts);drawRooms(external,rooms);drawNodes(nodes,visible,scope.counts);map.append(edges,external,nodes);
    const hasLayer=mediation?medActive.size:active.size;
    $('visibleCount').textContent=mediation&&!school.mediationResponses?'':hasLayer?quantity(visible.length,'mención visible','menciones visibles'):'Flechas ocultas';
    detail(visible,scope);
    if(preserve&&tokens.has(preserve))tokens.get(preserve).focus({preventScroll:true});
  }
  function sizeMap(center=false){
    const width=scroll.clientWidth;if(!width||!geo)return;
    const readable=Math.min(geo.W,Math.max(790,geo.W*0.79));
    const actual=fit?width:Math.max(width,readable);
    map.style.width=actual+'px';map.style.height=Math.round(actual*geo.H/geo.W)+'px';
    $('fit').hidden=width>=readable-1;$('fit').textContent=fit?'Ampliar la red':'Ver red completa';$('fit').setAttribute('aria-pressed',String(fit));
    $('panHint').hidden=fit||width>=readable-1;
    if(center||(previousWidth!==width&&width<readable))scroll.scrollLeft=(actual-width)/2;
    previousWidth=width;
  }
  for(const btn of host.querySelectorAll('button[data-kind]'))btn.addEventListener('click',()=>{
    const k=btn.dataset.kind;if(active.has(k))active.delete(k);else active.add(k);
    btn.setAttribute('aria-pressed',String(active.has(k)));render();
  });
  $('outside').addEventListener('change',()=>{render();notify(crossEnabled()?'Se incluyen menciones recibidas desde otras aulas':'Se muestran solo las menciones del aula seleccionada');});
  $('mutual').addEventListener('change',render);
  $('intensity').addEventListener('change',render);
  $('relationsView').addEventListener('click',()=>setMode('relations'));
  $('mediationView').addEventListener('click',()=>setMode('mediation'));
  for(const btn of $('mediationLayers').querySelectorAll('button'))btn.addEventListener('click',()=>{
    const k=btn.dataset.medKind;
    if(medActive.has(k))medActive.delete(k);else medActive.add(k);
    btn.setAttribute('aria-pressed',String(medActive.has(k)));render();
  });
  $('hideOnMap').addEventListener('click',()=>hideSelectedRoom('hiddenSummary'));
  $('pick').addEventListener('change',e=>onChoice(e.target.value));
  $('clearSelection').addEventListener('click',()=>{onChoice(null);$('pick').focus();});
  $('helpButton').addEventListener('click',()=>$('help').showModal());$('closeHelp').addEventListener('click',()=>$('help').close());
  $('flip').addEventListener('change',e=>{flipped=e.target.checked;$('horizontalHint').textContent=flipped?'Las negativas aumentan hacia la derecha.':'Las negativas aumentan hacia la izquierda.';geo=RedAula.layout(graph,flipped);render();});
  host.addEventListener('keydown',e=>{if(e.key==='Escape'&&chosen&&!$('help').open)onChoice(null);});
  $('fit').addEventListener('click',()=>{fit=!fit;sizeMap(true);});
  $('outside').checked=outsideByMode[mode];$('mutual').checked=state?.mutual??false;
  $('intensity').checked=state?.intensity??true;$('flip').checked=flipped;
  if(flipped)$('horizontalHint').textContent='Las negativas aumentan hacia la derecha.';
  restoreRoomFilters();
  if(school.note){$('layerNote').hidden=false;$('layerNote').textContent=school.note;}
  render();sizeMap(true);
  const observer=new ResizeObserver(()=>sizeMap());observer.observe(scroll);
  return ()=>{
    observer.disconnect();if($('help')?.open)$('help').close();
    outsideByMode[mode]=$('outside').checked;
    saveState({mode,chosen,flipped,fit,active:[...active],mediators:[...medActive],outside:outsideByMode,
      mutual:$('mutual').checked,intensity:$('intensity').checked,
      hidden:{relations:[...hiddenByMode.relations],mediation:[...hiddenByMode.mediation]}});
  };
}
window.ClaveClassroomView={mount};
})();
`,`/* Executive projection: uses delivered aggregates, without scoring or risk cut-offs. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ClaveExecutive=factory();})(globalThis,()=>{
  'use strict';
  const present=v=>v!==''&&v!==null&&v!==undefined;
  const observed=r=>r?.status==='observed'&&present(r.value);
  const original=r=>['observed','insufficient'].includes(r?.status)&&present(r.raw_value);
  function allowed(model,id){const roots=model.manifest.access?.roots||[];return model.entities.has(id)&&(!roots.length||model.path(id).some(e=>roots.includes(e.id)));}
  function describe(model,entityId,indicator,students){
    const result={id:indicator.id,label:indicator.label,question:indicator.question,type:indicator.type,section:indicator.section_id,total:students.length,unit:indicator.raw_unit||'',valid:null};
    result.participation=model.networkParticipation?.(entityId,indicator.id) ?? null;
    if(indicator.type==='network'){
      const ids=new Set(students.map(s=>s.id));
      const edges=model.edges(indicator.id).filter(e=>ids.has(e.source_id)&&ids.has(e.target_id));
      result.links=new Set(edges.map(e=>JSON.stringify([e.source_id,e.target_id]))).size;
      result.people=new Set(edges.flatMap(e=>[e.source_id,e.target_id])).size;
      result.prompt='¿Qué contexto y qué voces necesitamos escuchar para comprender estas relaciones?';
      return result;
    }
    const values=students.map(s=>model.value(s.id,indicator.id));
    result.states={not_answered:0,not_applicable:0,insufficient:0};
    values.forEach(r=>{if(r?.status in result.states)result.states[r.status]++;});
    const aggregates=model.aggregates(entityId,indicator.id);
    if(indicator.type==='scale'){
      const raw=aggregates.find(r=>r.statistic==='raw_mean'),score=aggregates.find(r=>r.statistic==='mean');
      result.valid=Number(raw?.n_valid||0);
      result.mean=observed(raw)?Number(raw.value):null;
      result.score=observed(score)?Number(score.value):null;
      result.scoreValid=Number(score?.n_valid||0);
      result.prompt='¿Qué experiencias distintas puede ocultar esta media y cómo las contrastaremos?';
    }else if(indicator.type==='categorical'){
      result.valid=Number(aggregates[0]?.n_valid||0);
      result.categories=indicator.options.map(o=>{
        const count=aggregates.find(r=>r.statistic==='count'&&r.category===o.id),percent=aggregates.find(r=>r.statistic==='percent'&&r.category===o.id);
        return {label:o.label,count:observed(count)?Number(count.value):null,percent:observed(percent)?Number(percent.value):null};
      });
      result.prompt='¿Qué contexto ayudaría a comprender estas respuestas, incluidas las menos frecuentes?';
    }else{
      result.valid=values.filter(observed).length;
      result.prompt='¿Qué aportan estas respuestas y qué contexto conviene contrastar con el grupo?';
    }
    result.rawWithoutScore=indicator.type==='scale'?values.filter(r=>original(r)&&!observed(r)).length:0;
    return result;
  }
  function build(model,entityId,selected){
    const entity=model.entities.get(entityId);
    if(!allowed(model,entityId)||entity?.level==='student')throw Error('El resumen requiere un centro, curso o aula autorizado.');
    const students=model.students(entityId);
    const sectionOrder=id=>model.manifest.sections.find(s=>s.id===id)?.order??0;
    const indicators=model.manifest.indicators.filter(i=>i.levels.includes(entity.level)).slice().sort((a,b)=>sectionOrder(a.section_id)-sectionOrder(b.section_id)||a.order-b.order);
    // Give each configured section a voice; never rank students or select by alarm.
    const preferred=indicators.filter(i=>i.summary), defaults=[];
    for(const i of preferred)if(!defaults.some(d=>d.section_id===i.section_id)&&defaults.length<3)defaults.push(i);
    for(const i of [...preferred,...indicators])if(defaults.length<3&&!defaults.includes(i))defaults.push(i);
    const ids=Array.isArray(selected)?[...new Set(selected)].filter(id=>indicators.some(i=>i.id===id)).slice(0,3):defaults.map(i=>i.id);
    const all=indicators.map(i=>describe(model,entityId,i,students));
    return {entity,period:model.manifest.period.label,synthetic:model.manifest.synthetic,total:students.length,all,selected:ids,highlights:ids.map(id=>all.find(i=>i.id===id))};
  }
  return {build};
});
`,`/* DOM-only executive view. No storage, network or new analytical calculations. */
(function(root){
  'use strict';
  const fmt=n=>Number(n).toLocaleString('es-ES',{maximumFractionDigits:2});
  function mount(host,{model,entityId,selected,onSelect,onEvidence}){
    const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=String(text);return node;};
    const button=(text,action)=>{const b=el('button','button secondary',text);b.type='button';b.addEventListener('click',action);return b;};
    const fromFile=node=>{if(!model.manifest.synthetic)node.setAttribute('translate','no');return node;};
    let report=root.ClaveExecutive.build(model,entityId,selected);
    if(!report.selected.length)report=root.ClaveExecutive.build(model,entityId);
    const intro=el('section','executive-intro');
    intro.append(el('p','eyebrow','Para la reunión del equipo'),el('h2','','Una mirada compartida'),el('p','',report.highlights.length?'Una selección para conversar. Abre cada dato y revisa su contexto antes de acordar los próximos pasos.':'Este ámbito no incluye datos para el resumen. Consulta las fichas y revisa la configuración del informe.'));
    const facts=el('div','executive-facts');
    for(const [value,label]of [[report.total,'personas en este ámbito'],[report.all.length,'indicadores disponibles'],[report.period,'periodo del informe']]){const fact=el('div');fact.append(label==='periodo del informe'?fromFile(el('strong','',value)):el('strong','',value),el('span','',label));facts.append(fact);}
    intro.append(facts);host.append(intro);
    if(report.all.length){
      const selection=el('details','executive-selection');selection.append(el('summary','','Elegir datos del resumen'),el('p','coverage','La selección inicial sigue las secciones del informe. No es una clasificación de riesgo. Los cambios duran esta consulta.'));
      const fields=el('div','executive-selectors'),selects=[];
      for(let index=0;index<Math.min(3,report.all.length);index++){
        const field=el('div'),label=el('label','',\`Dato \${index+1}\`),select=el('select');select.id=\`executive-pick-\${index}\`;label.htmlFor=select.id;
        for(const item of report.all){const option=fromFile(el('option','',item.label));option.value=item.id;select.append(option);}
        select.value=report.selected[index]||report.all[index].id;selects.push(select);field.append(label,select);fields.append(field);
      }
      const error=el('p','error');error.id='executive-selection-error';error.hidden=true;error.setAttribute('role','alert');
      selects.forEach(s=>s.setAttribute('aria-describedby',error.id));
      selection.append(fields,button('Actualizar resumen',()=>{
        const ids=selects.map(s=>s.value);
        const repeated=selects.filter(s=>ids.filter(id=>id===s.value).length>1);
        selects.forEach(s=>s.setAttribute('aria-invalid',String(repeated.includes(s))));
        if(repeated.length){error.textContent='Elige un indicador distinto en cada posición.';error.hidden=false;repeated[0].focus();return;}
        error.hidden=true;
        onSelect(ids);
      }),error);host.append(selection);
    }
    const heading=el('h2','section-title','Datos para conversar');heading.id='executive-highlights';host.append(heading);
    const cards=el('div','executive-cards');
    for(const [index,item]of report.highlights.entries()){
      const card=el('article','card executive-card');card.append(fromFile(el('p','card-type',\`\${String(index+1).padStart(2,'0')} · \${item.label}\`)),fromFile(el('h3','',item.question||item.label)));
      if(item.type==='scale')card.append(el('p',item.mean===null?'answer status-answer':'answer',item.mean===null?'Datos insuficientes':fmt(item.mean)),el('p','coverage',\`Media del valor original\${item.unit?' · '+item.unit:''}\`));
      else if(item.type==='categorical'){
        const list=el('ul','executive-categories');
        for(const category of item.categories){const row=el('li');row.append(fromFile(el('span','',category.label)),el('strong','',category.count===null?'Sin datos':\`\${fmt(category.count)}\${category.percent===null?'':\` · \${fmt(category.percent)} %\`}\`));list.append(row);}card.append(list);
      }else if(item.type==='text')card.append(el('p','answer',fmt(item.valid)),el('p','coverage','respuestas abiertas para leer en su contexto'));
      else card.append(el('p','answer',fmt(item.links)),el('p','coverage',\`vínculos dirigidos dentro del ámbito · \${item.people} personas conectadas\`),el('p','coverage','Sin vínculos registrados no significa que no existan relaciones.'));
      if(item.valid!==null)card.append(el('p','coverage',\`\${item.valid} de \${item.total} con valor disponible\`));
      if(item.participation)card.append(el('p','coverage',root.ClaveData.participationText(item.participation)));
      const evidence=button('Ver dato en la ficha',()=>onEvidence(item.id));evidence.setAttribute('aria-label',\`Ver \${item.label} en la ficha\`);
      const title=card.querySelector('h3');title.id=\`executive-question-\${index}\`;card.setAttribute('aria-labelledby',title.id);
      card.append(el('p','executive-question',item.prompt),evidence);cards.append(card);
    }
    host.append(cards);
    if(!report.all.length)host.append(el('p','empty','Este informe no incluye indicadores para este ámbito.'));
    const quality=el('details','more');quality.append(el('summary','','Cobertura de los datos'),el('p','coverage','La participación cuenta a quienes contestaron cada pregunta. Cualquier persona del censo puede recibir menciones.'));
    const qualityList=el('div','executive-quality');
    for(const item of report.all){
      const row=el('div');row.append(fromFile(el('strong','',item.label)),el('span','',item.participation?root.ClaveData.participationText(item.participation):item.valid===null?'Participación por pregunta no disponible en este informe.':\`\${item.valid} de \${item.total} valores disponibles\`));
      if(item.states){
        const labels={not_answered:'No respondió',not_applicable:'No aplicable',insufficient:'Datos insuficientes'};
        const states=Object.entries(item.states).filter(([,n])=>n>0).map(([state,n])=>\`\${labels[state]}: \${n}\`);
        if(states.length)row.append(el('span','coverage',states.join(' · ')));
        if(item.rawWithoutScore)row.append(el('span','coverage',\`\${item.rawWithoutScore} con valor original disponible pero sin puntuación normalizada.\`));
      }qualityList.append(row);
    }quality.append(qualityList);host.append(quality);
    const meeting=el('section','executive-meeting');meeting.append(el('h2','section-title','Antes de acordar una actuación'));
    const checklist=el('ol');
    for(const text of ['Distinguir las respuestas propias y las menciones de otras personas, cuando estén presentes. Pueden coincidir y no se suman.','Escuchar a la persona y al equipo, y revisar qué información falta. Los datos orientan preguntas; no establecen un diagnóstico.','Acordar una próxima revisión: qué falta conocer, quién lo contrastará y en qué fecha volverá el equipo a valorarlo.'])checklist.append(el('li','',text));
    meeting.append(checklist,el('p','coverage','Este resumen no registra acuerdos ni hace seguimiento de actuaciones.'));host.append(meeting);
  }
  root.ClaveExecutiveView={mount};
})(globalThis);
`,`/* CLAVE: presentation only. Values and aggregates come from the validated package. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const fmt = value => Number(value).toLocaleString('es-ES', { maximumFractionDigits: 2 });
  const isValue = value => value !== '' && value !== null && value !== undefined;
  const observed = row => row && row.status === 'observed' && isValue(row.value);
  const hasOriginal = row => row && ['observed', 'insufficient'].includes(row.status) && isValue(row.raw_value);
  const statuses = { not_answered: 'No respondió', not_applicable: 'No aplicable', insufficient: 'Datos insuficientes' };
  let model = null, entityId = null, view = 'report', generation = 0, busy = false;
  let listParent = null, guideStep = -1;
  let cleanups = [];
  let classroomOrigin=null;
  const classroomStates=new Map();
  const listPositions = new Map();
  const listOptions = new Map();
  let waveModels = [], waveIndex = 0;
  let waveAnchor = null, waveNotice = '';
  let recipient = null, permissions = {export_pdf:false}, pdfBusy = false;
  let pdfAcknowledged = false, pdfPassword='';
  let executiveSelection = null;
  const previewMode=!!window.CLAVE_PREVIEW_PAYLOAD;
  if(previewMode){$('open-form').hidden=true;$('preview-help').hidden=false;document.querySelector('.demo-entry').hidden=true;}
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = String(text);
    return node;
  };
  const button = (text, action, className = 'button') => {
    const node = el('button', className, text); node.type = 'button'; node.addEventListener('click', action); return node;
  };
  const statusText = row => statuses[row?.status] || 'Dato no disponible';
  const verbatim = (node,protect=true) => {if(protect)node.setAttribute('translate','no');return node;};
  const fromFile = node => verbatim(node,model?.manifest.synthetic !== true);
  const entityText = (node,item) => verbatim(node,item.level === 'student' || model?.manifest.synthetic !== true);
  let protectedModel=null;
  function protectReportParameters(){
    if(protectedModel===model)return;
    protectedModel=model;
    const values=[...model.entities.values()].filter(item=>item.level==='student'||!model.manifest.synthetic).flatMap(item=>[item.id,item.label]);
    if(!model.manifest.synthetic) {
      values.push(model.manifest.title,model.manifest.period.label);
      for(const field of [...model.manifest.hierarchy,...model.manifest.sections,...model.manifest.indicators]){
        values.push(field.label,field.question,field.raw_unit);
        for(const option of field.options||[])values.push(option.label);
      }
    }
    window.ArcoI18n?.protectParameters(values);
  }
  const name = entity => entity.label || entity.id;
  const levelLabel = level => model.manifest.hierarchy.find(item => item.id === level)?.label || level;
  // The package already contains only the authorised data. Ancestors remain
  // for structural validation, but are not selectable reporting scopes.
  const accessRoots = () => model?.manifest.access?.roots || [];
  const allowed = id => !!model?.entities.has(id) && (!accessRoots().length || model.path(id).some(part => accessRoots().includes(part.id)));
  const accessRootFor = id => model.path(id).find(part => accessRoots().includes(part.id)) || null;
  const cleanup = () => { cleanups.forEach(fn => fn()); cleanups = []; };
  function announce(text) { $('announcement').textContent = text; }
  function setBusy(value) {
    busy = value;
    $('open').disabled = value; $('demo-button').disabled = value;
    $('classroom-example').disabled=value;
    $('example-choices').querySelectorAll('button').forEach(node => { node.disabled = value; });
    $('open-form').setAttribute('aria-busy', String(value));
    $('open-status').textContent = value ? 'Abriendo y comprobando el informe…' : '';
  }
  function openingFailure(error, stage) {
    // Display only controlled copy. Validator or browser exceptions can contain
    // file names, values or implementation details and are never echoed here.
    if (stage === 'read') return {code:'CLAVE_READ_FILE',message:'No se ha podido leer el archivo. Selecciónalo de nuevo y comprueba que siga disponible en tu equipo.'};
    if (stage === 'render') return {code:'CLAVE_RENDER_REPORT',message:'No se ha podido mostrar el informe completo. Se ha retirado la vista parcial. Vuelve a abrirlo; si el problema continúa, comunica este código al equipo de soporte.'};
    const message = error?.message;
    if (message === 'No se ha podido abrir el archivo. Revisa la contraseña y que el archivo esté completo.') return {code:'CLAVE_ACCESS_OR_FILE',message:'No se ha podido abrir el informe. Revisa la contraseña y vuelve a intentarlo. Si es correcta, solicita una copia completa del archivo.'};
    if (['Versión de paquete no compatible.','Versión de datos no compatible. Actualiza CLAVE para abrir una edición posterior.','Versión de informe personal no compatible.','Versión de paquete de destinatario no compatible.','Protección del paquete no compatible.'].includes(message)) return {code:'CLAVE_VERSION',message:'Esta edición no admite la versión o protección del informe. Actualiza CLAVE o solicita una entrega compatible.'};
    if (message === 'Abre el archivo CLAVE.html guardado en tu equipo con Chrome o Edge. La vista previa de DOVELA no permite abrir otros archivos protegidos.') return {code:'CLAVE_CRYPTO_CONTEXT',message:'Este contexto no permite abrir archivos protegidos. Abre CLAVE.html desde la carpeta del programa con Chrome o Edge, o utiliza la web HTTPS.'};
    if (['El archivo debe ocupar como máximo 40 MiB.','El contenido del paquete supera el límite de tamaño.'].includes(message)) return {code:'CLAVE_FILE_SIZE',message:'El archivo supera el límite de 40 MiB. Solicita una entrega más pequeña.'};
    return {code:'CLAVE_INVALID_PACKAGE',message:'El informe no supera las comprobaciones de formato o coherencia. Solicita que lo generen de nuevo con DOVELA y selecciona la nueva copia.'};
  }
  function showOpeningFailure(failure) {
    const node = $('open-error'); node.dataset.code = failure.code;
    node.textContent = \`\${failure.message} Código: \${failure.code}.\`;
    node.hidden = false; node.focus();
  }
  function reset({ keepFile = false } = {}) {
    pdfAcknowledged = false; pdfPassword='';
    if (!keepFile && $('terms-open')) $('terms-open').checked = false;
    executiveSelection = null;
    classroomOrigin=null;
    generation++; cleanup(); classroomStates.clear(); protectedModel=null;window.ArcoI18n?.protectParameters([]);model = null; recipient = null; permissions = {export_pdf:false}; pdfBusy = false;  waveModels = []; waveIndex = 0; waveAnchor = null; waveNotice = ''; $('wave-picker').replaceChildren(); $('wave-picker').hidden = true; entityId = null; view = 'report'; listParent = null;
    guideStep = -1; listPositions.clear(); listOptions.clear();
    $('workspace').hidden = true; $('welcome').hidden = false; $('close-query').hidden = true;
    ['report', 'filters', 'breadcrumbs', 'view-heading', 'view-tabs', 'guide', 'dataset-banner'].forEach(id => $(id).replaceChildren());
    $('guide').hidden = true; $('password').value = '';
    if (!keepFile) $('datafile').value = '';
    $('open-error').hidden = true; $('open-error').textContent = ''; delete $('open-error').dataset.code; announce(''); setBusy(false);
  }
  function close() { window.ArcoDemoFlow?.end(); reset(); announce('Consulta cerrada. No se ha enviado información.'); $(previewMode?'preview-help':'datafile').focus(); }
  $('brand').addEventListener('click', close);
  $('close-query').addEventListener('click', close);
  window.addEventListener('pagehide', () => reset());
  $('datafile').addEventListener('change', () => reset({ keepFile: true }));
  async function openReport(getBytes, password, initialClassroom=false) {
    if (busy) return;
    reset({ keepFile: true });
    const current = generation; let stage = 'read'; setBusy(true); $('close-query').hidden = false;
    try {
      const bytes = await getBytes();
      if (current !== generation) return;
      stage = 'open';
      const result = await window.ClaveData.openPackage(bytes, password);
      if (current !== generation) return;
      stage = 'render';
      recipient = result.recipient || null; permissions = result.permissions || {export_pdf:false}; 
      waveModels = result.waves || [result]; waveIndex = 0; model = waveModels[0];
      entityId = accessRoots()[0] || [...model.entities.values()].find(item => !item.parent_id).id;
      $('welcome').hidden = true; $('workspace').hidden = false;
      if(initialClassroom&&model.manifest.synthetic){
        const room=[...model.entities.values()].find(e=>allowed(e.id)&&window.ClaveClassroomData.sources(model,e).length);
        if(room)entityId=room.id;
      }
      render();
      if(initialClassroom)focusClassroom();else $('main').focus();
      announce('Informe abierto. Selecciona el ámbito que quieres consultar.');
      $('datafile').value = ''; $('password').value = '';
    } catch (error) {
      if (current !== generation) return;
      const failure = openingFailure(error, stage);
      reset({ keepFile: true }); showOpeningFailure(failure);
    } finally {
      password = '';
      if (current === generation) { $('password').value = ''; setBusy(false); }
    }
  }
  $('open-form').addEventListener('submit', event => {
    event.preventDefault(); if (busy) return;
    if (!$('terms-open')?.checked) { $('terms-open')?.reportValidity(); return; }
    const file = $('datafile').files[0]; if (!file) return;
    const password = $('password').value;
    if (file.size > window.ClaveData.MAX_BYTES || password.length > 1024) {
      showOpeningFailure(file.size > window.ClaveData.MAX_BYTES ? {code:'CLAVE_FILE_SIZE',message:'El archivo supera el límite de 40 MiB. Solicita una entrega más pequeña.'} : {code:'CLAVE_PASSWORD_LENGTH',message:'La contraseña es demasiado larga (máximo 1024 caracteres). Revisa la clave recibida.'});
      $('password').value = ''; return;
    }
    openReport(() => file.arrayBuffer(), password);
  });
  $('demo-button').addEventListener('click', () => {
    if (busy) return;
    openReport(async () => {
      if(!window.CLAVE_DEMO_PACKAGE)await window.ArcoWebResources?.load('legacy-demo');
      return new TextEncoder().encode(JSON.stringify(window.CLAVE_DEMO_PACKAGE)).buffer;
    }, window.CLAVE_DEMO_PASSWORD);
  });
  function navigate(id, nextView) {
    if (!allowed(id)) return;
    nextView ||= view === 'executive' && model.entities.get(id).level !== 'student' ? 'executive' : 'report';
    waveAnchor = {id, label: name(model.entities.get(id))}; waveNotice = '';
    if(view==='list') {
      const wrap=$('report').querySelector('.table-wrap');
      listPositions.set(\`\${waveIndex}:\${entityId}\`,{y:window.scrollY,x:wrap?.scrollLeft||0,student:id});
    }
    const restored=nextView==='list'?listPositions.get(\`\${waveIndex}:\${id}\`):null;
    const navigationWave=waveIndex;
    if(classroomOrigin&&(model.entities.get(id).level!=='student'||model.entities.get(id).parent_id!==classroomOrigin.id))classroomOrigin=null;
    entityId = id; view = nextView;
    if (nextView === 'list') listParent = id;
    render();
    const heading = $('view-heading').querySelector('h1'); if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    if(restored)requestAnimationFrame(()=>{
      if(view!=='list'||entityId!==id||waveIndex!==navigationWave)return;
      const wrap=$('report').querySelector('.table-wrap');if(wrap)wrap.scrollLeft=restored.x;
      [...$('report').querySelectorAll('.student-name')].find(b=>b.dataset.student===restored.student)?.focus({preventScroll:true});window.scrollTo(0,restored.y);
    });
    else window.scrollTo(0,0);
    announce(\`\${name(model.entities.get(id))}. \${nextView === 'list' ? 'Lista de estudiantes' : nextView === 'executive' ? 'Resumen ejecutivo' : 'Informe'}.\`);
  }
  function render() {
    cleanup();
    if (!model) return;
    protectReportParameters();renderWavePicker();
    const entity = model.entities.get(entityId);
    const banner = $('dataset-banner'); banner.replaceChildren();
    if (model.manifest.synthetic) banner.append(el('span', 'pill', 'DATOS SIMULADOS'));
    banner.append(fromFile(el('span', '', model.manifest.title)));
    if (model.manifest.provenance) {
      const p = model.manifest.provenance, details = el('details', 'context');
      details.append(el('summary', '', 'Procedencia del informe'));
      details.append(el('p', '', \`\${p.generator} \${p.version} · Motor \${p.engine_version}\`));
      const fingerprint = el('p', '', 'Configuración SHA-256: ' + p.configuration_sha256);
      fingerprint.style.overflowWrap = 'anywhere'; details.append(fingerprint); banner.append(details);
    }

    const scope = accessRootFor(entity.id);
    if (scope) banner.append(el('span', 'context', 'Ámbito autorizado: ' + model.path(scope.id).map(name).join(' › ')));
    renderBreadcrumbs(entity); renderFilters(entity); renderHeading(entity); renderTabs(entity);
    $('report').replaceChildren();
    if (view === 'list') renderList(entity);
    else if (view === 'executive' && entity.level !== 'student') window.ClaveExecutiveView.mount($('report'), {
      model, entityId: entity.id, selected: executiveSelection,
      onSelect: ids => { executiveSelection = ids; render(); const title = $('executive-highlights'); title.tabIndex = -1; title.focus(); announce('Resumen actualizado.'); },
      onEvidence: id => showEvidence(entity, id)
    });
    else renderReport(entity);
    renderGuide();
  }
  function renderWavePicker() {
    const root = $('wave-picker'); root.replaceChildren(); root.hidden = waveModels.length < 2;
    if (root.hidden) return;
    const label = el('label', '', 'Ola de la encuesta'); label.htmlFor = 'wave-select';
    const select = el('select'); select.id = 'wave-select';
    waveModels.forEach((m, index) => {const option = verbatim(el('option', '', m.manifest.period.label),!m.manifest.synthetic); option.value = String(index); select.append(option);});
    select.value = String(waveIndex);
    select.addEventListener('change', () => {
      waveAnchor ||= {id: entityId, label: name(model.entities.get(entityId))};
      const previous = waveAnchor.id; waveIndex = Number(select.value); model = waveModels[waveIndex];
      entityId = allowed(previous) ? previous : accessRoots()[0] || [...model.entities.values()].find(e => !e.parent_id).id;
      waveNotice = entityId !== previous ? waveAnchor.label + ' no tiene un registro disponible en esta ola dentro de tu ámbito. Se muestra el ámbito disponible.' : '';
      if (entityId !== previous) { view = 'report'; listParent = null; }
      render(); $('wave-select').focus(); announce('Consultando ' + model.manifest.period.label + (entityId !== previous ? '. El ámbito anterior no está disponible en esta ola.' : ''));
    });
    root.append(label, select, el('p', 'coverage', 'Cada ola conserva sus participantes y sus resultados. Las puntuaciones 0–10 tienen su propia referencia en cada ola.'));
    if (waveNotice) root.append(el('p', 'coverage', waveNotice));
  }
  function renderBreadcrumbs(entity) {
    const root = $('breadcrumbs'); root.className = 'breadcrumbs'; root.replaceChildren();
    model.path(entity.id).forEach((part, index, all) => {
      if (index) root.append(el('span', '', '›'));
      const node = index === all.length - 1 || !allowed(part.id) ? el('span', '', name(part)) : button(name(part), () => navigate(part.id), '');
      if (index === all.length - 1) node.setAttribute('aria-current', 'page'); root.append(entityText(node,part));
    });
  }
  function renderFilters(entity) {
    const root = $('filters'); root.replaceChildren();
    const path = model.path(entity.id);
    const hierarchy = model.manifest.hierarchy;
    const scope = accessRootFor(entity.id);
    if (accessRoots().length > 1) {
      const holder = el('div', 'filter'), label = el('label', '', 'Ámbito autorizado'), select = el('select');
      select.id = 'filter-access'; label.htmlFor = select.id;
      for (const id of accessRoots()) {
        const option = el('option', '', model.path(id).map(name).join(' › ')); option.value = id; option.selected = scope?.id === id; select.append(option);
      }
      select.addEventListener('change', () => { navigate(select.value); $('filter-access')?.focus({ preventScroll: true }); });
      holder.append(label, select); root.append(holder);
    }
    for (let i = 0; i < hierarchy.length; i++) {
      const level = hierarchy[i]; const selected = path.find(part => part.level === level.id);
      if (scope && i < hierarchy.findIndex(item => item.id === scope.level)) continue;
      const parent = level.parent ? path.find(part => part.level === level.parent) : null;
      if (level.parent && !parent) continue;
      const candidates = scope?.level === level.id ? [scope] : level.parent ? model.children(parent.id).filter(item => item.level === level.id) : [...model.entities.values()].filter(item => item.level === level.id);
      const options = candidates.filter(item => allowed(item.id));
      if (!options.length) continue;
      const selectParent = parent && allowed(parent.id);
      // A fixed root is already named in the heading and breadcrumb trail.
      if (options.length === 1 && selected?.id === options[0].id && !selectParent) continue;
      const holder = el('div', 'filter'); const label = fromFile(el('label', '', level.label));
      const select = el('select'); select.id = \`filter-\${level.id}\`; label.htmlFor = select.id;
      if (selectParent) { const opt = el('option', '', \`Seleccionar \${level.label.toLocaleLowerCase('es')}\`); opt.value = ''; select.append(opt); }
      options.forEach(item => { const option = entityText(el('option', '', name(item)),item); option.value = item.id; option.selected = selected?.id === item.id; select.append(option); });
      if (!selected && selectParent) select.value = '';
      select.addEventListener('change', () => { const focusId = select.id; navigate(select.value || (selectParent ? parent.id : scope?.id)); $(focusId)?.focus({ preventScroll: true }); });
      holder.append(label, select); root.append(holder);
    }
  }
  async function exportPDF() {
    if(pdfBusy || !allowed(entityId) || !window.ClavePDF?.authorised(recipient,permissions)) return;
    if(!pdfAcknowledged){$('terms-pdf')?.reportValidity();return;}
    const stamp=generation, currentId=entityId, currentView=view, currentWave=waveIndex;
    const control=$('export-pdf'), status=$('pdf-status');
    const activeRecipient={...recipient}, activePermissions={...permissions};
    pdfBusy=true;control.disabled=true;status.textContent='Preparando PDF protegido…';
    try {
      const snapshot=window.ClavePDF.capture($('report'),{title:name(model.entities.get(entityId)),context:model.path(entityId).map(name).join(' / ')+' · '+model.manifest.period.label,view:view==='list'?'Lista de clase':view==='executive'?'Resumen ejecutivo':'Ficha',synthetic:model.manifest.synthetic===true,date:new Date().toLocaleDateString(window.ArcoI18n?.locale||'es-ES')});
      // Yield so the progress status is painted before PDF layout begins.
      await new Promise(resolve=>setTimeout(resolve,30));
      if(stamp!==generation||currentId!==entityId||currentView!==view||currentWave!==waveIndex)return;
      await window.ArcoWebResources?.load('pdf');
      if(stamp!==generation||currentId!==entityId||currentView!==view||currentWave!==waveIndex)return;
      const bytes=await window.ClavePDF.create(snapshot,{recipient:activeRecipient,permissions:activePermissions,password:pdfPassword});
      if(stamp!==generation||currentId!==entityId||currentView!==view||currentWave!==waveIndex)return;
      const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
      const link=document.createElement('a');link.href=url;link.download='ARCO-'+currentView+'-'+new Date().toISOString().slice(0,10)+'.pdf';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
      status.textContent='Descarga iniciada. Guarda la clave del PDF antes de cerrar.';
    }catch(error){if(stamp===generation&&currentId===entityId&&currentView===view&&currentWave===waveIndex)status.textContent='No se ha podido generar el PDF. Vuelve a intentarlo; si continúa, comunica el código CLAVE_PDF_EXPORT al equipo de soporte.';}
    finally{if(stamp===generation){pdfBusy=false;const current=$('export-pdf');if(current)current.disabled=!pdfAcknowledged;}}
  }
  function renderHeading(entity) {
    const root = $('view-heading'); root.replaceChildren(); const heading = el('div');
    heading.append(fromFile(el('p', 'eyebrow', levelLabel(entity.level))), entityText(el('h1', '', name(entity)),entity));
    const students = model.students(entity.id);
    const context = [model.manifest.period.label, entity.level === 'student' ? \`Código \${entity.id}\` : \`\${students.length} estudiantes\`];
    heading.append(el('p', 'context', context.join(' · '))); root.append(heading);
    if(view==='report'&&window.ClaveClassroomData?.sources(model,entity).length)
      root.append(button('Ir a la red del aula',focusClassroom,'button quiet'));
    if (entity.level === 'student') {
      const parent = entity.parent_id;
      const origin = listParent && allowed(listParent) && model.students(listParent).some(s => s.id === entity.id) ? listParent : parent;
      const candidates = filteredStudents(origin); const siblings = candidates.some(s => s.id === entity.id) ? candidates : orderedStudents(parent); const at = siblings.findIndex(item => item.id === entity.id);
      const actions = el('div', 'student-actions');
      if(classroomOrigin?.wave===waveIndex&&classroomOrigin.id===parent&&allowed(parent))
        actions.append(button('Volver a la red del aula',()=>{navigate(parent,'report');focusClassroom();},'button quiet'));
      if (allowed(parent)) actions.append(button('Volver a la lista', () => navigate(listParent && allowed(listParent) && model.students(listParent).some(s => s.id === entity.id) ? listParent : parent, 'list'), 'button quiet'));
      const prev = button('←', () => navigate(siblings[at - 1].id)); prev.disabled = at <= 0; prev.setAttribute('aria-label', 'Estudiante anterior');
      const next = button('→', () => navigate(siblings[at + 1].id)); next.disabled = at === siblings.length - 1; next.setAttribute('aria-label', 'Estudiante siguiente');
      actions.append(prev, el('span', 'student-position', \`\${at + 1} / \${siblings.length}\`), next); root.append(actions);
    } else root.append(button('Cambiar archivo', () => { close(); }, 'button quiet'));
    if (window.ClavePDF?.authorised(recipient,permissions)) {
      const area=el('div','pdf-actions');const exportButton=button('Exportar PDF',exportPDF);exportButton.id='export-pdf';exportButton.disabled=pdfBusy||!pdfAcknowledged;
      if(window.ArcoTerms){const notice=el('div');notice.innerHTML=window.ArcoTerms.panel('pdf','terms-pdf');const check=notice.querySelector('input');check.checked=pdfAcknowledged;check.addEventListener('change',()=>{pdfAcknowledged=check.checked;exportButton.disabled=pdfBusy||!pdfAcknowledged;});area.append(notice);}
      if(!pdfPassword) pdfPassword=window.ClavePDF.newPassword();
      const label=el('label','context','Clave de los PDF de esta consulta');label.htmlFor='pdf-password';
      const secret=el('input');secret.id='pdf-password';secret.type='password';secret.readOnly=true;secret.autocomplete='off';secret.value=pdfPassword;
      const reveal=button('Mostrar clave',()=>{const show=secret.type==='password';secret.type=show?'text':'password';reveal.textContent=show?'Ocultar clave':'Mostrar clave';reveal.setAttribute('aria-pressed',String(show));});
      reveal.setAttribute('aria-pressed','false');
      const copy=button('Copiar clave',async()=>{try{await navigator.clipboard.writeText(secret.value);status.textContent='Clave copiada.';}catch{secret.type='text';reveal.textContent='Ocultar clave';reveal.setAttribute('aria-pressed','true');secret.focus();secret.select();status.textContent='Clave seleccionada. Usa la opción Copiar de tu dispositivo.';}});
      area.append(label,secret,reveal,copy);
      const status=el('p','context','Guarda esta clave y compártela por separado.');status.id='pdf-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');exportButton.setAttribute('aria-describedby','pdf-status');area.append(exportButton,status);root.append(area);
    }
  }
  function renderTabs(entity) {
    const root = $('view-tabs'); root.replaceChildren();
    const isClass = model.children(entity.id).some(child => child.level === 'student');
    if (entity.level === 'student') { root.hidden = true; return; }
    root.hidden = false;
    const tabs = [['report', \`Ficha de \${levelLabel(entity.level).toLocaleLowerCase('es')}\`], ['executive', 'Resumen ejecutivo']];
    if (model.students(entity.id).some(student => allowed(student.id))) tabs.push(['list', isClass ? 'Lista de clase' : 'Lista de estudiantes']);
    for (const [id, label] of tabs) {
      const node = button(label.replace('clase', levelLabel(entity.level).toLocaleLowerCase('es')), () => navigate(entity.id, id), \`button \${view === id ? 'active' : ''}\`);
      node.setAttribute('aria-pressed', String(view === id)); root.append(node);
    }
  }
  function showEvidence(entity, indicatorId) {
    navigate(entity.id, 'report');
    const titleId = \`indicator-\${encodeURIComponent(indicatorId)}\`;
    const focus = () => { const node = $(titleId); if (node) { node.tabIndex = -1; node.focus(); } };
    const more = $('more-indicators');
    if (!$(titleId) && more) { more.addEventListener('toggle', focus, {once:true}); more.open = true; }
    else focus();
  }
  function indicatorsFor(entity) { return model.manifest.indicators.filter(ind => ind.levels.includes(entity.level)).sort((a, b) => a.order - b.order); }
  function focusClassroom(){
    const id=entityId,wave=waveIndex;
    requestAnimationFrame(()=>{
      if(entityId!==id||waveIndex!==wave||view!=='report')return;
      const title=$('cn-roomTitle');
      if(title){title.focus({preventScroll:true});title.scrollIntoView({block:'start'});}
    });
  }
  function renderReport(entity) {
    const all = indicatorsFor(entity); const root = $('report');
    const sections = [...model.manifest.sections].sort((a, b) => a.order - b.order);
    const classroomData=window.ClaveClassroomData;
    const sources=classroomData?.sources(model,entity)||[];
    const mapIds=new Set(sources.map(({ind})=>ind.id));
    const inSummary=ind=>ind.summary&&!mapIds.has(ind.id);
    const drawSections = (container, summary) => {
      for (const section of sections) {
        const indicators = all.filter(ind => ind.section_id === section.id && Boolean(inSummary(ind)) === summary);
        if (!indicators.length) continue;
        const block = el('section', 'section'); const title = el('h2', 'section-title');
        title.append(el('span', 'section-index', String(sections.indexOf(section) + 1).padStart(2, '0')), fromFile(el('span','',section.label)));
        const cards = el('div', 'cards');
        for (const indicator of indicators) cards.append(renderCard(entity, indicator));
        block.append(title, cards); container.append(block);
      }
    };
    drawSections(root, true);
    if(sources.length){
      const school=classroomData.forRoom(model,entity,allowed);
      const host=el('section');host.setAttribute('aria-labelledby','cn-roomTitle');root.append(host);
      const mapKey=JSON.stringify([waveIndex,entity.id]);
      cleanups.push(window.ClaveClassroomView.mount(host,{school,roomId:entity.id,state:classroomStates.get(mapKey),saveState:state=>classroomStates.set(mapKey,state),
        onStudent:id=>{if(allowed(id)){classroomOrigin={id:entity.id,wave:waveIndex};navigate(id,'report');}},
        onRoom:id=>{if(allowed(id)){navigate(id,'report');focusClassroom();}}
      }));
    }
    if (all.some(ind => !inSummary(ind))) {
      const details = el('details', 'more'); details.id = 'more-indicators';
      details.append(el('summary', '', 'Ver más indicadores'));
      let drawn=false;
      details.addEventListener('toggle',()=>{if(details.open&&!drawn){drawn=true;drawSections(details,false);}});
      root.append(details);
    }
    if (!all.length) root.append(el('p', 'empty', 'Este informe no incluye indicadores para este ámbito.'));
  }
  function renderCard(entity, indicator) {
    const card = el('article', \`card \${['network', 'text'].includes(indicator.type) ? 'full' : ''}\`);
    card.dataset.indicator = indicator.id;
    const title = fromFile(el('h3', '', indicator.question || indicator.label)); title.id = \`indicator-\${encodeURIComponent(indicator.id)}\`;
    card.setAttribute('aria-labelledby', title.id);
    card.append(fromFile(el('p', 'card-type', indicator.label)), title);
    if (indicator.type === 'scale') renderScale(card, entity, indicator);
    if (indicator.type === 'categorical') renderCategory(card, entity, indicator);
    if (indicator.type === 'text') renderText(card, entity, indicator);
    if (indicator.type === 'network') {
      if (entity.level !== 'student') {
        const coverage = model.networkParticipation(entity.id, indicator.id);
        const recipients = new Set(model.students(entity.id).map(s => s.id));
        const received = model.edges(indicator.id).filter(edge => recipients.has(edge.target_id)).length;
        const participation = coverage ? ClaveData.participationText(coverage) : 'Participación por pregunta no disponible en este informe.';
        const mentions = received === 1 ? '1 nominación recibida' : received + ' nominaciones recibidas';
        card.append(el('p', 'coverage', participation + ' ' + mentions + ' en la red visible.'));
      }
      const canvas = el('div', 'network-host'); card.append(canvas);
      const cleanupFn = window.ClaveNetwork.mount(canvas, { model, entityId: entity.id, indicator, onStudentSelect: id => navigate(id) });
      if (typeof cleanupFn === 'function') cleanups.push(cleanupFn);
    }
    if (indicator.description || indicator.explanation) {
      const details = el('details', 'explanation'), summary = el('summary', '', 'Sobre este dato');
      summary.id = \`explanation-\${encodeURIComponent(indicator.id)}\`; summary.setAttribute('aria-labelledby', \`\${summary.id} \${title.id}\`);
      details.append(summary, fromFile(el('p', '', indicator.description || indicator.explanation))); card.append(details);
    }
    return card;
  }
  function appendInformants(card,entity,indicator,count=null) {
    const coverage=model.networkInformants(entity.id,indicator.id);
    if(!coverage) return; // Older reports do not record eligible informants.
    const {eligible,valid}=coverage;
    let text='De '+eligible+' pares que podían responder, '+valid+' aportaron una respuesta válida.';
    if(count!==null&&valid>0) text+=' Recibió '+count+(count===1?' mención (':' menciones (')+fmt(100*count/valid)+' % de las respuestas válidas y '+fmt(100*count/eligible)+' % de los pares elegibles).';
    card.append(el('p','coverage',text));
  }
  function renderScale(card, entity, indicator) {
    const individual = entity.level === 'student'; const rows = individual ? [] : model.aggregates(entity.id, indicator.id);
    const original = individual ? model.value(entity.id, indicator.id) : rows.find(row => row.statistic === 'raw_mean');
    const scoreRow = individual ? original : rows.find(row => row.statistic === 'mean');
    const raw = individual ? original?.raw_value : original?.value;
    const rawAvailable = individual ? hasOriginal(original) : observed(original);
    const referenceCenter=model.path(entity.id).find(part=>part.level==='center'),reference=model.tables.normalization.find(row=>row.center_id===referenceCenter?.id&&row.indicator_id===indicator.id&&row.period_id===model.manifest.period.id);
    const answer = el('p', rawAvailable ? 'answer' : 'answer status-answer', rawAvailable ? fmt(raw) : statusText(original));
    if (rawAvailable) answer.append(el('span', 'answer-label', \`\${individual ? 'Valor original' : 'Media de valores originales'}\${indicator.raw_unit ? ' · ' + indicator.raw_unit : ''}\`));
    card.append(answer);
    const participation = model.networkParticipation(individual ? entity.parent_id : entity.id, indicator.id);
    const incoming = participation?.operation === 'received';
    if (!individual && original) {
      const unit = incoming ? 'personas con recuento' : 'personas con valor disponible';
      card.append(el('p', 'coverage', \`\${original.n_valid} de \${original.n_total} \${unit}\`));
    }
    if (individual && incoming) appendInformants(card,entity,indicator,rawAvailable ? Number(raw) : null);
    if (incoming && !individual) card.append(el('p','coverage',ClaveData.participationText(participation)));
    if (observed(scoreRow)) {
      const score = Number(scoreRow.value); const container = el('div', 'score'); const heading = el('div', 'score-heading');
      const scoreLabel = individual ? (indicator.normalization ? 'Puntuación normalizada' : 'Puntuación') : (indicator.normalization ? 'Media de puntuaciones normalizadas' : 'Media de puntuaciones');
      heading.append(el('span', '', scoreLabel), el('strong', '', \`\${fmt(score)} / 10\`));
      const bar = el('div', 'score-track'); bar.setAttribute('role', 'img'); bar.setAttribute('aria-label', \`Puntuación \${fmt(score)} de 10. Escala relativa a la referencia indicada.\`);
      const fill = el('div', 'score-fill'); fill.style.width = \`\${score * 10}%\`;
      const marker = el('span', 'score-dot'); marker.style.left = \`\${score * 10}%\`; bar.append(fill, marker);
      const axis = el('div', 'score-axis'); axis.append(el('span', '', '0'), el('span', '', '10')); container.append(heading, bar, axis);
      if (!individual && scoreRow.n_valid !== original?.n_valid) container.append(el('p', 'coverage', \`\${scoreRow.n_valid} de \${scoreRow.n_total} con puntuación válida\`));
      card.append(container);
      if(!indicator.normalization?.show_reference && reference) {
        const theoretical=indicator.normalization?.method==='theoretical';
        const range=theoretical?indicator.normalization.bounds:reference;
        card.append(el('p','coverage',theoretical
          ? 'Límites teóricos de la escala: '+fmt(range.minimum)+'–'+fmt(range.maximum)+'.'
          : 'Referencia del centro · '+model.manifest.period.label+' · rango observado '+fmt(reference.minimum)+'–'+fmt(reference.maximum)+'.'));
      }
    } else if (rawAvailable) {
      const constant = reference && Number(reference.n_valid) > 0 && Number(reference.minimum) === Number(reference.maximum);
      const below=reference&&Number(reference.n_valid)<(indicator.normalization?.min_valid??0);
      card.append(el('p', 'coverage', below?\`Sin puntuación: \${reference.n_valid} valores de referencia; mínimo configurado \${indicator.normalization.min_valid}.\`:constant ? 'Sin puntuación: todos los valores de referencia del centro en este periodo son iguales.' : 'Puntuación: datos insuficientes.'));
    }
    if(indicator.normalization?.show_reference&&reference){
      card.append(el('p','coverage reference-context',Number(reference.n_valid)?\`Referencia del centro · \${model.manifest.period.label} · \${reference.n_valid} valores de referencia · valores observados \${fmt(reference.minimum)}–\${fmt(reference.maximum)}.\`:\`Referencia del centro · \${model.manifest.period.label} · 0 valores de referencia.\`));
      if(indicator.normalization.method==='theoretical')card.append(el('p','coverage reference-context',\`Escala teórica: \${fmt(indicator.normalization.bounds.minimum)}–\${fmt(indicator.normalization.bounds.maximum)}; puntuación de 0 a 10.\`));
    }
    if (individual && allowed(entity.parent_id)) {
      const comparison = model.aggregates(entity.parent_id, indicator.id).find(row => row.statistic === 'raw_mean');
      if (observed(comparison)) card.append(el('p', 'coverage', \`Media de \${name(model.entities.get(entity.parent_id))}: \${fmt(comparison.value)} \${indicator.raw_unit || ''} · \${comparison.n_valid}/\${comparison.n_total} valores válidos\`));
    }
  }
  function renderCategory(card, entity, indicator) {
    if (entity.level === 'student') {
      const row = model.value(entity.id, indicator.id);
      const label = observed(row) ? (indicator.options.find(option => option.id === row.value)?.label || row.value) : statusText(row);
      card.append(verbatim(el('p', 'answer status-answer', label),observed(row) && !model.manifest.synthetic));
      if(model.networkParticipation(entity.parent_id,indicator.id)?.operation==='received_flag') appendInformants(card,entity,indicator);
      return;
    }
    const rows = model.aggregates(entity.id, indicator.id); const container = el('div', 'distribution');
    for (const option of indicator.options) {
      const count = rows.find(row => row.statistic === 'count' && row.category === option.id);
      const percent = rows.find(row => row.statistic === 'percent' && row.category === option.id);
      const group = el('div'); const top = el('div', 'category-top'); top.append(fromFile(el('span', '', option.label)));
      const number = el('strong', '', observed(count) ? fmt(count.value) : statusText(count));
      if (observed(percent)) number.append(el('small', '', \` · \${fmt(percent.value)} %\`));
      const matching = studentsForCategory(entity.id, indicator.id, option.id);
      if (observed(count) && Number(count.value) > 0 && matching.length === Number(count.value)) {
        const detail = button('', () => showCategoryList(entity.id, indicator.id, option.id), 'category-count');
        detail.setAttribute('aria-label', \`Ver \${fmt(count.value)} estudiantes: \${option.label}\`);detail.append(number);top.append(detail);
      } else top.append(number);
      group.append(top);
      if (observed(percent)) { const track = el('div', 'category-track'); const fill = el('div', 'category-fill'); fill.style.width = \`\${percent.value}%\`; track.append(fill); group.append(track); }
      container.append(group);
    }
    card.append(container);
    const first = rows[0], coverage = model.networkParticipation(entity.id, indicator.id);
    if (first) {
      const classified = coverage?.operation === 'received_flag';
      const denominator = classified ? 'personas con recuento' : 'personas con valor disponible';
      const detail = Number(first.n_valid) > 0 ? (classified ? ' · Porcentajes sobre personas con recuento' : ' · Porcentajes sobre los valores disponibles') : '';
      card.append(el('p', 'coverage', \`\${first.n_valid} de \${first.n_total} \${denominator}\${detail}\`));
      if (classified) card.append(el('p','coverage',ClaveData.participationText(coverage)));
    }
  }
  function renderText(card, entity, indicator) {
    if (entity.level === 'student') {
      const row = model.value(entity.id, indicator.id); card.append(verbatim(el('blockquote', 'text-response', observed(row) ? row.value : statusText(row)),observed(row))); return;
    }
    const students = model.students(entity.id); const rows = students.map(student => ({ student, row: model.value(student.id, indicator.id) })).filter(item => observed(item.row));
    const label = el('label', '', 'Buscar en las respuestas'); const search = el('input', 'text-filter'); search.type = 'search'; search.id = \`text-\${encodeURIComponent(indicator.id)}\`; label.htmlFor = search.id;
    label.id = \`text-label-\${encodeURIComponent(indicator.id)}\`; search.setAttribute('aria-labelledby', \`\${label.id} indicator-\${encodeURIComponent(indicator.id)}\`);
    const results = el('div'), navigation = el('div', 'pagination'), pageText = el('span'); let page = 0;
    pageText.setAttribute('role', 'status'); pageText.setAttribute('aria-atomic', 'true');
    const prev = button('Anterior', () => { page--; show(); if (prev.disabled) next.focus(); });
    const next = button('Siguiente', () => { page++; show(); if (next.disabled) prev.focus(); });
    navigation.append(prev, pageText, next);
    card.append(el('p', 'coverage', \`\${rows.length} de \${students.length} respuestas disponibles\`), label, search, results, navigation);
    const show = () => {
      const q = search.value.toLocaleLowerCase('es'); const found = rows.filter(item => item.row.value.toLocaleLowerCase('es').includes(q));
      results.replaceChildren(); const list = el('ul', 'text-list');
      found.slice(page * 6, page * 6 + 6).forEach(item => { const li = el('li'); li.append(verbatim(el('blockquote', '', item.row.value)), verbatim(button(name(item.student), () => navigate(item.student.id), ''))); list.append(li); }); results.append(list);
      if (!found.length) results.append(el('p', 'coverage', 'No hay respuestas que coincidan.'));
      prev.disabled = page === 0; next.disabled = (page + 1) * 6 >= found.length;
      pageText.textContent = \`\${found.length ? page * 6 + 1 : 0}–\${Math.min(found.length, (page + 1) * 6)} de \${found.length} respuestas\`;
    };
    search.addEventListener('input', () => { page = 0; show(); }); show();
  }
  function orderedStudents(id) {
    const settings = listSettings(id);
    const selected = model.indicators.get(settings.order.key);
    if (settings.order.key !== 'name' && (!selected || !['scale','categorical'].includes(selected.type) || !selected.levels.includes('student'))) settings.order = {key:'name',direction:1};
    const order = settings.order;
    const result = model.students(id).filter(student => allowed(student.id));
    return result.sort((a, b) => {
      if (order.key === 'name') return name(a).localeCompare(name(b), 'es', { numeric: true }) * order.direction || a.id.localeCompare(b.id);
      const indicator = model.indicators.get(order.key); const av = model.value(a.id, order.key), bv = model.value(b.id, order.key);
      const aHas = indicator.type === 'scale' ? hasOriginal(av) : observed(av), bHas = indicator.type === 'scale' ? hasOriginal(bv) : observed(bv);
      if (!aHas || !bHas) return aHas ? -1 : bHas ? 1 : name(a).localeCompare(name(b), 'es');
      const rawA = indicator.type === 'scale' && isValue(av.raw_value) ? Number(av.raw_value) : av.value;
      const rawB = indicator.type === 'scale' && isValue(bv.raw_value) ? Number(bv.raw_value) : bv.value;
      return (typeof rawA === 'number' ? rawA - rawB : String(rawA).localeCompare(String(rawB), 'es')) * order.direction || name(a).localeCompare(name(b), 'es');
    });
  }
  const normalizeSearch = value => String(value ?? '').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLocaleLowerCase('es').trim();
  function listSettings(id) {
    const key = \`\${waveIndex}:\${id}\`;
    if (!listOptions.has(key)) listOptions.set(key, { query: '', category: null, order: {key:'name',direction:1} });
    return listOptions.get(key);
  }
  function studentsForCategory(id, indicatorId, categoryId) {
    const indicator = model.indicators.get(indicatorId);
    if (!allowed(id) || indicator?.type !== 'categorical' || !indicator.levels.includes('student')) return [];
    return model.students(id).filter(student => {
      const row = model.value(student.id, indicatorId);
      return allowed(student.id) && observed(row) && row.value === categoryId;
    });
  }
  function filteredStudents(id) {
    const settings = listSettings(id), words = normalizeSearch(settings.query).split(/\\s+/).filter(Boolean);
    const ids = settings.category ? new Set(studentsForCategory(id, settings.category.indicator, settings.category.value).map(s => s.id)) : null;
    return orderedStudents(id).filter(student => (!ids || ids.has(student.id)) && words.every(word => normalizeSearch(name(student) + ' ' + student.id).includes(word)));
  }
  function showCategoryList(id, indicator, value) {
    if (!allowed(id)) return;
    listOptions.set(\`\${waveIndex}:\${id}\`, { query: '', category: { indicator, value }, order: {key:'name',direction:1} });
    listPositions.delete(\`\${waveIndex}:\${id}\`);navigate(id, 'list');
  }
  function renderList(entity) {
    const sectionOrder = id => model.manifest.sections.find(section => section.id === id)?.order || 0;
    const settings = listSettings(entity.id), host = $('report');
    const columns = model.manifest.indicators.filter(ind => (ind.summary || ind.id === settings.category?.indicator) && ['scale', 'categorical'].includes(ind.type) && ind.levels.includes('student')).sort((a, b) => sectionOrder(a.section_id) - sectionOrder(b.section_id) || a.order - b.order);
    if (settings.order.key !== 'name' && !columns.some(column => column.id === settings.order.key)) settings.order = {key:'name',direction:1};
    if (settings.category) {
      const indicator = model.indicators.get(settings.category.indicator), option = indicator?.options?.find(o => o.id === settings.category.value);
      const note = el('div', 'list-selection');
      note.append(el('p', '', \`\${indicator?.label || ''}: \${option?.label || ''}\`),button('Quitar filtro de respuesta', () => { settings.category = null; listPositions.delete(\`\${waveIndex}:\${entity.id}\`);render();$('list-search')?.focus(); }, 'button quiet'));
      host.append(note);
    }
    const tools = el('div', 'list-tools'), searchField = el('div'), label = el('label', '', 'Buscar estudiante'), search = el('input');
    search.id = 'list-search'; search.type = 'search'; search.autocomplete = 'off'; search.spellcheck = false; search.placeholder = 'Nombre o código'; search.value = settings.query; label.htmlFor = search.id;
    const status = el('p', 'table-note');status.id = 'list-search-status';status.setAttribute('role', 'status');status.setAttribute('aria-live', 'polite');search.setAttribute('aria-describedby', status.id);
    const clear = button('Borrar búsqueda', () => { settings.query = '';search.value = '';update();search.focus(); }, 'button quiet');clear.id='list-search-clear';
    search.addEventListener('input', () => { settings.query = search.value;update(); });searchField.append(label, search);tools.append(searchField,clear);host.append(tools,status);
    const mobileSort = el('div', 'list-mobile-sort'), sortField = el('div'), sortLabel = el('label', '', 'Ordenar por'), sortSelect = el('select');
    sortSelect.id = 'list-sort';sortLabel.htmlFor = sortSelect.id;
    for (const column of [{id:'name',label:'Estudiante'},...columns]) {const option=verbatim(el('option','',column.label),column.id!=='name'&&!model.manifest.synthetic);option.value=column.id;sortSelect.append(option);}
    const sortDirection=button('',()=>{settings.order.direction*=-1;update();},'button quiet');sortDirection.id='list-sort-direction';
    sortSelect.addEventListener('change',()=>{settings.order={key:sortSelect.value,direction:1};update();});sortField.append(sortLabel,sortSelect);mobileSort.append(sortField,sortDirection);host.append(mobileSort);
    host.append(el('p', 'table-note', 'Abre un nombre para consultar su ficha. Las cifras muestran los valores originales.'));
    const wrap = el('div', 'table-wrap'); wrap.tabIndex = 0; wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', 'Lista de estudiantes, desplazable horizontalmente');
    const table = el('table', 'student-table'); table.append(el('caption', 'sr-only', \`Estudiantes de \${name(entity)} · \${model.manifest.period.label}\`));
    const thead = el('thead'); const header = el('tr');const sortHeaders=[];
    for (const column of [{ id: 'name', label: 'Estudiante' }, ...columns]) {
      const th = el('th'); th.scope = 'col';
      const sort = button('', () => { settings.order = { key: column.id, direction: settings.order.key === column.id ? -settings.order.direction : 1 };update();sort.focus(); }, '');
      if(column.id!=='name'&&!model.manifest.synthetic)verbatim(sort);sortHeaders.push({column,th,sort});th.append(sort);header.append(th);
    }
    thead.append(header); const tbody = el('tbody');
    const empty = el('p','empty','No hay estudiantes que coincidan. Borra la búsqueda o cambia el filtro.');
    function update() {
      const students=filteredStudents(entity.id);tbody.replaceChildren();
      const order=settings.order;
      status.textContent=\`\${students.length} de \${model.students(entity.id).filter(s=>allowed(s.id)).length} estudiantes\${settings.category?' · Lista filtrada':''}\`;
      clear.hidden=!settings.query;sortSelect.value=order.key;sortDirection.textContent=order.direction===1?'Ascendente ↑':'Descendente ↓';
      for (const {column,th,sort} of sortHeaders) {
        const active=order.key===column.id;th.setAttribute('aria-sort',active?(order.direction===1?'ascending':'descending'):'none');
        sort.textContent=\`\${column.label} \${active?(order.direction===1?'↑':'↓'):'↕'}\`;
      }
      for (const student of students) {
      const tr = el('tr'); const first = el('th'); first.scope = 'row'; const studentButton=button(name(student), () => { listParent = entity.id; navigate(student.id); }, 'student-name');studentButton.dataset.student=student.id;first.append(verbatim(studentButton)); tr.append(first);
      if(name(student)!==student.id)first.append(verbatim(el('small','student-code',student.id)));
      const studentPath=model.path(student.id),scopeIndex=studentPath.findIndex(part=>part.id===entity.id);
      const classContext=studentPath.slice(scopeIndex+1,-1).map(name).join(' · ');
      if(classContext)first.append(fromFile(el('small','student-class',classContext)));
      for (const indicator of columns) {
        const row = model.value(student.id, indicator.id); let text = statusText(row);
        if (observed(row)) text = indicator.type === 'categorical' ? indicator.options.find(option => option.id === row.value)?.label || row.value : isValue(row.raw_value) ? fmt(row.raw_value) : fmt(row.value);
        else if (indicator.type === 'scale' && row?.status === 'insufficient' && isValue(row.raw_value)) text = \`\${fmt(row.raw_value)} · Sin puntuación\`;
        const cell=verbatim(el('td', observed(row) ? '' : 'muted-value', text),observed(row) && indicator.type==='categorical' && !model.manifest.synthetic);cell.dataset.label=indicator.label;tr.append(cell);
      }
      tbody.append(tr);
      }
      empty.hidden=students.length>0;wrap.hidden=!students.length;
    }
    table.append(thead, tbody); wrap.append(table);host.append(wrap,empty);update();
    const compact=window.matchMedia?.('(max-width:650px)');
    const adapt=()=>{for(const {sort} of sortHeaders)sort.tabIndex=compact?.matches?-1:0;wrap.tabIndex=compact?.matches?-1:0;wrap.setAttribute('aria-label',compact?.matches?'Lista de estudiantes':'Lista de estudiantes, desplazable horizontalmente');};
    adapt();compact?.addEventListener('change',adapt);if(compact)cleanups.push(()=>compact.removeEventListener('change',adapt));
  }
  const steps = [
    ['Elige la perspectiva', 'Empieza por el centro y usa los selectores para consultar cursos, aulas y estudiantes. El ámbito y el periodo aparecen sobre el informe.'],
    ['Lee la respuesta y su contexto', 'Cada tarjeta muestra una pregunta, su resultado y las respuestas disponibles. Un cero es un valor; «No respondió» indica que falta esa respuesta.'],
    ['Consulta la lista de estudiantes', 'Pulsa un recuento de respuestas para abrir su lista, o entra en «Lista de estudiantes». Busca por nombre o código, ordena los resultados y abre una ficha. Al volver se conservan los filtros.'],
    ['Amplía la información', 'En «Ver más indicadores» encontrarás tarjetas adicionales, respuestas abiertas y la red. Busca textos, explora relaciones o abre otras fichas.'],
    ['Termina la consulta', '«Cerrar consulta» retira los datos y la contraseña de la aplicación. No se guardan valoraciones ni se envía información.']
  ];
  function moveGuide(step) { guideStep = step; renderGuide(); const title = $('guide').querySelector('h2'); if (title) { title.tabIndex = -1; title.focus(); } }
  $('guide-open').addEventListener('click', () => moveGuide(0));
  function renderGuide() {
    const root = $('guide'); root.replaceChildren(); root.hidden = guideStep < 0; if (guideStep < 0) return;
    const head = el('div', 'guide-head'); head.append(el('span', '', \`GUÍA BREVE · \${guideStep + 1} DE \${steps.length}\`), button('Salir', () => { guideStep = -1; renderGuide(); $('guide-open').focus(); }, 'button quiet'));
    const actions = el('div', 'guide-actions'); const prev = button('Anterior', () => moveGuide(guideStep - 1)); prev.disabled = guideStep === 0;
    const next = button(guideStep === steps.length - 1 ? 'Cerrar consulta' : 'Siguiente', () => { if (guideStep === steps.length - 1) close(); else moveGuide(guideStep + 1); }, 'button primary');
    const explanation = guideStep === 0 && accessRoots().length ? 'Empieza en el ámbito autorizado por tu contraseña. Usa los selectores para recorrer sus fichas. El ámbito y el periodo aparecen sobre el informe.' : steps[guideStep][1];
    actions.append(prev, next); root.append(head, el('h2', '', steps[guideStep][0]), el('p', '', explanation), actions);
    announce(\`Paso \${guideStep + 1}. \${steps[guideStep][0]}\`);
  }
  // DOVELA's in-memory preview has already decrypted/created its data. Blob
  // pages are not secure contexts in every browser, so no crypto is needed here.
  if (window.CLAVE_PREVIEW_PAYLOAD) {
    const payload = window.CLAVE_PREVIEW_PAYLOAD;
    delete window.CLAVE_PREVIEW_PAYLOAD;
    try {
      const result = ClaveData.createReport(payload);
      recipient = result.recipient || null; permissions = result.permissions || {export_pdf:false}; 
      waveModels = result.waves || [result]; waveIndex = 0; model = waveModels[0];
      entityId = accessRoots()[0] || [...model.entities.values()].find(item => !item.parent_id).id;
      $('welcome').hidden = true; $('workspace').hidden = false; $('close-query').hidden = false;
      render(); $('main').focus(); announce('Vista previa del informe.');
    } catch (error) {
      const failure=openingFailure(error,model?'render':'open');reset();showOpeningFailure(failure);
    }
  }

  if(window.ArcoDemoFlow?.active)window.ArcoDemoFlow.receive('clave',async payload=>{
    if(payload?.kind!=='demo-access'||!payload.package||typeof payload.password!=='string')throw Error('Falta el acceso de demostración.');
    await openReport(async()=>new TextEncoder().encode(JSON.stringify(payload.package)),payload.password);
    payload.password='';
    if(!model||model.manifest.synthetic!==true){reset();throw Error('No se ha podido abrir el informe simulado. Vuelve a DOVELA y crea el acceso de nuevo.');}
    announce('Tu contraseña de prueba se ha introducido automáticamente. Puedes explorar el informe.');
  });
  if(!previewMode){
    const showClassroom=()=>openReport(async()=>{
      if(!window.CLAVE_CLASSROOM_PACKAGE)await window.ArcoWebResources?.load('classroom-demo');
      return new TextEncoder().encode(JSON.stringify(window.CLAVE_CLASSROOM_PACKAGE)).buffer;
    },window.CLAVE_DEMO_PASSWORD,true);
    $('classroom-example').addEventListener('click',showClassroom);
    if(window.location?.hash==='#red-aula')showClassroom();
  }
  if(!previewMode&&Array.isArray(window.CLAVE_EXAMPLES)){
    const holder=$('example-choices');
    for(const example of window.CLAVE_EXAMPLES){
      const openExample=()=>openReport(async()=>{
        if(!example.package)await window.ArcoWebResources?.load('example-'+example.id);
        return new TextEncoder().encode(JSON.stringify(example.package||window.ARCO_DEMO_PACKAGES?.[example.id]));
      },example.password);
      const choice=button(example.title,openExample,'button secondary');choice.disabled=busy;holder.append(choice);
      if(location.hash==='#ejemplo-'+example.id)openExample();
    }
  }
})();
`],bootstrap:"window.CLAVE_PREVIEW_PAYLOAD=JSON.parse(document.getElementById('preview-payload').textContent);document.getElementById('preview-payload').remove();"};
