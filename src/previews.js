/* Saved Apple preview clip addresses, one per playable song.
   Produced by opening the live site with ?resolve (see README). Format: 'N|uuid|mzaf id' or a full URL.
   The trailing comment is the store track that was matched. */
const PREVIEWS = {
retro0:'221|6b02296a-84ee-1a14-57ba-66e61a92aa5a|5619456039155130909',//Pyar Hua Iqrar Hua~Manna Dey & Lata
retro1:'211|aaeedbb5-24ca-b8de-f7bd-8637b273926e|4330833412119835120',//Mera Joota Hai Japani~Mukesh
retro2:'211|0ff27669-d644-b208-8d8a-03168c5fe27f|243934518320695372',//Awara Hoon~Mukesh
retro3:'125|4bb35b0e-5883-b779-4518-e188e6c1b760|5674046737867657248',//Pyar Kiya To Darna Kya~Lata Mangeshkar
retro4:'221|8f528ee9-5254-6456-5665-bca842b03b40|7043251027746538112',//Lag Ja Gale Se Phir~Lata Mangeshkar
retro5:'221|8102d7e0-4d6d-30cf-35a8-683279aafa42|3287578611541593578',//Ajib Dastan Hai Yeh~Lata Mangeshkar
retro6:'211|5654c007-9841-59ea-fa98-7a0d4d03bb32|16729137844918132638',//Abhi Na Jao Chhod Kar~Asha Bhosle & Mo
retro7:'221|eb3ea59e-1a98-59b5-9c54-46bae404573a|15349140143253860380',//Baharo Phool Barsao~Mohd. Rafi
retro8:'211|384f9564-f4cf-fac8-b677-fedc4ae024a8|2604785627545434562',//Chaudhvin Ka Chand Ho~Mohd. Rafi
retro9:'211|fd8d9220-cbd8-8e31-0774-40113d125d79|5713656474480438865',//Likhe Jo Khat Tujhe~Mohd. Rafi
retro10:'221|ab98569d-870a-22a3-75fe-20d6edff407c|17642444591665641452',//Gulabi Ankhen~Mohd. Rafi
retro11:'211|969d0bee-8ec5-409d-c3c5-c554dc9d61f7|10616962161522025394',//Kya Hua Tera Vada~Sushma Shreshtha
retro12:'211|3c2ce53f-22eb-b2bd-1966-8815ecb2deae|12595695743352721605',//Aajkal Tere Mere Pyar Ke Charc~Suman Kalyanpur
retro13:'221|16d71ca6-49ce-17d9-7f14-9e674903d7c6|1482099792983307408',//Khoya Khoya Chand Khula Aasman~Mohd. Rafi
retro14:'211|6b8d2733-5c59-6ae4-092b-33022f007f18|811709300156606734',//Dard-E-Dil Dard-E-Jigar~Mohd. Rafi
retro15:'211|e6f88ad3-6f5e-ffbf-0e5a-ec544e2285a7|15904636086395268082',//Mere Sapnon Ki Rani~Kishore Kumar
retro16:'211|7958eb6f-6176-d61f-fc74-784a1344a910|4397804685168371744',//Roop Tera Mastana~Kishore Kumar
retro17:'211|a135e8bd-a2ab-dd2e-4ae0-5b3a470d2bbe|29543765089508045',//Zindagi Ek Safar Hai Suhana~Kishore Kumar
retro18:'211|6a18e7a2-7b8c-73df-af03-0a6c2f260048|4865175655096928001',//Yeh Sham Mastani~Kishore Kumar
retro19:'211|2f403843-2d56-85dc-98ef-a6ce6028f1c5|13221629816789875336',//Pyar Diwana Hota Hai~Kishore Kumar
retro20:'211|122fde2d-2f3f-dfac-2975-e255669c5cbe|1030054465783876957',//Chala Jata Hoon~Kishore Kumar
retro21:'221|73ed119d-4f77-7e5a-a12a-625453c431bc|14126741395245293091',//O Mere Dil Ke Chain~Kishore Kumar
retro22:'125|d5350ee3-81f0-2c0b-74b5-398df9487513|17160205623710179746',//Ek Ladki Bheegi Bhaagi Si~Kishore Kumar
retro23:'211|9a6b2063-8492-9a67-7d85-3c8fedcf425f|10296051997391143250',//Pal Pal Dil Ke Paas~Kishore Kumar
retro24:'116|4e0ba73f-634b-055a-d386-c76c423df114|1336325483526714497',//Mere Mehboob Qayamat Hogi~Kishore Kumar
retro25:'211|95761f33-02e6-d5f6-ae8b-78c16992930b|5942415746683803353',//Mere Samnewali Khidki Mein~Kishore Kumar
retro26:'211|bb8f46be-2683-65bc-d89e-1bd579b0d1d8|5105872815279144535',//Khaike Paan Banaras Wala~Kishore Kumar
retro27:'221|2e42e593-cb03-dac6-9f84-2e17acb80c28|18155450774098748959',//O Saathi Re (Male Vocals)~Kishore Kumar
retro28:'211|be43e04f-1157-8fd5-bfb1-47cdad8a2be8|9057650284896790101',//Aanewala Pal Janewala Hai~Kishore Kumar
retro29:'221|8a619840-3586-5d10-2139-6bacb105d518|1023121854368422478',//Rimjhim Gire Sawan (Duet)~Kishore Kumar
retro31:'221|c776337e-9c62-7161-0d3a-f635e5fa6d4d|12549596945226466325',//Bachna Ae Hasinon~Kishore Kumar
retro32:'211|81d1417a-4b3c-4a91-2bdf-e336850efdf8|14097565487097722892',//Om Shanti Om~Kishore Kumar
retro33:'211|6b8542db-7ddc-06a5-9f11-e4aa7c7670c2|11042277378209865969',//Neele Neele Ambar Par~Kalyanji-Anandji
retro35:'221|f69365cd-5fe8-f294-7615-f554c27df172|16052210344379290654',//Mehbooba Mehbooba~R.D. Burman
retro36:'221|5dea1a84-157a-5493-272c-e3c32ef20d46|14689399489944323640',//Jai Jai Shiv Shankar~Lata Mangeshkar
retro37:'211|22b0a12b-e5f6-a0db-237d-b348b2571187|8187641348057442453',//Tere Bina Zindagi Se~Lata Mangeshkar
retro38:'211|390baebc-a6b0-12a9-5308-ea176629a564|13436717276972113151',//Gaata Rahe Mera Dil~Lata Mangeshkar
retro39:'221|8e4e29a0-8b8e-1d1a-977f-caac6f433fd3|892980330104619851',//Aaj Phir Jeene Ki Tamanna Hai~Lata Mangeshkar
retro40:'211|c12337fe-9ed9-0794-edae-a83586131112|5370032917372526849',//Salame Ishq Meri Jaan~Lata Mangeshkar
retro41:'116|a5d396ae-6d7a-1f18-328b-accd8daca4ea|2195203505832293590',//Ek Pyar Ka Nagma Hai~Lata Mangeshkar
retro42:'211|e4f7a67a-651d-6c1c-b31a-9b05071c217d|15330262169340697589',//Kabhi Kabhi Mere Dil Mein (Duet)~Mukesh & Lata
retro43:'126|35eda1e7-ecb3-809e-4a20-d627e7f37599|15131402882763790674',//Dum Maro Dum~Asha Bhosle
retro44:'221|bb5499c4-ff38-ddce-949e-4e72acdff430|17540559888464380530',//Piya Tu Ab To Aaja~Asha Bhosle
retro45:'211|f7cdc13c-1c2c-8f2c-01aa-615c7475e79b|3099726714847927153',//Chura Liya Hai Tumne Jo Dil Ko~Asha Bhosle
retro46:'221|3662c5c3-1dd6-6519-2d05-ebb478239fd0|1416754246690287760',//Yeh Mera Dil Yaar Ka Diwana~Asha Bhosle
retro47:'211|32730631-87d0-63ed-2656-c27bca17c758|12346768891093600166',//In Ankhon Ki Masti~Asha Bhosle
retro48:'221|e2b6e01b-8fd1-27ae-1b58-8c07d86d1031|338252473862930250',//Dil Cheez Kya Hai~Asha Bhosle
retro49:'221|32cc0f78-4217-7e1a-a8b2-cbbbdef206db|8539831464345080760',//Aap Jaisa Koi~Nazia Hassan
retro50:'221|869039a9-6285-3f16-2122-446cba34549e|2631756343820639476',//I Am A Disco Dancer~Vijay Benedict
retro51:'221|77c43973-632e-49a3-6233-52558fa2a718|17879574312704752198',//Jimmy Jimmy Jimmy Aaja~Parvati Khan
retro52:'211|783f567a-6ed7-fb80-7ca9-ce22aba166db|2387072274158625008',//Hawa Hawai~Kavita Krishnamurthy
retro53:'125|36fafcd4-4c8c-8b8b-a622-2321c48a240b|114169601240427223',//Papa Kehte Hain~Udit Narayan
retro54:'211|22e2a451-6f8b-5b1d-ebc6-40f21cc10a0e|16495667600746822784',//Ae Mere Humsafar~Alka Yagnik
retro55:'221|5968c7e8-2e98-53d0-e8a5-3196fbf8d8b9|2611759637777809049',//Ek Do Teen Char~Alka Yagnik
retro56:'211|8fa36624-2060-f40e-2bbe-0393401f5bd0|17161254805143965715',//Dil Deewana (Female Vocals)~Lata Mangeshkar
retro58:'221|b4773cd7-d4da-2ce6-54aa-0aaedfe6406e|18218530271468865780',//Tujhse Naraz Nahin Zindagi~Anup Ghoshal
retro59:'211|d6af71d7-6415-b894-22ad-123f1ba23009|17615081285973860169',//Tum Itna Jo Muskura Rahe Ho~Jagjit Singh
y2k0:'221|11a22bec-25f4-29cc-6001-662911a83a6d|z489gcjct33m0',//Dheere Dheere Se Meri Zindagi~Anuradha Paudwal
y2k1:'211|3d76bcf5-1dc6-3995-54a8-b6f75fb0622c|z1xbp8qu87poxl',//Dekha Hai Pehli Baar~Alka Yagnik
y2k2:'221|44c0470f-549d-9f96-1b06-beea0bd4a117|z1vxr924jsljpp',//Pehla Nasha~Udit Narayan
y2k3:'211|63bcdfd1-a246-172d-77fd-b6e22eec2a0b|z359ludky15znl',//Saat Samundar Paar~Sadhana Sargam
y2k4:'221|42eff7ce-e57d-a1f2-c52a-bc93a17b59ba|z1pjlo8x9g1fl9',//Baazigar O Baazigar~Kumar Sanu
y2k5:'211|23ebe9ea-dbdb-58a1-d66b-0e1a3cca467b|z3mza3yqmkigtp',//Ye Kaali Kaali Aankhen~Kumar Sanu
y2k6:'211|1063230e-5126-c335-eeac-0082593c1681|z33ehyh2fshu7j',//Jaadu Teri Nazar~Udit Narayan
y2k7:'221|a87154c6-5d1b-037e-42cb-afd86f3a2e37|z1aeq1g8ewk2fb',//Ek Ladki Ko Dekha~Kumar Sanu
y2k8:'116|8ec4dec2-b19c-a775-e6ce-6c86fe63980f|z3hkothg0mird1',//Tu Cheez Badi Hai Mast~Udit Narayan
y2k9:'221|7de052c6-aafd-357a-e2ff-6cc2b3b3dc6c|z1vuxvq8n0t6mk',//Tip Tip Barsa Paani~Alka Yagnik
y2k10:'221|7938ed54-2977-1cc0-e1a4-74111266a780|z1ppx5bxjr6ml5',//Didi Tera Devar Deewana~Lata Mangeshkar
y2k11:'211|651b6d04-5181-8367-c187-914eb7266765|z30at4rjx1anas',//Chura Ke Dil Mera~Kumar Sanu
y2k12:'211|91ce54a6-5a37-07e0-97b0-ac73c814b31e|z20rrop3rlg2ho',//Tujhe Dekha To~Lata Mangeshkar
y2k13:'221|7efd5fd6-b4bc-0720-a4ba-16685b136d1e|z3ci8jeslekee7',//Mehndi Laga Ke Rakhna~Lata Mangeshkar
y2k14:'211|54e8b8ba-a120-18cf-d17e-04763ead0db5|z1fpxjyfm5hmpi',//Mere Khwabon Mein~Lata Mangeshkar
y2k15:'211|78010ae4-87cf-8148-859e-a81321e7800a|z1g4jkdth2o1vo',//Rangeela Re~Asha Bhosle
y2k16:'221|ee90d1cc-b5ce-dd27-ccaf-ebccdd3d605f|z2rrkvip0f3j8e',//Tanha Tanha Yahan Pe Jeena~Asha Bhosle
y2k17:'211|bdd608ab-57c0-5f21-7c04-cf1514db07cf|z2af68gvy6795q',//Tu Hi Re~Hariharan
y2k18:'211|5559452b-4f8f-e668-a9d1-527648cfaf12|zw1u4fm50vil4',//Raja Ko Rani Se~Udit Narayan
y2k19:'221|a7246ac8-939f-0766-7925-2052e31fba6c|z30nhawicr4xc9',//Pardesi Pardesi~Udit Narayan
y2k20:'221|b0e92f91-f855-f8e2-2bec-3a4f149f91d3|z3tw44cb1k1fur',//Sandese Aate Hai~Sonu Nigam
y2k21:'221|7388b690-f530-b639-6b10-757e27bacb90|z3u1mbareuz1nh',//Dil To Pagal Hai~Lata Mangeshkar
y2k22:'211|fb9ed0e6-998d-5d21-f0ad-21e39dd339a4|z2ukvk6txgq2ar',//Bholi Si Surat~Lata Mangeshkar
y2k23:'211|816ce721-3a37-0e57-3aa7-c3e180c4b38c|z28i17v8stoi3v',//Chaiyya Chaiyya~Sukhwinder Singh
y2k24:'221|ea657f6b-03f3-1d67-5706-dff03e6444cd|z2ccqx5r2s22u3',//Dil Se Re~A.R. Rahman
y2k25:'221|4b6a4764-afeb-37a0-7e7e-5610f66a3249|z2mz1jcqvcpxnb',//Kuch Kuch Hota Hai~Udit Narayan
y2k26:'211|e06fabdc-bd23-c2ce-abbb-1e150eb4539a|zypf3hgl9xds6',//Koi Mil Gaya~Jatin-Lalit
y2k27:'221|7fa37d2f-2ef9-fc60-de02-e87a503dbb1d|zokhqourg7idu',//Aati Kya Khandala~Aamir Khan
y2k29:'211|204b8838-5574-3142-f39a-fe55e8ac2e86|z1ggkr6t4qomrc',//Chand Chhupa Badal Mein~Udit Narayan
y2k30:'221|9f82799f-97b0-1165-b862-6b7cfc6857d2|z1ezaxwnpnwrey',//Nimbooda~Kavita Krishnamurthy
y2k32:'211|200110e0-8eb2-a7e2-33f6-f268e7505509|z2q62i6vzjgbgs',//Ek Pal Ka Jeena~Lucky Ali
y2k33:'211|fab78119-a64d-011b-7b12-86cec93956ff|z1aq8fxfqvolti',//Dil Chahta Hai~Shankar Mahadevan
y2k34:'221|a5176fc0-4344-52ee-2e62-fa364ab911e1|z36t52m2e5igdy',//Koi Kahe Kehta Rahe~Shankar Mahadevan
y2k35:'221|c16c734b-2562-a84e-04c8-c272373a3987|z1axac1ilex4bq',//Mitwa~A.R. Rahman
y2k36:'221|7e9de780-6a14-599e-9628-985e81071de9|z1885fx2fc8bx9',//Radha Kaise Na Jale~A.R. Rahman
y2k37:'221|f42a4573-fb69-35de-f613-452240ae2132|z1hmt0m27urqpo',//Bole Chudiyan~Amit Kumar
y2k38:'221|6f2ba694-ce02-553f-43f4-38e5d8c89343|z1llp7tswlm3b9',//Suraj Hua Maddham~Sandesh Shandilya
y2k39:'221|f2dc3d30-c133-b7db-b78f-235c1439f1f2|z79mxpll3u6sg',//Kal Ho Naa Ho~Shankar Ehsaan Loy
y2k40:'211|3538750b-7a10-f07c-e100-01190a54ddb4|zg6sxnlws8ssg',//Maahi Ve~Shankar Ehsaan Loy
y2k41:'211|0620007c-0784-e9a8-dd10-483885a6a9c5|z1k1yr2e4qv3r4',//Tere Naam~Udit Narayan
y2k42:'211|918e9612-96f2-2cbb-d3fa-edbc0ff53316|z2g5bjxeabknuc',//Main Hoon Na~Sonu Nigam
y2k43:'221|de8d0d16-40d8-efc0-a316-7b314d2d42be|z350sr2snwgd54',//Dhoom Machale~Sunidhi Chauhan
y2k45:'211|5d7c6266-dfb1-e097-15e4-91291cbb71d9|z1mmkhj864e5y1',//Tere Liye~Lata Mangeshkar
y2k46:'211|3cc29e80-2af8-35ab-30c3-b844adfacc68|z23pg9dfkhbzcl',//Kajra Re~Alisha Chinai
y2k47:'211|c5caa321-497e-84f9-6c69-1ac257f518df|z1hldie4sdal5m',//Woh Lamhe Woh Baatein~Roop Kumar Rathod
y2k49:'211|c952239c-4daa-bf7f-44d1-4300e7abb66a|z1lwunct2uo2zj',//Rang De Basanti~A.R. Rahman
y2k50:'221|1736e6e3-6fde-e06d-9f6d-45aef531559e|z2tvycmcsfrmiz',//Chand Sifarish~Kailash Kher
y2k51:'211|983ed045-1779-89f6-d872-66f3142b1569|z247yrb6kai7ia',//Beedi~Vishal Bhardwaj
y2k52:'211|fbf080e3-174a-a19b-b71e-0c31425f5b0d|z331ng7jnua3g5',//Crazy Kiya Re~Sunidhi Chauhan
y2k53:'211|236164d3-f330-d526-6045-d975a4be4a64|z3ldxpeoim495a',//Tere Bina~A.R. Rahman
y2k54:'221|64c932f0-4109-6760-2002-130797769cff|zqo3hiu2cg8ap',//Barso Re~A.R. Rahman
y2k55:'211|e739b870-54a1-8f33-57d5-3817108b8bd9|z3klfeh420450u',//Tum Se Hi~Pritam
y2k56:'211|041d09d7-a360-21c2-c4e3-a5378f0db855|z2pt5did9i2tmt',//Mauja Hi Mauja~Pritam
y2k58:'211|c932ec79-17ad-237f-9a65-e50dbfa278fe|z1b25yzrlpdabz',//Dard-E-Disco~Sukhwinder Singh
y2k59:'211|0ddbcf31-22d7-088e-c71f-1dd88a3dd8a2|z3hu9ddx9ngsmg',//Pehli Nazar Mein~Atif Aslam
y2k60:'221|befefddb-975d-555f-0eb0-b2eeac6387bd|zt8erm0xnyoly',//Kabhi Kabhi Aditi~Rashid Ali
y2k61:'221|073e9b86-f18f-f88a-8cf4-aa1173bbea4c|z7qm4cvzcdz8x',//Khuda Jaane~Vishal & Shekhar
y2k62:'211|7750565a-5489-d753-f201-1d8bf0a606e9|z3r0lt9itpo6k3',//Tujh Mein Rab Dikhta Hai~Roop Kumar Rathod
y2k63:'211|b45880d1-8f73-2281-aedb-384f28e5d76c|z12kh7pnx812au',//Desi Girl~Shankar Mahadevan
y2k64:'221|4df5c07a-53ff-8e08-5bf2-a102e0444f4d|zlwqrkk0ue0mo',//Zara Sa~KK
y2k65:'211|197e2a0a-f1ba-c2bd-cb7f-6e4ad84d20fa|z1kj7uk6lsbqxx',//Jai Ho~Sukhwinder Singh
y2k66:'211|a9067efd-0925-6087-71bd-11155c2d3289|z3bjqkjlg0zvjz',//Tu Jaane Na~Atif Aslam
naya0:'211|9a0b96eb-1bfc-c992-e7d2-44ae5e46ad6f|ztje8avvd3tlc',//Sheila Ki Jawani~Sunidhi Chauhan
naya1:'211|077cca47-522d-501f-e6a7-d92c19e1d78e|z16629e0pxtqu6',//Munni Badnaam~Mamta Sharma
naya2:'211|c6eae0d1-a50e-f795-5aa9-d922f494326b|z3b3o4ngnaykfm',//Tere Mast Mast Do Nain~Rahat Fateh Ali Khan
naya3:'211|a7014423-fbed-c623-aa04-41bc84215593|z2dufypo2s0po0',//Pee Loon~Pritam
naya4:'211|6384ed32-cf48-c2ef-e227-0be060b312ea|z12f6jfm48n1ja',//Senorita~Farhan Akhtar
naya6:'221|480fd20b-748e-32c4-6a56-65a9e9bfc55b|z38mdanf6jlwhe',//Saadda Haq~Mohit Chauhan
naya7:'221|ce725e63-6977-b281-3766-fff46d6e0c07|z1kprd1ke6tspx',//Kun Faya Kun~A.R. Rahman
naya8:'221|f704b00f-31b5-b310-2c24-0359d3049aa6|zjr989y5ggiq',//Subha Hone Na De~Pritam
naya9:'221|c7d8d1a5-6c24-0175-cfef-e5b5b836b70c|z2qpbneyl4rexh',//Abhi Mujh Mein Kahin~Sonu Nigam
naya10:'211|a39ed7ef-c701-852b-c3fe-1a272c2f628a|z1gqm6acjmrljo',//Chikni Chameli~Shreya Ghoshal
naya11:'221|8c0dd542-884d-423e-e7d9-f32f4fdc4219|z1sqry1vjlavdv',//Raabta~Pritam
naya12:'221|3fd66ae7-a98f-713f-8be3-519955617db3|z3plavur75m6x4',//Tum Hi Ho Bandhu~Pritam
naya13:'211|3a8c9b0b-2def-750a-f615-1555bf941edf|z3mwgir7ozop7h',//Tum Hi Ho~Mithoon
naya14:'221|69db5934-c0fc-5f4e-ca58-9a2b8b863927|z36m7fly78oq65',//Sunn Raha Hai~Ankit Tiwari
naya15:'211|88e2af36-3b58-3f34-32c3-d94d3086c8d5|z39kybj196vhkm',//Badtameez Dil~Pritam
naya16:'211|d3e7d290-b0bb-00b6-a4d9-311bab6e2363|z17hls4xdj7p6d',//Balam Pichkari~Pritam
naya17:'211|e2061998-6444-5c5b-5bfc-a149c55e2e2e|z27qhqzj7d45so',//Kabira~Pritam
naya18:'211|75276455-6751-e9d7-1187-b863a2ffefbc|zwrvrmx2z53vz',//Ilahi~Pritam
naya19:'221|8a97177d-e1b9-013f-e692-cc76aeaf5f66|z20xcyuiw38qir',//Lungi Dance~Yo Yo Honey Singh
naya20:'211|9d61f83f-aa69-c546-c815-3004b90164b3|zl0v5aptu9a62',//Nagada Sang Dhol~Sanjay Leela Bhansali
naya21:'221|c329ab60-a1e2-4938-6776-7c0495432a40|z1hqvgxzp1m2p5',//Galliyan~Ankit Tiwari
naya22:'221|a8a1a972-1d68-ab3c-bc12-a74a18be005f|z3trcc9ghboi6m',//Muskurane~Jeet Gannguli
naya23:'211|65063981-71d1-0ac9-27a8-3d5d4aaae812|z27hthfbqqu2u1',//Samjhawan~Jawad Ahmed
naya24:'221|04f2159c-f378-3323-d3a0-c055474ec688|z2dwcuonn1zrph',//London Thumakda~Labh Janjua
naya25:'221|5aea88a0-6745-8c45-0b15-8eddf4710733|za5yw049qqhin',//Jeena Jeena~Sachin-Jigar
naya26:'221|f3be66d2-7d04-a46a-5461-fca00fec1eac|z3358p9w9t0vzh',//Sooraj Dooba Hain~Arijit Singh
naya27:'211|89fa5a7b-fd32-1d3f-18d7-12a43e5ab745|z3enkmymy9n99m',//Chittiyaan Kalaiyaan~Kanika Kapoor
naya28:'221|0ab165c2-5461-139b-3361-43d39f4f7f77|z2wx7f9tgyheeg',//Gallan Goodiyaan~Yashita Sharma
naya29:'221|75a87dcc-5b69-795d-7dcc-27d1c728f31f|z3t6bytql8n69w',//Agar Tum Saath Ho~Alka Yagnik
naya30:'211|0a7cecfe-be6e-d602-b9f1-b61525c34c9a|zil3ftw7oqh2j',//Matargashti~Mohit Chauhan
naya31:'221|bf6e24d8-d4d5-1cac-adc6-4a0fc07e98da|z2zsaome5yk6ek',//Gerua~Pritam
naya32:'221|24520ebe-5089-37d7-1ce1-50844f94c285|z2hsd9jajgqe6c',//Malhari~Sanjay Leela Bhansali
naya33:'211|efe6b9d4-3318-19ff-01fa-5c51f2ffe9b9|zqui9io499tho',//Deewani Mastani~Sanjay Leela Bhansali
naya34:'211|d5f998a7-0090-ee2d-03f8-557ad6c5bf65|z309wks76z0kyo',//Channa Mereya~Pritam
naya35:'221|1c630b10-aa0e-a973-fc65-459b32cc672c|z104apymvplv5u',//Ae Dil Hai Mushkil (Title Track)~Pritam
naya36:'221|84b721f8-9a59-8f9c-b69b-3304eb4a3f2b|z288i4e3a9q6mu',//Bulleya~Pritam
naya37:'211|0b403e59-7e56-248f-9363-662fa5d4a6d8|z1jmdrh9yjyg31',//Kala Chashma~Amar Arshi
naya38:'221|744746c6-7f93-1786-6a87-ba7d96b483e3|z3g9h4it3wrihg',//Kar Gayi Chull~Badshah
naya39:'211|afd125f4-14ec-96db-f041-734b2be25ebf|z3egtiejsckg1a',//Nashe Si Chadh Gayi~Vishal & Shekhar
naya40:'221|dbaefc74-0d6c-ec3b-86c6-503e89eca2a1|z3e9togsbc5hy2',//Zaalima~Arijit Singh
naya41:'221|15d1a862-edcd-6a92-624a-2bbf0f7eff26|z1ifru8oxnn3wp',//Hawayein~Pritam
naya42:'211|7a38588e-aba5-a33e-d54e-451b03e1d85f|z3s6ayq2wdtcxf',//Dil Diyan Gallan~Atif Aslam
naya43:'211|89662d50-0049-193d-daf7-7965acd8aabf|zcepk5xo6c39p',//Swag Se Swagat~Vishal & Shekhar
naya44:'211|d9c94030-237c-1acf-4bff-a8ea8f9abaa8|zp80gimtsnugm',//Ghoomar~Shreya Ghoshal
naya45:'211|572e9654-399e-9244-df4b-6923cefc30d1|z22qs4hvxhr5zt',//Dilbar~Neha Kakkar
naya46:'221|9bc2116d-fd44-9db2-d6b8-e0a894ffad53|z20dg94q5m3c80',//Aankh Marey~Neha Kakkar
naya47:'211|e3211ebb-2b2f-8977-2300-bdc6760c94c3|z34r4r6sdwk8iv',//Zingaat~Ajay-Atul
naya48:'221|a1635896-5507-40f7-d6d4-bab46ff3dd67|z1442tj0oeremv',//Apna Time Aayega~Ranveer Singh
naya49:'211|93fb67c1-7de6-f062-21e0-ed4babc196a3|z1t9peblm00f5p',//Bekhayali~Sachet Tandon
naya50:'211|7ef34316-c0d1-4c3c-afc9-53716b8f3473|z2xddn7b4xw74u',//Tujhe Kitna Chahne Lage~Arijit Singh
naya51:'211|14d3523c-00d0-e1b8-231a-4bfaf4767eac|z2ha9vvmdiubs5',//Kaise Hua~Vishal Mishra
naya52:'211|d190958b-cb33-34b6-83d2-4d88b6ff1348|z1owdb8j0pc3v9',//Ghungroo~Arijit Singh
naya53:'211|9ff359d7-e726-3f02-84fd-6ef9db022bd5|z1nyiq9okvu7dt',//Ve Maahi~Arijit Singh
naya54:'221|acb07f04-23f8-45c3-7fe8-6dd3ebc62f2f|z1sweq980vao01',//Teri Mitti~Arko
naya55:'221|6908d60e-563f-5d07-9bb5-737c9d90b59d|z1ydms3dgm5vr9',//Shayad~Pritam
naya56:'221|990c381b-0530-8c0d-87a9-18b050b97f0a|z275oc0c5yt1hq',//Raataan Lambiyan~Tanishk Bagchi
naya57:'221|56659cff-c9d3-0c40-eca6-cdef3543b209|zax8uve8ub95s',//Ranjha~Jasleen Royal
naya58:'221|37aff08b-cdfd-ae7e-7f0a-251d07f342d0|zwpgr1b63yyom',//Param Sundari~A.R. Rahman
naya59:'211|384c5c8f-3ff8-e457-b2f7-3158ce108649|z2m4lzyz7ebfz5',//Kesariya~Pritam
naya60:'211|eb2761c7-d606-0912-dff0-2dc6b69974bd|zfdidwnz75dir',//Apna Bana Le~Arijit Singh
naya61:'221|be8045ce-1ce5-b099-fc9d-7141b1d3d6f2|z24mzens6988jc',//Jhoome Jo Pathaan~Vishal & Shekhar
naya62:'211|f8d5fb8e-ea86-4d56-32d4-28912d4623b9|z1o0jtq3ifsnoy',//Besharam Rang~Vishal & Shekhar
naya63:'221|55fb9c31-320a-5dba-0a3f-5e69552085a7|z2umne03txa2rq',//Chaleya~Anirudh Ravichander
naya64:'211|e985a098-31ea-cdc2-df0e-44bcec38340f|zlch68sideak3',//Tere Vaaste~Varun Jain
naya65:'221|93ba25e4-40f1-7a27-0045-382fbc9b5995|z2zer4bsxbl4rc',//What Jhumka~Pritam
naya66:'211|22f8f120-e3cb-31ed-2bf5-b217c1b17873|z3798sba5oksp0',//Tum Kya Mile~Pritam
naya67:'211|f9c4db6d-efa0-0b8b-c80a-046b06499f2b|znxl3pn8vy0rv',//Satranga~Arijit Singh
indie0:'211|e3d3d830-146c-fea0-b6cc-7dfd0f460393|z2ifatzhn8v1kb',//Made In India~Alisha Chinai
indie1:'211|260b2d21-8c57-d651-9fb2-5f720493dfc3|z3ky4ndd8snw94',//O Sanam~Lucky Ali
indie2:'221|39869542-52e8-85a9-18c1-d5ca04b8df92|zc34t42201o4o',//Dekha Hai Aise Bhi~Lucky Ali
indie3:'115|f2275a36-91ba-cdf2-18a0-04cc55467977|z8dnhguh8acab',//Gori Teri Aankhen~Lucky Ali
indie4:'221|27f065ce-a23f-4da5-0b47-7966d46a32c5|z1z0j58u85pfoo',//Kabhi Aisa Lagta Hai~Lucky Ali
indie5:'126|c91d443c-6729-17df-f8e6-05367c449f76|z2uo9oiknmep0j',//Maaeri~Palash Sen & Euphoria
indie6:'211|3b8ced3b-0749-0106-2430-dbe370426a5e|z278w8yfhdy05j',//Dhoom Pichuck~Palash Sen & Euphoria
indie7:'211|88828d0a-868f-097c-88e2-755c1938af57|z3eqa84mbcsw9w',//Yaaron~KK
indie9:'211|98e6a4c5-8eec-b3bf-8e79-ac1a280f4e09|z3v0itp2biylm5',//Tanha Dil Tanha Safar~Shaan
indie10:'125|9d73617e-b4c1-ed1a-005e-e58ecb4bc665|z3qoolt8h0vcqp',//Purani Jeans~Ali Haider
indie11:'211|39b79281-e174-1312-e727-27bacff75f35|z12kzaj7c5yf1z',//Dooba Dooba~Silk Route
indie12:'211|5e49272e-dc45-c081-62f3-a9648f1b4178|z23mpbdkoguga7',//Piya Basanti~Ustad Sultan Khan
indie14:'125|80dfa311-8d06-ddb0-4671-e3e1d4a06ea0|z34bdmg11950qq',//Bolo Ta Ra Ra~Daler Mehndi
indie15:'211|1afbce13-b83b-a883-4ad3-13867039b396|z112t23zl1o3tw',//Tunak Tunak Tun~Daler Mehndi
indie16:'221|f5f8ff7c-8a7b-a2ff-c8b2-05643b2cc81e|z27kn7i5eowntm',//Ab Mujhe Raat Din~Sonu Nigam
indie18:'211|3bd3a7f8-f672-2fff-797b-c39409cfc5a2|z1kv01kp4708ey',//Yaad Piya Ki Aane Lagi~Falguni Pathak
indie19:'211|f5239973-a125-ad42-6f7f-3dfc9dc1ce09|z1bkq5jfb6hse2',//Maine Payal Hai Chhankai~Falguni Pathak
indie20:'115|0ef4717d-9993-28f2-eca2-105d9fb1784a|z74api53uyjo5',//Sayonee~Junoon
indie21:'221|f1f86771-97d0-91a3-f619-659586af410c|z1uo4x8r35nl10',//Aadat~Jal
indie22:'221|54a14ce8-9162-6c5a-6ebd-51a2eb507dc5|z2laxdt5x92i2p',//Tera Chehra~Adnan Sami
indie23:'211|fc74530e-1d59-cfc5-7e8a-68ba8edba275|z2rirmq80ie3bx',//Lift Karadey~Adnan Sami
indie24:'211|562953a8-cd12-5ea7-fd3d-d11cae02bbc6|z1qi3g3e3pqkv9',//Kabhi To Nazar Milao~Adnan Sami
indie25:'115|11705ab5-525e-7c3d-5754-f9cd4f543a99|z2agt2x1ojwlir',//Kya Soorat Hai~Bombay Vikings
indie26:'211|29000c93-d50a-caf7-89ed-308a20f1b1e4|zh6ku1ht4wjgr',//Leja Leja~Ustad Sultan Khan
indie27:'211|7a8efee3-38af-3fb8-cdbe-7d3aee1e2987|z3dc98ub8y84ta',//Saiyyan~Kailash Kher
indie28:'221|94d9d186-cfb0-599a-420a-13193c18db29|z1qf0mnwd7ckg9',//Teri Deewani~Kailash Kher
indie29:'211|08a273a3-6cd2-b948-3853-18ff06fda147|z9oc06dczk9g1',//Tum To Thehre Pardesi~Altaf Raja
indie31:'221|f4da3071-a5dd-cc16-9824-da7535d4c363|zn8zupigt8fga',//Disco Deewane~Nazia Hassan
indie32:'211|9c7cf97e-5b48-26fc-8629-63008e74bd43|z2f1d1yi303kc0',//Hawa Hawa~Hassan Jahangir
indie33:'221|26e79a78-c905-f769-e233-07d942d16058|z2kzac5rgoiw5a',//Afreen Afreen~Nusrat Fateh Ali Khan
indie35:'115|6dd5204d-86b7-3fc1-3d9f-c5d3af18a636|zfq9zdqvh61x2',//Chandi Jaisa Rang~Pankaj Udhas
indie37:'221|ce830727-a325-cab7-f0f4-b24dba692c4a|z1q8pzcd29oibs',//Tune Mere Jana~Gajendra Verma
indie38:'221|1fbab126-fda7-e7ab-0e03-c4cf9cbfbd22|z89h9uhb204gx',//Tera Ghata~Gajendra Verma
indie39:'211|78def50a-3ee9-8c97-fb22-8a4822a429c0|z3rbgsbu0jb6sf',//Brown Rang~Yo Yo Honey Singh
indie40:'211|2d587d46-ec00-5586-9507-cbbe2a92b70b|z3ucv816bttdhf',//Blue Eyes~Yo Yo Honey Singh
indie41:'211|2f04cbda-7b81-aa5f-f180-3745d6cc9bbd|z2eyyuelwsb6dt',//Desi Kalakaar~Yo Yo Honey Singh
indie42:'211|fc4cf2b3-788a-52f9-bce3-2e6db0698cc3|z2yy6wvdm1ms17',//Dj Waley Babu~Badshah
indie43:'211|e807f695-524d-fe64-8214-0377dde7a952|z2kgzjz5rlfham',//Genda Phool~Badshah
indie44:'221|a384148e-fa55-3d79-a211-32707d2098e2|z1hrzc7v47q362',//Paani Paani~Badshah
indie45:'221|75c9b813-3a73-7500-e5f2-817252959651|zdrw6iexgf3h6',//Mere Gully Mein~DIVINE
indie46:'211|2188cd88-bde4-5958-5d8c-1d366eb5930e|z100gl5wswx90j',//Mirchi~DIVINE
indie47:'211|85ce4ea4-6d7c-77e7-04b4-6e530c1f103a|zdvzc6o5xo3u2',//Machayenge~Emiway Bantai
indie48:'115|41ed9517-5e36-7e2e-b159-6f9fa9e44f20|z2a1r461sw0n1b',//Main Rahoon Ya Na Rahoon~Armaan Malik
indie49:'211|82a77557-9770-fd37-bc25-09f8dd8491f1|z267pm1iffcs2',//Tera Zikr~Darshan Raval
indie50:'221|83533fc0-6b3f-15fe-afd1-55e880e48148|z2l26yzpd4p989',//Vaaste~Dhvani Bhanushali
indie51:'221|f1ef37ae-4abb-83a7-0e47-95b00525e97c|zt64k3uwexlld',//Filhall~B. Praak
indie52:'211|69d052e5-fee0-0225-6a94-89d997dca638|z1oxdlvadtuaf5',//Lut Gaye~Jubin Nautiyal
indie53:'221|20a30fea-e620-8d75-384d-2e06daed5943|z2t4f0i9fm0p78',//Udd Gaye~Ritviz
indie54:'211|b6eec5bd-0a00-9498-ae6b-78c0a0bab193|z2ze0h4r7d4zyg',//Liggi~Ritviz
indie55:'211|c6347fe4-d2a8-bf5e-2ca5-7438cce63f93|z4g3waab3lr66',//Kasoor~Prateek Kuhad
indie56:'211|de84d517-ca82-fcc6-528e-2397c866d31c|z38s8mitu3olrf',//Baarishein~Anuv Jain
indie57:'211|71417297-3022-6453-4932-6bdb30ec0abb|z3r4wwg8fid0em',//Alag Aasmaan~Anuv Jain
indie58:'221|315d5836-7db4-90fa-96c7-36fa4f3ceb96|z5s58ylq2wyfm',//Husn~Anuv Jain
indie59:'211|b8f0ecd5-79e2-dc95-f4ab-b4fdda3ab02d|z1zsouez7pnqrr',//Jo Tum Mere Ho~Anuv Jain
indie60:'211|54eb2491-8858-bcbe-efe4-0c74ffd60dd0|z11b3hye6wnxa0',//Choo Lo~The Local Train
indie61:'211|1a6758bc-4a21-66f0-53eb-251a8fe02823|z1nj6lf8btxmnd',//Tu Aake Dekhle~King
indie62:'221|49c8c0eb-6a72-d639-02d2-d55fa0034b89|z1dtbskhk340tu',//Maan Meri Jaan~King
indie63:'221|149bac62-12f1-2f55-a742-f38429b94c83|z3mvam1grhrmf5',//Heeriye~Jasleen Royal
indie64:'221|66b924d3-43d2-7a22-a3c2-d0dde2a7f779|z2pqomwovcg06w',//Chaand Baaliyan~Aditya A
indie65:'221|29c0e41a-86b4-cef2-fb3c-e8ca9c7a015c|zv9sej0tedt6x',//Kahani Suno 2.0~Kaifi Khalil
indie66:'211|59153c98-ebe7-6207-cade-004b45f2c20e|z27pvt9inw1x1n',//Sahiba~Aditya Rikhari
retro34:'221|0879fea5-92a0-b1a6-df12-4b299637cbc6|z1wz9vmvcs2qhl',//Yeh Dosti Hum Nahin~Kishore Kumar
retro57:'211|ed1b36ca-1668-8812-5559-aa4631835486|zzqwou1tbo7vg',//Hothon Se Chhu Lo Tum~Jagjit Singh
y2k28:'211|215947ae-3aaf-d8ea-7461-b82c18bc8b35|z2053izaqywau9',//Taal Se Taal~Alka Yagnik
y2k31:'211|2875a8f1-cfec-415c-b792-8221ef7bd27d|z37dx2hefbwf4b',//Kaho Naa Pyar Hai, Pt. 2~Udit Narayan
y2k44:'221|a22c5271-8f59-7dc5-e61e-8b98c7cfcea6|ze6j73sfj681e',//Bheegey Hont~Kunal Ganjawala
y2k48:'221|28f9ca23-8889-a1c7-8230-1def8c8c750c|z1nyo8fru6h4g0',//Aashiq Banaya Aapne~Himesh Reshammiya
y2k57:'211|b3853a4c-fd96-2931-e0c6-9d7fe3df820a|z3hmo1gpchy7jc',//Ajab Si~KK
naya68:'221|7aaefd06-7082-9f9e-e0b4-6cc37bdbf3e0|z2w1vy8s3hr2r4',//O Maahi~Pritam
naya69:'221|348d6342-2c35-bf31-8131-2c8b3cfe3c09|z38t3zjwn0sxhh',//Tauba Tauba~Karan Aujla
naya70:'221|71535490-31fe-a429-8113-4dbded06dd4d|z2lj8slru8gltg',//Aaj Ki Raat~Madhubanti Bagchi
naya71:'211|0e5fa4f9-c67b-31f1-1d1e-4c3e0f86e233|z36teuzpzzt5py',//Sajni~Arijit Singh
punjabi0:'211|38d57a99-39fc-e901-7c45-fa6260ec83c1|z1pezb6exnj03p',//Lover~Diljit Dosanjh
punjabi1:'221|38124195-4bd9-1fc7-fe40-f793ee38d163|z34q6rm3brepfk',//Born to Shine~Diljit Dosanjh
punjabi2:'221|ba5c5769-536b-1884-dfbf-5930cab13332|z1muf0uflqmf22',//G.O.A.T.~Diljit Dosanjh
punjabi3:'221|96c4ded2-f00d-ff2a-4c2e-2e00548d4882|z1ztsw2ptmihf2',//Do You Know~Diljit Dosanjh
punjabi4:'211|241f5168-762b-7706-bcc2-135ed487d725|z396eys5s1l76u',//Proper Patola~Diljit Dosanjh
punjabi5:'211|56c519e4-d253-0ed4-4c6a-ca880bf39459|z3uhonl0i1l86b',//5 Taara~Diljit Dosanjh
punjabi6:'211|618305fa-7e9b-12fc-f0e6-698d6eba6ca6|zzkyjb85yzrgu',//Laembadgini~Diljit Dosanjh
punjabi7:'211|977469be-a9d5-35a7-80ad-ebe12a799ccc|z6451sup4e6ef',//Brown Munde~AP Dhillon
punjabi8:'221|e884c82f-7136-54d8-6754-6b45c6968f29|z2h3bkcn7bk4ot',//Excuses~AP Dhillon
punjabi9:'221|41c34d2f-5a4b-93c6-2fed-2065a69f3fb9|z2ojorwi5coy32',//Insane~AP Dhillon
punjabi10:'211|fb36c1f3-e74a-9ca7-c1c5-82146c2ab64f|z1799ufftt4kk4',//Summer High~AP Dhillon
punjabi11:'211|ff825a62-0478-4166-34a7-fe1b4aa1aad9|z2x2ir45cphn6h',//With You~AP Dhillon
punjabi12:'221|ce53c38d-ed08-7aa7-b086-a11e4c1576ef|z202tdcnuwqx1m',//Softly~Karan Aujla
punjabi13:'221|de8ad640-b63a-4c66-7fe2-bd554b603890|z1prd9671gpjlz',//On Top~Karan Aujla
punjabi14:'211|0008c7dc-841d-dbb0-0b4d-ac549e215340|z1helmru0hq4s8',//Chitta Kurta~Karan Aujla
punjabi16:'211|cf6fb600-051d-66f2-4acb-df0259000b60|z2rr3lsj2cmehr',//So High~Sidhu Moose Wala
punjabi17:'211|48085420-f785-c5fc-81d1-9dc216ac9bfd|z1d3szr5r01n75',//295~Sidhu Moose Wala
punjabi18:'221|7350a22e-c82f-5f73-a5ab-f6ebfaeb740b|z3dpa1le3c4252',//Same Beef~Bohemia
punjabi19:'211|f9dbbefa-0600-ad3f-6a71-32d17c9e7040|z19hls3lxiczbo',//The Last Ride~Sidhu Moose Wala
punjabi20:'221|f3879c71-7f85-16c4-356b-4e9212b622bc|z2e6x78plu1yzk',//Legend~Sidhu Moose Wala
punjabi21:'211|6975f271-0109-ce08-2578-863a40ff0fa9|z3ogf3c0xqhtt3',//Jatt Da Muqabala~Sidhu Moose Wala
punjabi22:'125|fd1b3e9d-e52b-4655-d7a0-aeeb76a7ff19|z3suzkqs2ijp3u',//High Rated Gabru~Guru Randhawa
punjabi23:'211|cdb787cb-edaf-917b-541c-74730d330d2e|z2juam8fqz0ka3',//Lahore~Guru Randhawa
punjabi24:'221|aeb50bed-e51e-1d41-9d96-620f15a98520|z1twa5369h25be',//Suit~Guru Randhawa
punjabi25:'211|16e4d204-f7b1-7307-77b0-49819b00a576|z1ddpe9aoewge4',//Patola~Guru Randhawa
punjabi26:'115|3f4d3567-6b26-7fde-8faf-534d348f18dc|z3f1u5q63wcpzv',//Ishq Tera~Guru Randhawa
punjabi27:'211|0cf5f4fd-df54-d64c-da79-d39d3f4bf0c7|z1dayresy2qi2p',//Backbone~Harrdy Sandhu
punjabi28:'221|a40b97a5-d7fb-00f9-d1f5-a7cef3f0aa09|z1argyt8jd9o0',//Naah~Harrdy Sandhu
punjabi29:'221|24795fb1-47dd-797c-4117-c2f9944e2da7|z2ieszncz7m07i',//Kya Baat Ay~Harrdy Sandhu
punjabi30:'211|ed2f02b5-611a-f54d-14f5-d0d7c5ee3ee2|z2ktvjc77pizdk',//Bijlee Bijlee~Harrdy Sandhu
punjabi31:'221|fd20c9ea-7d75-30ff-e495-fbb863444994|z2gowyftcwz5iy',//Titliaan~Afsana Khan
punjabi32:'211|1344f9e2-0af2-4b77-e5dc-f394a656b369|z3u5y19vahah18',//Lamberghini~The Doorbeen
punjabi33:'221|71a476ea-b063-8486-8640-90faa978c35f|zai1boouwbdp2',//Daru Badnaam~Param Singh
punjabi35:'211|f54460ff-fd9a-8ba5-9b96-c125671653d0|z24pc6scoxvar9',//No Love~Shubh
punjabi36:'221|5fe98aa5-660a-2f91-b53d-558fdb9ef50b|z18eq1us2bkt7s',//Cheques~Shubh
punjabi38:'211|b6a09736-5312-7636-f177-661cfc3adf67|z2ht7nnae90by1',//Baller~Shubh
punjabi39:'125|4f288e45-944b-0658-53b6-7db53739d6a0|zis3u23hegj8u',//Qismat~Ammy Virk
punjabi40:'221|16479bc2-a34a-0b72-7488-a2261d3eacbb|z1bwhxtkmgyrfj',//Laung Laachi~Mannat Noor
punjabi41:'221|c9c88c60-6a30-7152-13de-900c2582a828|z2z76147l3hsdf',//Mann Bharrya~B. Praak
punjabi42:'125|a6e1c318-b724-fe71-3259-3566566e27b7|z14t6yd96fcfns',//Nikle Currant~Jassie Gill
punjabi43:'221|0194cc3f-7622-0d35-4e72-ca32ad73bfcd|z3p7imwn7qzpok',//Bapu Zimidar~Jassie Gill
punjabi44:'221|afc58751-93ed-16df-1c04-c2f996f8f633|zojulx608d2ks',//Guitar Sikhda~Jassie Gill
punjabi45:'211|c5b75f3d-849f-7f3f-937a-d99067d021b1|z1ro3gxa4rt0j7',//Prada~Jass Manak
punjabi46:'221|7f93abe1-3f14-4363-2797-45b0d66684db|z3epry0irp8yqv',//Lehanga~Jass Manak
punjabi47:'221|81938954-855b-24b2-41fd-0ff88f2824eb|z1unwz5w8w5q66',//Coka~Sukh-E Muzical Doctorz
punjabi48:'221|d0475509-63fd-3ce6-aa5e-334c63bb34b0|z2pirhh73o3bul',//All Black~Raftaar
punjabi50:'125|e617e593-ae3c-4745-6dec-1bea580eedce|z1pha8lj9yszy3',//Wakhra Swag~Navv Inder
punjabi51:'211|d46ee37a-a315-4364-e4a4-2e83b1d17671|zdxrmapj5s2n',//3 Peg~Sharry Maan
punjabi52:'211|46bf6d24-4c67-44da-3790-f52ff5a4cae6|z1564h157r6pe9',//Sakhiyaan~Maninder Buttar
punjabi53:'221|9dd5d62b-d767-5eba-7057-b58afaeeb747|zdo0onvzigiov',//Diamond~Gurnam Bhullar
punjabi54:'221|6b1992bc-5393-92c3-13a7-f62909e36af1|z3tb9a22vvmi57',//Udaarian~Satinder Sartaaj
hiphop0:'221|86da908b-9c5c-57c9-d968-d93e4d6db0da|z33jkpqtwjytp1',//Jungli Sher~DIVINE
hiphop1:'221|fdc403a6-f4f0-8efc-4161-c11bfd424c8f|z2lvpi7zkm1s5m',//Farak~DIVINE
hiphop2:'221|3f224a77-6500-b898-d6ad-942a21d5ce61|z28vug1p3pbas9',//Kohinoor~DIVINE
hiphop3:'221|b28f1e90-069c-d7f6-e99e-74617467846e|z1ycp2kkzvy5sy',//Chal Bombay~DIVINE
hiphop4:'221|3930831a-1421-fa91-14dd-d99dab3c2f45|z3rhfnyl6h617l',//Punya Paap~DIVINE
hiphop6:'221|ee871a04-807f-de11-fc2c-7470206f5289|z18pq3otoexi5x',//Azadi~Dub Sharma & DIVINE
hiphop7:'221|8a618261-11f0-bd4b-d31a-5d6e9e953e51|z16ynsbpaf0u7e',//Sher Aaya Sher~DIVINE
hiphop8:'211|161e8d40-7711-90d1-52e4-b18057219471|z2lxy9f2a1pisc',//Asli Hip Hop~Ranveer Singh
hiphop9:'211|06f08682-88e3-188a-42ea-2c3d24b7f62f|zgk6co6wivmxb',//Doori~Ranveer Singh
hiphop11:'211|5c8f4bfa-e3cc-4aae-ccd3-7718791b2d8d|z31rwwa3cp1cf3',//City Slums~Raja Kumari
hiphop12:'116|48da0f1b-97d5-d824-38ac-ed9e86297498|z1i2egf7am0grd',//Firse Machayenge~Emiway Bantai
hiphop14:'221|ff442e3a-8cc2-6d53-1b82-908320697c8e|z247y4jm6qsl5j',//Company~Emiway Bantai
hiphop15:'124|26b79a68-74ba-ee4a-16b8-1fc432a7fad9|z3b3kcm3l0luh4',//Aur Bantai~Emiway Bantai
hiphop16:'211|25fef4a3-0101-ea6e-c99c-ac343f71bd73|zhoa37qvg1fmq',//Swag Mera Desi~Raftaar
hiphop17:'125|b0f3bf50-9d09-4967-eb9b-31cd9c98789c|z1vodhhg8ifph3',//Baby Marvake Maanegi~Raftaar
hiphop18:'211|a3db60ad-1f9a-7b44-88d8-71004f6f9d72|z2dzjojqg3j3ky',//Sheikh Chilli~Raftaar
hiphop23:'211|7bd5e9b5-fad5-bd9d-5fb0-85a1d7bc2dd1|z2kcq32ao6diww',//Namastute~Seedhe Maut
hiphop26:'221|82c2300d-f9ba-7293-e399-fdff3c6c84f5|z3e4v9nygpqn28',//Joota Japani~KR$NA
hiphop27:'211|808b4bbe-5467-e8cd-19e1-b0ccab081e6e|z2d08e5musvwjn',//Mercy~Badshah
hiphop28:'221|872d403e-a68e-0f7d-97ac-271315cebd97|z1d8v07m0p9k1z',//She Move It Like~Badshah
hiphop29:'221|c81400a9-6a82-a041-0803-e8dbb3beec3c|z39y6u8nyp7lwh',//Jugnu~Badshah
hiphop30:'221|b359f871-b61f-99cd-ed47-dfae4342f8a3|z2h0abuqy3jmfn',//Baawla~Badshah
hiphop31:'211|b77f9661-804c-3da3-6c64-e652b90ed705|z9a4qejgm4vqp',//Dheere Dheere~Yo Yo Honey Singh
hiphop32:'221|c8f5b656-46d9-1370-76a4-d4aa07fc3ecd|zc2gqvy8osf61',//Love Dose~Yo Yo Honey Singh
hiphop33:'221|a5b05501-75de-f7fb-da48-1cc2b46d9f10|z1dyky9eqto381',//Angreji Beat~Yo Yo Honey Singh
hiphop34:'221|bc18bd4b-bafc-f513-5b1f-70ecb3267e80|z2lr052xo0d8yt',//High Heels~Jaz Dhami
hiphop35:'221|58d95fc7-f4c5-3916-f2e2-4d865108af98|z2a6ltikjsnyux',//Dope Shope~Yo Yo Honey Singh
hiphop36:'115|1919bf1c-fa07-f104-9db3-89a10cd580fa|z3sv2rs88z5pqx',//Chaar Botal Vodka~Yo Yo Honey Singh
hiphop37:'221|289c1bcb-9efa-3791-eec5-c2f979611dde|z123k053ep6tod',//Kalaastar~Yo Yo Honey Singh
hiphop39:'211|8ee0eb54-bc4d-705e-8a43-942d09596c42|z1gs80bhux46i7',//OOPS~King
hiphop40:'221|53711abb-979b-949a-682d-c3c351030c4a|z1o9qx7ininnxc',//Loser~Dino James
};
