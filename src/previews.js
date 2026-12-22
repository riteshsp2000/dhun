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
/*Y2K*/
/*NAYA*/
/*INDIE*/
};
