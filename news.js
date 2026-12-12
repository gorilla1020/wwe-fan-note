// ---- ニュース（公式発表・本人発言・報道・噂） ----
// d: 記事が出た日 "YYYY-MM-DD"（米国の日付）。2026年の分は「知識はここまで」より後だと中身を折りたたむ。
// k: off=公式発表 / self=本人発言 / rep=報道（専門メディアが取材として報じたもの） / rum=噂（未確認。いわゆるダートシートの情報も含む）
// t: 見出し。ぱっと見で結果や筋書きが分からない書き方にする（Xのティーザーと同じ考え方）
// b: 本文。元記事を写さず、自分の言葉で短く要約する。直接の引用は15語以内の一言だけ
// tags: 話題（絞り込みのチップになる） / who: 関係する選手（英語名。選手ページにつながる）
// src: [[媒体名（元の情報源）, URL]] / res: 噂の答え合わせ open=未確定 hit=当たり miss=外れ part=一部当たり、rn: 答え合わせのメモ
// safe: 1 にすると「知識はここまで」より後でも折りたたまない（会場・日程など、筋書きに関係しない話だけ）
const NEWS = [
{id:"n-wm43-announce", d:"2025-09-12", k:"off", t:"レッスルマニア43の開催地はサウジアラビアのリヤド",
 b:"WWEが記者会見で、2027年のレッスルマニア43をサウジアラビアのリヤドで開くと発表。トリプルHとサウジ側のトゥルキ・アルシャイフ氏が登壇した。北米の外で開かれる初めてのレッスルマニアになる。会見ではアンダーテイカーやショーン・マイケルズも顔を見せた。",
 tags:["レッスルマニア43","大会・日程"], who:["Triple H","The Undertaker","Shawn Michaels"],
 src:[["CBS Sports","https://www.cbssports.com/wwe/news/wwe-wrestlemania-43-location-landmark-event-set-to-take-place-in-saudi-arabia-in-2027"],["Wikipedia（英語）","https://en.wikipedia.org/wiki/WrestleMania_43"]]},

{id:"n-rock-raffi", d:"2026-01-21", k:"self", t:"ザ・ロック、サウジでのレッスルマニアに含みを持たせる",
 b:"ザ・ロック本人がインタビュー番組「Raffi Talks」で、サウジで開かれるレッスルマニアについて質問され、大会にもサウジにもワクワクしていると話した。話し合いについては「いい感じだ」とだけ答え、出場するかどうかは明言しなかった。",
 tags:["レッスルマニア43","ザ・ロック"], who:["The Rock"],
 src:[["Solowrestling（Raffi Talksでの発言を紹介）","https://solowrestling.com/us/new/146872-the-rock-leaves-the-door-open-for-wrestlemania-43-in-saudi-arabia"]]},

{id:"n-wm43-date", d:"2026-04-23", k:"rum", t:"レッスルマニア43の日程、狙いは3月末か4月中旬か",
 b:"レスルボーツ（WrestleVotes）によると、WWEは2027年3月27日の週末を狙っていて、4月10日の週末も候補。1夜開催に戻す案もあるが、放送するESPNは2夜開催を望んでいるとファイトフルが伝えた。NXTのスタンド・アンド・デリバーは、サウジでは開かない見込みという。",
 tags:["レッスルマニア43","大会・日程"], who:[],
 src:[["WrestleVotes Radio／Fightful Select（Wrestling Incが紹介）","https://www.wrestlinginc.com/2155566/wwe-wrestlemania-43-nxt-stand-deliver-2027/"]],
 res:"open", rn:"10月中旬の時点で、WWEは日程を正式に発表していない。"},

{id:"n-rock-backup", d:"2026-06-02", k:"rum", t:"ザ・ロックが出ない場合の「代わりの大一番」の噂",
 b:"YouTuberのセルフ・メイド・プロが、WWE内部の人から聞いた話として「ザ・ロックがレッスルマニアに出ないなら、ローマン・レインズ対オバ・フェミを考えている」と話した。本人も、まだ決まっていないことが多いと付け加えている。",
 tags:["レッスルマニア43","ザ・ロック"], who:["The Rock","Roman Reigns","Oba Femi"],
 src:[["Self Made Pro（SEScoopsが紹介）","https://www.sescoops.com/article/wwe-backup-plan-wrestlemania-43-the-rock"]],
 res:"open", rn:""},

{id:"n-wm43-london-raw", d:"2026-06-25", k:"rum", t:"レッスルマニア43直前のRAWはロンドンから？",
 b:"レッスルマニア直前（いわゆるゴーホーム）のRAWを、ロンドンのO2アリーナで開くのではないか、という話がロッカールームで出ているとレスルボーツが伝えた。あくまで選手たちの間の予想という扱い。サウジ開催で本場ロンドンが外れたことへの、ファンの不満を受けた話とも読める。",
 tags:["レッスルマニア43","大会・日程"], who:[],
 src:[["WrestleVotes Radio／Fightful Select（Fightfulが紹介）","https://www.fightful.com/?p=312842"]],
 res:"open", rn:""},

{id:"n-ss2026", d:"2026-07-13", k:"off", t:"サバイバー・シリーズ2026は11月28日、ヒューストンの野球場で",
 b:"WWEが、サバイバー・シリーズ：ウォーゲームズ2026を11月28日（土）に、テキサス州ヒューストンのダイキン・パーク（アストロズの本拠地）で開くと発表した。",
 tags:["大会・日程"], who:[],
 src:[["SEScoops","https://www.sescoops.com/article/wwe-survivor-series-2026-houston-daikin-park"],["WWE公式","https://www.wwe.com/shows/survivor-series-wargames/2026"]], safe:1},

{id:"n-rumble2027", d:"2026-08-04", k:"off", t:"ロイヤルランブル2027はアリゾナのスタジアムで",
 b:"WWEの親会社TKOとアリゾナ州の団体との提携発表の場で、UFCのダナ・ホワイト代表が、2027年2月のロイヤルランブルをアリゾナ州グレンデールのステート・ファーム・スタジアム（NFLカーディナルスの本拠地）で開くと明かした。正確な日付はまだ出ていない。",
 tags:["大会・日程"], who:[],
 src:[["SEScoops","https://www.sescoops.com/article/wwe-royal-rumble-2027-location-venue-revealed"],["Fightful","https://www.fightful.com/wrestling-news/dana-white-confirms-wwe-royal-rumble-2027-will-be-held-in-arizona"]], safe:1},

{id:"n-rock-meltzer", d:"2026-08-25", k:"rep", t:"ザ・ロックの試合は難しい？撮影スケジュールとの兼ね合い",
 b:"デイブ・メルツァーによると、サウジ側はザ・ロックにぜひ試合をしてほしいと考えている。ただ、ザ・ロックは12月から映画「ワイルド・スピード」シリーズ最終作の撮影に入る予定で、メルツァーは練習なしでの試合は考えにくいと見ている。顔を見せるだけなら可能性はある、という見立て。",
 tags:["レッスルマニア43","ザ・ロック"], who:["The Rock"],
 src:[["Wrestling Observer Radio（Wrestling Incが紹介）","https://www.wrestlinginc.com/2243803/wwe-wrestlemania-43-rock-dwayne-johnson-dave-meltzer-saudi-arabia-wants-work/"]]},

{id:"n-cj2026-concern", d:"2026-10-08", k:"rep", t:"クラウン・ジュエル2026のサウジ開催、社内で話し合い",
 b:"11月7日にリヤドで予定されているクラウン・ジュエルについて、WWE社内で予定どおりサウジへ行くかどうかの話し合いが出ていると、フィギュア・フォー・ウィークリーのブライアン・アルバレスが伝えた。リヤドの空港などへの攻撃が報じられ、米国大使館も注意を呼びかけている。大会は予定表に残っていて、会場の準備も始まっているという。",
 tags:["大会・日程"], who:[],
 src:[["Figure Four Weekly（Wrestling Incが紹介）","https://www.wrestlinginc.com/2281871/wwe-crown-jewel-2026-big-topic-conversation-strikes-intensify/"]],
 res:"open", rn:"予定どおりリヤドで開かれるかどうか。"},

{id:"n-wm43-early-card", d:"2026-10-16", k:"rum", t:"レッスルマニア43のメイン候補、早くも名前が挙がる",
 b:"レスルボーツによると、レッスルマニア43の初期案として、世界ヘビー級王者ローマン・レインズ対オバ・フェミが有力になっていて、メインにという声もある。コーディ・ローデスとCMパンクも大きな役割を担う見込みで、サマースラムの再戦の案もあるという。けがで休んでいるリア・リプリーも、回復しだいで女子の大きな試合に関わる見込み。日程の発表は今のところ後回しとのこと。",
 tags:["レッスルマニア43"], who:["Roman Reigns","Oba Femi","Cody Rhodes","CM Punk","Rhea Ripley"],
 src:[["WrestleVotes Radio／Fightful Select（Wrestling Incが紹介）","https://www.wrestlinginc.com/2288510/wwe-wrestlemania-43-early-plans-card-backstage-report/"],["The Takedown on SI（Yahoo Sports）","https://sports.yahoo.com/articles/latest-potential-wrestlemania-43-main-144536807.html"]],
 res:"open", rn:""},

{id:"n-gunther-creative", d:"2026-10-16", k:"rum", t:"SmackDownのある実力者の扱いに、裏方で戸惑いの声",
 b:"WWEの関係者の話として、グンターのSmackDownでの方向性に、制作陣の一部が少し戸惑っているとレスルボーツが伝えた。会社との対立という話ではない、と添えられている。",
 tags:["選手"], who:["Gunther"],
 src:[["WrestleVotes Radio（The Takedown on SI／Yahoo Sportsが紹介）","https://sports.yahoo.com/articles/latest-potential-wrestlemania-43-main-144536807.html"]],
 res:"open", rn:""},

{id:"n-cj2026-backup", d:"2026-10-15", k:"rep", t:"クラウン・ジュエル2026、表に出せない「もしもの備え」",
 b:"10月8日の報道の続報。デイブ・メルツァーによると、リヤドへ行けなくなった場合の備えはあるものの、WWEはそれを表立って認められないという。代わりの案が出るのは、サウジ側のトゥルキ・アルシャイフ氏が安全でないと判断したときだけになりそうだとしている。選手以外のスタッフの一部からサウジ行きに反対の声が出ていて、会社は「足並みをそろえたい」考えだという。",
 tags:["大会・日程"], who:[],
 src:[["Wrestling Observer Radio（Wrestling Incが紹介）","https://www.wrestlinginc.com/2287805/wwe-united-front-amidst-crown-jewel-uncertainty/"]],
 res:"open", rn:"予定どおりリヤドで開かれるかどうか。"},

{id:"n-cj2026-us-venue", d:"2026-10-15", k:"rum", t:"クラウン・ジュエル2026、米国内に「控えの会場」の話",
 b:"10月8日・15日の報道の続報。レスルボーツによると、大会は今のところ予定どおり進んでいるが、必要になったときのために米国内の代わりの会場が用意できているという。リヤドの空港への攻撃が報じられたことを受けて、サウジ行きを不安視する声が出ていた。",
 tags:["大会・日程"], who:[],
 src:[["WrestleVotes／Fightful Select（Fightfulが紹介）","https://www.fightful.com/?p=334147"]],
 res:"hit", rn:"11月7日、リヤドのザ・ヴェニュー（ANBアリーナ）で開かれた（11月8日のThe Nationalの記事で確認）。"},

{id:"n-cj2026-diplomats", d:"2026-10-21", k:"rep", t:"クラウン・ジュエル2026を前に、米政府がサウジからの退避を指示",
 b:"10月8日・15日の報道の続報。ロイター通信によると、米国務省がサウジアラビアにいる緊急でない職員と家族に国外退去を命じた。フーシ派による民間施設への攻撃が続いていることが理由という。デイブ・メルツァーは、WWEがクラウン・ジュエルで受け取る額を約5000万〜5500万ドル、来年のレッスルマニア43を約1億5000万ドルと見ているとWrestling Incが伝えた。",
 tags:["大会・日程","レッスルマニア43"], who:[],
 src:[["Reuters／Wrestling Observer（Wrestling Incが紹介）","https://www.wrestlinginc.com/2293746/us-state-dept-orders-diplomats-out-saudi-arabia-ahead-wwe-crown-jewel/"]],
 res:"open", rn:"予定どおりリヤドで開かれるかどうか。"},

{id:"n-cj2026-travel", d:"2026-10-23", k:"rep", t:"クラウン・ジュエル2026、渡航と収録の段取りが伝わる",
 b:"10月21日の報道の続報。PWInsiderによると、WWEは11月7日のクラウン・ジュエルを予定どおりリヤドで開く方針という。Fightful Selectは、渡航に合わせて11月2日にSmackDownを前もって収録し、大会後は9日のRAWから米国に戻る段取りだと伝えた。メルツァーは、サウジでの大会を手放すと四半期の利益に響くことが判断の背景にあると見ている。",
 tags:["大会・日程"], who:[],
 src:[["PWInsider／Fightful Select（Wrestling Incが紹介）","https://www.wrestlinginc.com/2295017/wwe-crown-jewel-saudi-arabia-riyadh-taping-travel-plans/"]],
 res:"hit", rn:"11月7日、リヤドのザ・ヴェニュー（ANBアリーナ）で開かれた（11月8日のThe Nationalの記事で確認）。"},

{id:"n-cj2026-emanuel", d:"2026-10-22", k:"off", t:"クラウン・ジュエル2026、TKOのトップが現状を語る",
 b:"10月8日以降の報道の続報。WWEの親会社TKOのアリ・エマニュエルCEOがFOXニュースのインタビューで、11月7日のリヤドでのクラウン・ジュエルは予定どおりで、何も中止していないと話したとSEScoopsなどが伝えた。社内のチームが現地の情勢を「毎日見ている」といい、開催するかどうか、移す場合はどこにするかも含めて準備しているという。",
 tags:["大会・日程"], who:[],
 src:[["FOX News（SEScoopsが紹介）","https://www.sescoops.com/article/ari-emanuel-says-wwe-crown-jewel-2026-is-still-set-for-riyadh"],["Yahoo Sports","https://sports.yahoo.com/wrestling/article/tko-ceo-ari-emanuel-gives-update-on-wwe-crown-jewel-amid-deadly-attacks-in-saudi-arabia-181110331.html"]],
 res:"hit", rn:"11月7日、リヤドのザ・ヴェニュー（ANBアリーナ）で開かれた（11月8日のThe Nationalの記事で確認）。"},

{id:"n-cj2026-embassy-airports", d:"2026-10-25", k:"rep", t:"クラウン・ジュエル2026を前に、米大使館がサウジの空港について新たに注意喚起",
 b:"10月21日の報道の続報。POST Wrestlingによると、在サウジアラビア米国大使館が10月25日、国内の空港を使う際は「細心の注意」を払うよう求める警戒情報を出した。空港への攻撃や空域の閉鎖、欠航のおそれがあるためという。リヤドの空港は一部で運航を再開している。WWEは11月7日の大会について、変更を発表していない。",
 tags:["大会・日程"], who:[],
 src:[["POST Wrestling","https://www.postwrestling.com/2026/10/25/u-s-embassy-urges-extreme-caution-at-saudi-airports-in-fresh-alert-ahead-of-wwe-crown-jewel/"]],
 res:"open", rn:"予定どおりリヤドで開かれるかどうか。"},

{id:"n-cj2026-staff-unease", d:"2026-10-26", k:"rep", t:"クラウン・ジュエル2026、主催側との話し合いと社内の空気",
 b:"10月23日の報道の続報。Fightful Selectによると、WWEはリヤド開催の方針を変えておらず、現地の主催側と絶えず連絡を取り合っているという。一方で、スタッフや選手の一部はこの状況に不満を持っていると伝えた。WWEから大会の変更は発表されていない。",
 tags:["大会・日程"], who:[],
 src:[["Fightful Select（Wrestle Zone／Yahoo Sportsが紹介）","https://sports.yahoo.com/articles/details-emerge-wwe-crown-jewel-121440496.html"],["Cultaholic","https://cultaholic.com/posts/latest-on-wwe-crown-jewel-2026-plans-amidst-us-embassy-riyadh-security-alert"]],
 res:"hit", rn:"11月7日、リヤドのザ・ヴェニュー（ANBアリーナ）で開かれた（11月8日のThe Nationalの記事で確認）。"},

{id:"n-cj2026-onsite-crews", d:"2026-10-26", k:"rep", t:"クラウン・ジュエル2026、現地の準備チームから届く声",
 b:"10月26日の報道の続報。Fightful Selectによると、リヤドの現地では関係者が何週間も前から準備を進めていて、大会は予定どおり行われる見込みだという。現地の関係者は情勢を「報道ほど悪くない」と話す一方、話を聞いた選手やスタッフはそれなりに不安を感じているとした。また、アリエル・ヘルワニは自身の番組で、前夜に現地で予定されている別団体の興行のスタッフが、バーレーンに飛んでからバスでリヤドへ入ると伝えたとeWrestlingが紹介している。",
 tags:["大会・日程"], who:[],
 src:[["Fightful Select（Fightful）","https://www.fightful.com/wrestling-news/wwe-crown-jewel-remains-planned-for-saudi-arabia"],["Fightful Select／The Ariel Helwani Show（eWrestlingが紹介）","https://ewrestling.com/article/latest-update-on-wwe-crown-jewel-saudi-arabia-wrestlemania-plans-and-the-sphere-rumors"]],
 res:"hit", rn:"11月7日、リヤドのザ・ヴェニュー（ANBアリーナ）で開かれた（11月8日のThe Nationalの記事で確認）。"},

{id:"n-cj2026-venue-change", d:"2026-10-28", k:"off", t:"クラウン・ジュエル2026、直前に会場の変更が発表される",
 b:"10月26日の報道の続報。リヤド・シーズンの公式Xが、11月7日のクラウン・ジュエルを予定していたリヤド・シーズン・スタジアムから別の会場に移すと発表し、新しい会場は2日以内に知らせるとした。チケットは全額払い戻しで、48時間以内に売り直すという。理由は明かされていない。Fightful Selectは、大会はリヤドで開かれる見込みで、WWE本社のスタッフもこの投稿で移転を知ったと伝えた。",
 tags:["大会・日程"], who:[],
 src:[["Riyadh Season公式X／Fightful Select（POST Wrestlingが紹介）","https://www.postwrestling.com/2026/10/28/wwe-crown-jewel-receives-last-minute-venue-change-reportedly-staying-in-riyadh/"],["Wrestling Inc","https://www.wrestlinginc.com/2300143/wwe-crown-jewel-2026-moving-new-venue-saudi-arabia-riyadh/"]],
 res:"hit", rn:"11月7日、リヤドのザ・ヴェニュー（ANBアリーナ）で開かれた（11月8日のThe Nationalの記事で確認）。", safe:1},

{id:"n-cj2026-kingdom-arena", d:"2026-10-28", k:"rep", t:"クラウン・ジュエル2026、移った先の会場が伝わる",
 b:"10月28日の会場変更の続報。デイブ・メルツァーやフォーブスのアルフレッド・コヌワによると、11月7日のクラウン・ジュエルはリヤド市内のキングダム・アリーナで開かれる見込みという。約3万人が入る会場で、6月のナイト・オブ・チャンピオンズも開かれた場所だとWrestleZoneは伝えた。会場を移した理由は明かされておらず、WWEやリヤド・シーズンからの正式な発表はまだ出ていない。",
 tags:["大会・日程"], who:[],
 src:[["Wrestling Observer（WrestleZoneが紹介）","https://www.wrestlezone.com/news/1668769-wwe-crown-jewel-2026-new-venue-kingdom-arena-riyadh"],["Forbes（Ringside Newsが紹介）","https://www.ringsidenews.com/new-venue-wwe-crown-jewel-2026-revealed-last-minute-change"]],
 res:"miss", rn:"10月30日、リヤド・シーズンの発表で、会場はキングダム・アリーナではなく「ザ・ヴェニュー」と分かった。"},

{id:"n-cj2026-the-venue", d:"2026-10-30", k:"off", t:"クラウン・ジュエル2026、新しい会場が正式に決まる",
 b:"10月28日の会場変更の続報。リヤド・シーズンが発表文で、11月7日のクラウン・ジュエルをリヤド市内の「ザ・ヴェニュー」（ANBアリーナとも呼ばれる屋内会場）で開くと明らかにし、チケットの販売も始まったとPWTorchなどが伝えた。同じ会場では前日の10月31日にボクシングのカネロ・アルバレスの試合が組まれている。先に報じられていたキングダム・アリーナとは別の会場になった。",
 tags:["大会・日程"], who:[],
 src:[["Riyadh Season発表文（PWTorchが紹介）","https://www.pwtorch.com/site/2026/10/30/wwe-announces-new-location-for-crown-jewel-ple/"],["WrestleZone","https://www.wrestlezone.com/news/1669134-wwe-crown-jewel-2026s-new-venue-revealed-after-last-minute-change"]], safe:1},

{id:"n-cj2026-venue-reason", d:"2026-10-30", k:"rep", t:"クラウン・ジュエル2026、会場を移した理由について伝わる話",
 b:"10月30日の会場決定の続報。デイブ・メルツァーによると、会場を移すと決めたのはWWEではなくサウジ側で、屋内の会場のほうが警備をしやすいことが大きな理由だという。メルツァーは、チケットの売れ行きが関係した可能性にも触れたとWrestleZoneが伝えた。新しい会場は、もとの屋外スタジアムよりかなり小さいとAthlon Sportsは伝えている。",
 tags:["大会・日程"], who:[],
 src:[["Wrestling Observer（WrestleZoneが紹介）","https://www.wrestlezone.com/news/1669134-wwe-crown-jewel-2026s-new-venue-revealed-after-last-minute-change"],["Wrestling Observer／Fightful Select（Athlon Sportsが紹介）","https://athlonsports.com/wrestling/wwe-crown-jewel-2026-new-venue-backstage-details"]],
 res:"open", rn:"予定どおりリヤドで開かれるかどうか。"},
{id:"n-wm43-us-backup", d:"2026-10-29", k:"rum", t:"レッスルマニア43、「もしもの備え」の中身が少し見えてくる",
 b:"レスルボーツによると、サウジでの開催が難しくなった場合に備えて、WWEは米国内で開く代わりの計画を練っているという。候補の都市は伏せられている。ラスベガスのスフィアにも社内で関心はあったが、本格的な話し合いはなく、代わりの計画には入っていない見込みとPWManiaが伝えた。レッスルマニア43は今もサウジ開催の予定で、WWEから変更の発表はない。",
 tags:["レッスルマニア43","大会・日程"], who:[],
 src:[["WrestleVotes Radio／Fightful Select（PWManiaが紹介）","https://www.pwmania.com/backstage-update-on-wwe-wrestlemania-43-backup-plans"]],
 res:"open", rn:"レッスルマニア43がサウジで開かれるかどうか。"},

{id:"n-heyman-tv-idea", d:"2026-10-29", k:"rum", t:"ある大物のテレビ復帰について、裏方の案が伝わる",
 b:"レスルボーツによると、ポール・ヘイマンを近いうちにテレビへ戻す案が出ているという。別の話にも関わりつつ、ザ・ヴィジョン、とくにブロン・ブレイカーとのつながりは残す方向だとFightfulが伝えた。まだ案の段階の話。",
 tags:["選手"], who:["Paul Heyman","Bron Breakker"],
 src:[["WrestleVotes Radio／Fightful Select（Fightful）","https://www.fightful.com/wrestling/working-creative-idea-for-paul-heymans-return-to-wwe-tv/"]],
 res:"open", rn:""},

{id:"n-dralistico-interest", d:"2026-10-29", k:"rum", t:"他団体のある選手に、WWEが目を向けるとの話",
 b:"レスルボーツによると、AEWのドラリスティコの今後の身の振り方がはっきりしてきたら、WWEは関心を示す見込みだという。AEWとの契約は2026年12月までと見られているとFightfulが伝えた。兄のドラゴン・リーはWWEに所属している。",
 tags:["選手"], who:["Dragon Lee"],
 src:[["WrestleVotes Radio／Fightful Select（Fightful）","https://www.fightful.com/wrestling/wwe-expected-to-show-interest-in-dralistico-if-when-his-availability-becomes-clearer/"]],
 res:"open", rn:""},

{id:"n-hbk-creative-exec", d:"2026-10-30", k:"rep", t:"WWEの制作陣の人事、レッスルマニア43の後に動きか",
 b:"PWInsiderによると、WWEはショーン・マイケルズを、ブルース・プリチャードに代わる制作・選手担当の幹部に引き上げるつもりだという。移るのはレッスルマニア43の後の予定で、プリチャードは相談役に回る見込み。マイケルズが抜けたあとのNXTでは、AJスタイルズが大きな役割を担うという見方も出ている。会社からの正式な発表はない。",
 tags:["選手"], who:["Shawn Michaels","AJ Styles"],
 src:[["PWInsider（Khel Nowが紹介）","https://khelnow.com/wwe/shawn-michaels-to-replace-bruce-prichard-wwe-202610"]],
 res:"open", rn:"マイケルズが新しい役職に就くかどうか。"},

{id:"n-jan1-sd-dynamite", d:"2026-11-01", k:"rep", t:"2027年元日のSmackDown、他団体との放送の重なりは避けられる見込み",
 b:"デイブ・メルツァーによると、2027年1月1日（金）のAEWダイナマイトはSmackDownの始まる前に終わるため、2つの番組が同じ時間にぶつかることはないという。先に「真っ向勝負になる」と伝えた分を、メルツァー自身が訂正したとCultaholicが伝えた。"
 ,
 tags:["大会・日程"], who:[],
 src:[["Wrestling Observer Radio（Cultaholicが紹介）","https://cultaholic.com/posts/aew-dynamite--wwe-smackdown-not-going-head-to-head-on-january-1"]]},
{"id": "n-cena-classic-disney", "d": "2026-11-02", "k": "off", "t": "12月14日のRAWは2本立てに、片方はフロリダのディズニーで", "b": "WWEは、12月14日（月）にRAWを2本放送すると明らかにした。通常のRAWはオーストラリアのパースで、もう1本の「ジョン・シナ・クラシック」の回はオーランドのディズニー・ワールド内にあるESPNのスポーツ施設で行うという。11月2日のRAWでの発表を、Fightfulなどが伝えた。", "tags": ["大会・日程"], "who": ["John Cena"], "src": [["Fightful", "https://www.fightful.com/wrestling/337121-john-cena-classic-cody-rhodes/"], ["WDWNT（Fightful Selectの報道を紹介）", "https://wdwnt.com/2026/11/john-cena-tournament-reportedly-coming-to-walt-disney-world/"]], "res": "", "rn": ""},
{"id": "n-cena-ss2026", "d": "2026-11-03", "k": "off", "t": "サバイバー・シリーズ2026に、ある大物の登場が決まる", "b": "WWEは公式Xで、ジョン・シナが11月28日ヒューストンのサバイバー・シリーズに登場すると告知した。前日にはFightful Selectが、シナの出演予定が組まれていると伝えていた。", "tags": ["大会・日程", "選手"], "who": ["John Cena"], "src": [["WWE公式X／Fightful Select（Fightfulが紹介）", "https://www.fightful.com/wrestling-news/john-cena-to-appear-at-wwe-survivor-series-wargames-2026"]], "res": "", "rn": ""},
{"id": "n-ajstyles-scouting", "d": "2026-11-03", "k": "rep", "t": "新人発掘の現場で、あるベテランの役割が大きくなる見込み", "b": "Fightful Selectは、AJスタイルズがWWEの人材発掘でより大きな役割を持つ見込みだと伝えた。パフォーマンス・センターを取り仕切っているという噂については、関係者が否定し、授業の代役を務めただけだと話したという。ボビー・ルードを幹部級の役職に就ける案もあるが、決まるにはほど遠いとされる。", "tags": ["選手"], "who": ["AJ Styles", "Bobby Roode"], "src": [["Fightful Select（Fightfulが紹介）", "https://www.fightful.com/wrestling-news/aj-styles-expected-to-gain-more-influence-in-wwe-scouting"]], "res": "open", "rn": ""},
{"id": "n-hbk-prichard-denial", "d": "2026-11-03", "k": "rep", "t": "制作陣の人事の噂、社内からは打ち消す声", "b": "10月30日の噂の続報。ショーン・マイケルズがブルース・プリチャードの役職を引き継ぐという見方について、Fightful SelectはWWEの関係者から「そうではない」との話を得たと伝えた。WWE、NXT、Evolve、IDをめぐる変更の噂も不正確か、決まるにはほど遠いという。", "tags": ["選手"], "who": ["Shawn Michaels"], "src": [["Fightful Select（Fightfulが紹介）", "https://www.fightful.com/wrestling/details-on-speculation-regarding-shawn-michaels-taking-over-bruce-prichards-role/"]], "res": "open", "rn": ""},
{"id": "n-eva-marie-return", "d": "2026-11-03", "k": "self", "t": "元WWEのある女子選手、リング復帰の条件を語る", "b": "2021年にWWEを離れたイーヴァ・マリーが、TMZ Inside The Ringのインタビューで、復帰するなら高額の報酬と、ある程度の創作面での発言権が必要だと話した。「ゼロがたくさん付かないと」と語ったという。", "tags": ["選手"], "who": ["Eva Marie"], "src": [["TMZ Inside The Ring（Fightfulが紹介）", "https://www.fightful.com/wrestling/eva-marie-says-shed-need-a-lot-of-money-and-some-type-of-creative-control-to-wrestle-again/"]], "res": "", "rn": ""},
{"id": "n-jake-roberts-contract", "d": "2026-11-03", "k": "self", "t": "伝説の選手、WWEとの契約について自ら説明", "b": "ジェイク・ロバーツが自身のXに投稿した動画で、WWEとは契約していないと話した。10月下旬には再契約したと話していたが、関わっているのはサイン会やカードのサインだけだという。", "tags": ["選手"], "who": ["Jake Roberts"], "src": [["本人のX（Fightfulが紹介）", "https://www.fightful.com/wrestling/jake-roberts-clarifies-that-he-isnt-under-contract-with-wwe/"]], "res": "", "rn": ""},
{"id": "n-tko-q3-2026", "d": "2026-11-04", "k": "off", "t": "親会社TKOの7〜9月期決算、WWEの興行収入は前年より減る", "b": "TKOが2026年7〜9月期の決算を発表し、グループ全体の売上は前年より21%増えて約13.6億ドル、通期の見通しも引き上げたとPOST Wrestlingが伝えた。一方でWWEの売上は1%減の約3.99億ドルで、興行（ライブイベント）の収入は約3割減った。会社は、主要な大会がこの期に3つ少なかったことと、サマースラムの売れ行きが前年を下回ったことを理由に挙げている。TKOのマーク・シャピロ社長は、チケットの売れ行きが下り坂だという見方を否定したという。", "tags": ["大会・日程"], "who": [], "src": [["TKO決算発表（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/11/04/tko-upgrades-2026-guidance-after-strong-quarter-from-the-ufc-wwe-experiences-live-event-decline/"]], "res": "", "rn": ""},
{"id": "n-wm43-tko-cfo", "d": "2026-11-04", "k": "off", "t": "レッスルマニア43のサウジとの契約、TKOの財務責任者が中身を語る", "b": "TKOのアンドリュー・シュライマー最高財務責任者が決算説明の電話会見で、レッスルマニア43ではチケットの売上はサウジ側が受け取るが、TKOには開催料が入り、すでに半分を受け取ったと話したとFightfulが伝えた。観客数などの目標は契約に入っていないという。ESPNとの契約では米国のゴールデンタイムに放送する枠として決まっていて、ほかの大会より少し早い時間に始まるかもしれないとも話した。日程はまだ発表されていない。", "tags": ["レッスルマニア43", "大会・日程"], "who": [], "src": [["TKO決算説明会（Fightfulが紹介）", "https://www.fightful.com/wrestling/tko-cfo-gives-more-insight-into-wrestlemania-43-deal-with-saudi-arabia/"]], "res": "", "rn": ""},
{"id": "n-2027-janfeb-tour", "d": "2026-11-05", "k": "off", "t": "2027年1〜2月の北米ツアー日程が発表される", "b": "WWEが2027年1〜2月に北米で行う11興行（RAW6回、SmackDown3回、テレビ中継なしの興行2回）の日程と会場を発表したとSacnilkが伝えた。先行販売は11月10日、一般発売は11月11日の現地時間午前10時からという。ロイヤルランブル2027は2月6日（土）にアリゾナ州グレンデールのステート・ファーム・スタジアムで行うとしている。", "tags": ["大会・日程"], "who": [], "src": [["WWE発表（Sacnilkが紹介）", "https://www.sacnilk.com/news/wwe-announces-11-new-event-dates-for-2027-including-raw-smackdown-and-royal-rumble-tour"]], "res": "", "rn": "", "safe": 1},
{"id": "n-wm43-date-at-cj", "d": "2026-11-05", "k": "rum", "t": "レッスルマニア43の日程、発表の時期についての話", "b": "WrestleVotesが、レッスルマニア43の日程はリヤドでのクラウン・ジュエル（11月7日）で正式に発表される見込みだと伝えたという。想定されている日程は2027年4月10〜11日だが、地域の情勢しだいで発表がずれ込む可能性もあるとしている。4月23日の噂の続報。", "tags": ["レッスルマニア43", "大会・日程"], "who": [], "src": [["WrestleVotes／Fightful Select（Sportsnautが紹介）", "https://sportsnaut.com/wwe/major-update-on-wrestlemania-43-date-announcement"]], "res": "miss", "rn": "11月7日のクラウン・ジュエルでは日程の発表はなかった（11月9日のWrestling Incの記事で確認）。"},
{"id": "n-wm43-date-delay-aew", "d": "2026-11-09", "k": "rep", "t": "レッスルマニア43の日程発表が遅れている理由について伝わる話", "b": "11月5日の噂の続報。デイブ・メルツァーによると、WWEはレッスルマニア43を2027年4月10・11日で考えているとみられるが、日程を伏せたままにしているという。同じ週末に興行を考えているAEWとの駆け引きが理由で、WWEは早くチケットを売る必要も薄いとメルツァーは見ている。11月7日のクラウン・ジュエルでも日程の発表はなかったとWrestling Incが伝えた。", "tags": ["レッスルマニア43", "大会・日程"], "who": [], "src": [["Wrestling Observer Radio（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2311047/wwe-wrestlemania-43-aew-report-political-jockeying-delay-reveal/"]], "res": "open", "rn": "日程が4月10・11日で発表されるかどうか。"},
{"id": "n-cena-classic-format", "d": "2026-11-09", "k": "self", "t": "12月の特別なRAW、催しの形式を発案者本人が説明", "b": "ジョン・シナがスポーツ・イラストレイテッドのインタビューで、12月14日にディズニー・ワールドで行う「ジョン・シナ・クラシック」は勝ち抜き戦ではなく、NXTの選手と本隊の選手が組む披露試合を並べる形になると話した。最後の試合のあと、Club WWEの会員がファン投票をし、得票の多い男女1人ずつが初代の勝者になるという。シナは投票を「アメリカン・アイドルのよう」とたとえた。出場者はこれから番組で発表されていく予定とPOST Wrestlingが伝えた。", "tags": ["大会・日程"], "who": ["John Cena"], "src": [["Sports Illustrated（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/11/09/john-cena-classic-will-be-series-of-exhibition-matches-instead-of-traditional-tournament-cena-reveals/"]], "res": "", "rn": ""},
{"id": "n-cj2026-roster-home", "d": "2026-11-08", "k": "rep", "t": "クラウン・ジュエル2026のあと、一行の帰国の様子が伝わる", "b": "POST Wrestlingによると、クラウン・ジュエル翌日の11月8日朝、リヤドがフーシ派のミサイル攻撃を受け、落ちた破片で金融街のビルが傷んだ（けが人の報告はなし）。PWInsiderは、選手たちは攻撃の前に現地を離れ、8日のうちに米国のサウスカロライナ州に着いたと伝えた。多くはバーレーン経由でバスを使い、会場の片付けのために一部のスタッフが残ったという。", "tags": ["大会・日程"], "who": [], "src": [["AP通信／PWInsider（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/11/08/riyadh-targeted-by-houthi-missiles-hours-after-wwe-crown-jewel-roster-back-in-u-s/"]], "res": "", "rn": ""},
{id:"n-tko-mideast-staff",d:"2026-11-11",k:"rep",t:"中東での興行続行に、親会社の社内から不満の声",b:"米Yahoo Sportsの格闘技部門「Uncrowned」が、TKOの内部関係者の話として、地域の情勢が不安定な中でWWE・UFC・ボクシングの中東開催を続ける判断に、社内で不満が出ていると伝えた。関係者によると、スタッフには万一の際の計画が示されておらず、サウジでの仕事を断れるかを話し合う人もいるという。一方TKOのマーク・シャピロ社長は、7〜9月期の決算説明で中止の危険は「ごくわずか」と述べていた。WWEは来年のレッスルマニアでもサウジに戻る予定。",tags:["レッスルマニア43", "大会・日程"],who:[],src:[["Yahoo Sports「Uncrowned」（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/11/11/report-sources-inside-tko-cite-frustration-with-gross-decision-to-stage-events-in-middle-east-amid-conflict/"]],res:"",rn:""},
{"id": "n-spike-dudley-legends", "d": "2026-11-13", "k": "self", "t": "往年のタッグ屋、WWEとレジェンド契約を結んだと報告", "b": "スパイク・ダッドリーがフェイスブックに投稿した動画で、WWEとレジェンド契約を結んだと明かした。「すごく大きなこと」と喜びを語ったが、具体的な企画については触れていないという。2005年にWWEを離れたあとは、金融関係の仕事に就いていたとPOST Wrestlingが伝えた。", "tags": ["選手"], "who": ["Spike Dudley"], "src": [["本人のフェイスブック（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/11/13/spike-dudley-signs-wwe-legends-deal/"]], "res": "", "rn": ""},
{"id": "n-cj2026-meltzer-strikes", "d": "2026-11-13", "k": "rep", "t": "クラウン・ジュエル2026後の帰国、当時の現地の様子がさらに伝わる", "b": "11月8日の報道の続報。デイブ・メルツァーによると、選手たちがサウジを離れる前後にリヤド周辺でミサイル攻撃があり、迎撃されたミサイルの破片が金融街のビルに当たったという。一行はバーレーンを経由して移動した。メルツァーは今回の判断を「安全より利益」だと批判したとWrestling Incが伝えた。", "tags": ["大会・日程", "レッスルマニア43"], "who": [], "src": [["Wrestling Observer Newsletter（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2316292/wwe-crown-jewel-dave-meltzer-saudi-arabia-details-strikes-talent-left/"]], "res": "", "rn": ""},
{"id": "n-raw-jan4-2027-netflix", "d": "2026-11-13", "k": "rum", "t": "2027年最初のRAW、特別な回にする案", "b": "レスルボーツによると、2027年1月4日にサンアントニオで開かれるRAWを、Netflixでの放送開始から3年の節目の回として扱う案があるという。目玉となる特別な試合が組まれるかもしれないとWrestling Incが伝えた。まだ案の段階の話。", "tags": ["大会・日程"], "who": [], "src": [["WrestleVotes Radio／Fightful Select（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2315612/wwe-raw-significant-plans-upcoming-episode/"]], "res": "open", "rn": "1月4日のRAWが節目の特別な回として行われるかどうか。"},
{"id": "n-hbk-nxt-successor", "d": "2026-11-13", "k": "rep", "t": "制作陣の人事の話、NXTの後任候補の名前も出る", "b": "10月30日・11月3日の報道の続報。PWInsiderによると、ブルース・プリチャードが一線を退き、ショーン・マイケルズがその役目を引き継ぐ見込みだという。マイケルズが抜けたあとのNXTについては、CMパンクを後任として育てる考えがあるとも伝えた。時期ははっきりしておらず、会社からの正式な発表はない。", "tags": ["選手"], "who": ["Shawn Michaels", "CM Punk"], "src": [["PWInsider（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2316339/wwe-nxt-shawn-michaels-cm-punk-major-name-eyed-replacement/"]], "res": "open", "rn": "マイケルズが新しい役職に就くかどうか。"},
{"id": "n-orlando-pc-proposal", "d": "2026-11-16", "k": "rep", "t": "WWE、フロリダに大きな新拠点を計画との報道", "b": "オーランドの地元経済紙Orlando Business Journalなどによると、WWEがオーランド中心部に約1億ドルをかけた新しいパフォーマンス・センターを建てる案を市に出したという。延べ床面積は約9万8000平方フィートで、市の基金に700万ドルの支援を求めている。認められればWWEのフロリダの地域本部となり、年24回以上の有料興行やファン向けの場所も備え、75人の雇用を生む見込みとPOST Wrestlingが伝えた。市の諮問委員会が11月17日に話し合う予定。", "tags": ["大会・日程"], "who": [], "src": [["Orlando Business Journal／The Orlando Real（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/11/16/report-wwe-submits-proposal-for-new-100-million-orlando-performance-center/"]], "res": "hit", "rn": "12月8日、TKOがオーランド中心部の新しいパフォーマンス・センター計画を正式に発表"},
{"id": "n-ken-anderson-legends", "d": "2026-11-16", "k": "self", "t": "2000年代の人気選手、WWEとレジェンド契約を結んだと明かす", "b": "かつてミスター・ケネディの名で活躍したケン・アンダーソンが、ネット番組のインタビューで、WWEとレジェンド契約を結んだと話した。これまで公表していなかったという。レジェンド契約は肖像の使用や出演に関わるものだとPOST Wrestlingが伝えた。", "tags": ["選手"], "who": ["Ken Anderson"], "src": [["Tantalizing Tonyのインタビュー（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/11/16/ken-anderson-mr-kennedy-says-he-has-signed-wwe-legends-deal/"]], "res": "", "rn": ""},
{"id": "n-ajstyles-podcast", "d": "2026-11-16", "k": "off", "t": "WWE、あるベテランが案内役の新しい番組を発表", "b": "WWEは、AJスタイルズが案内役を務める新番組「The AJ Styles Podcast」を始めると発表した。WWEとファナティクスの共同制作で、毎回ゲストの選手と一緒にWWEの映像庫にある昔の試合を観ながら話す形式という。初回は11月18日（水）配信で、ゲストはベイリーとPOST Wrestlingが伝えた。", "tags": ["選手"], "who": ["AJ Styles", "Bayley"], "src": [["WWE発表（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/11/16/wwe-announces-the-aj-styles-podcast-first-episode-to-drop-wednesday/"]], "res": "", "rn": ""},
{"id": "n-kasper-bros-exit", "d": "2026-11-16", "k": "rep", "t": "WWEを離れたタッグチーム、退団のいきさつが伝わる", "b": "デイブ・メルツァーによると、かつてクリード・ブラザーズとして活動した兄弟は、WWEとの契約が切れたあと自分たちの意思で離れたもので、解雇ではないという。WWEの公式サイトでは、2人はすでに卒業生の欄に移っているとWrestling Incが伝えた。メルツァーは今回の移籍が2人のためになると見ている。", "tags": ["選手"], "who": ["Creed Brothers"], "src": [["Wrestling Observer Radio（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2318682/wwe-aew-kasper-creed-brothers-backstage-report-leaving/"]], "res": "", "rn": ""},
{"id": "n-cody-cena-classic-schedule", "d": "2026-11-17", "k": "self", "t": "12月の特別なRAWへの参加、ある大物が日程の調整を語る", "b": "コーディ・ローデスがラジオ番組のインタビューで、ジョン・シナ・クラシックの最初の招待選手として参加すると話した。同じ日にオーストラリア・パースで予定されている大会とどう両立させるかを調整中だという。催しについては、NXTの選手が本隊の選手と並んで力を見せる場だと説明したとWrestling Incが伝えた。", "tags": ["大会・日程", "選手"], "who": ["Cody Rhodes", "John Cena"], "src": [["The Ebro Laura Rosenberg Show（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2318806/wwe-wrestlepalooza-2026-cody-rhodes-john-cena-classic-explains-plans-involvement/"]], "res": "", "rn": ""},
{"id": "n-priest-aaa-hold", "d": "2026-11-17", "k": "self", "t": "SmackDownのある選手、メキシコの団体への出場が止まっている理由を説明", "b": "ダミアン・プリーストがComplex Grapsのインタビューで、金曜のSmackDownに出るため、土曜にメキシコで開かれるAAAの興行に間に合わせるのが難しいと話した。AAAの2興行に告知されていたが出られず、出場の予定はいったん止まっているという。いずれはAAAに戻るつもりだが、時期は決まっていないとWrestling Incが伝えた。", "tags": ["選手"], "who": ["Damian Priest"], "src": [["Complex Graps（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2318853/wwe-aaa-damian-priest-plans-hold/"]], "res": "", "rn": ""},
{"id": "n-rock-ss2026-attend", "d": "2026-11-18", "k": "self", "t": "ザ・ロック、来週の大きな大会への来場を自ら明かす", "b": "ザ・ロックがパット・マカフィー・ショーで、11月28日にヒューストンで開かれるサバイバー・シリーズに足を運ぶと話した。「何があっても見逃さない」と語り、そのために映画「ジュマンジ」の宣伝ツアーの始まりを数日ずらしたという。WWEはザ・ロックのプロレス30周年を記念した企画を進めているとFightfulが伝えた。リングに上がるかどうかについては触れていない。", "tags": ["ザ・ロック", "大会・日程"], "who": ["The Rock"], "src": [["The Pat McAfee Show（Fightfulが紹介）", "https://www.fightful.com/wrestling-news/the-rock-announces-he-will-be-in-attendance-for-wwe-survivor-series-2026"]], "res": "", "rn": ""},
{"id": "n-rumble2027-poster", "d": "2026-11-18", "k": "off", "t": "ロイヤルランブル2027のポスターが公開、顔になったのは", "b": "トリプルHが自身のXで、2027年2月にアリゾナ州グレンデールで開かれるロイヤルランブルのポスターを公開し、ローマン・レインズが大きく描かれているとFightfulが伝えた。チケットはすでに発売されている。", "tags": ["大会・日程"], "who": ["Roman Reigns", "Triple H"], "src": [["Triple Hの公式X（Fightfulが紹介）", "https://www.fightful.com/wrestling-news/roman-reigns-featured-on-wwe-royal-rumble-poster-wwe-nxt-highlights-more-fight-size"]], "res": "", "rn": ""},
{"id": "n-ss2026-espn2-special", "d": "2026-11-22", "k": "off", "t": "サバイバー・シリーズ2026、感謝祭の日に地上波で特番", "b": "ESPNの番組表に、11月26日（木）の米東部時間午後5時30分からESPN2で30分のサバイバー・シリーズ特番が載っているとFightfulが伝えた。大会本番は11月28日で、ESPNの配信アプリでも全編が見られるという。", "tags": ["大会・日程"], "who": [], "src": [["ESPNの番組表（Fightfulが紹介）", "https://www.fightful.com/wrestling-news/espn2-to-air-wwe-survivor-series-wargames-special-on-thanksgiving"]], "res": "", "rn": "", "safe": 1},
{"id": "n-trick-wm-dream", "d": "2026-11-22", "k": "self", "t": "ある若手、初めてのレッスルマニアのメインで戦いたい相手を語る", "b": "トリック・ウィリアムスがポッドキャスト「Double Coverage」で、初めてのレッスルマニアのメインで戦いたい相手を聞かれ、まだ一騎打ちをしたことのないコーディ・ローデスの名前を挙げた。大舞台で同じリングに立つのは夢だと話したという。同じインタビューではザ・ロックとも戦いたいと話したとFightfulが伝えた。", "tags": ["選手", "レッスルマニア43"], "who": ["Trick Williams", "Cody Rhodes", "The Rock"], "src": [["Double Coverage（Fightfulが紹介）", "https://www.fightful.com/wrestling-news/trick-williams-wants-to-headline-his-first-wrestlemania-against-cody-rhodes"]], "res": "", "rn": ""},
{"id": "n-rock-meltzer-offer", "d": "2026-11-23", "k": "rep", "t": "ザ・ロックのレッスルマニア出場、条件しだいとの見立て", "b": "8月25日の報道の続報。デイブ・メルツァーがWrestling Observer Radioで、サウジ側の提示額は、本人が望めばザ・ロックをレッスルマニア43の試合に向かわせるほど大きくなりうると話した。一方で、来年はじめに予定される映画「ワイルド・スピード」最終作の撮影が、試合に向けた体づくりの妨げになりうるとして、出場は確実にはほど遠いと見ているとKhel Nowが伝えた。", "tags": ["レッスルマニア43", "ザ・ロック"], "who": ["The Rock"], "src": [["Wrestling Observer Radio（Khel Nowが紹介）", "https://khelnow.com/wwe/wwe-rumor-roundup-november-24-202611"], ["F4W（Wrestling Observer）", "https://www.f4wonline.com/news/wwe/dave-meltzer-discusses-the-possibility-of-the-rock-wrestling-at-wwe-wrestlemania-43/"]], "res": "open", "rn": "ザ・ロックがレッスルマニア43で試合をするかどうか。"},
{"id": "n-ec2027-newjersey", "d": "2026-11-27", "k": "rep", "t": "来年のエリミネーション・チェンバー、開催地の手がかり", "b": "ニュージャージー州のプルデンシャル・センターが、公式Xにエリミネーション・チェンバーの鉄の檻を映した短い動画を絵文字だけ添えて投稿した。POST Wrestlingはこれを、2027年の大会が同会場で開かれる合図だと読み解いて伝えた。日程と開催地について、WWEからの正式な発表はまだないという。", "tags": ["大会・日程"], "who": [], "src": [["POST Wrestling（プルデンシャル・センターのX投稿）", "https://www.postwrestling.com/2026/11/27/wwe-elimination-chamber-expected-to-take-place-in-new-jersey/"]], "res": "hit", "rn": "11月28日のサバイバー・シリーズの中で、WWEが2027年2月27日にニュージャージー州ニューアークのプルデンシャル・センターで開くと発表した（11月28日のWrestling Incの記事で確認）。"},
{"id": "n-rock-ss2026-tickets", "d": "2026-11-27", "k": "rep", "t": "サバイバー・シリーズの客入り、ある大物の参加発表で伸びたとの見方", "b": "11月18日の参加発表の続報。デイブ・メルツァーがWrestling Observer Radioで、サバイバー・シリーズの販売枚数は3万5千枚を超えたと話した。ザ・ロックの参加が発表された時点では約2万6千枚で、発表後に約9千枚が売れた計算になるとWrestling Incが伝えた。", "tags": ["大会・日程", "ザ・ロック"], "who": ["The Rock"], "src": [["Wrestling Observer Radio（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2329687/dave-meltzer-rock-moved-considerabe-wwe-survivor-series-tickets/"]], "res": "", "rn": ""},
{"id": "n-rock-wm43-noplans", "d": "2026-11-30", "k": "rep", "t": "ある大物のレッスルマニア43での扱い、見方が分かれる", "b": "11月23日の報道の続報。デイブ・メルツァーがWrestling Observer RadioとF4Wの番組で、今のところザ・ロックをレッスルマニア43に出す予定はないと話したとWrestling Incが伝えた。本人が出たいと言えば、そこから話を組み立てることになるという。一方、ブライアン・アルバレスはWWE内部の人から、ザ・ロックはサウジに来る見込みだと聞いたと話したが、本人は疑わしいと見ているとAthlon Sportsが伝えた。", "tags": ["レッスルマニア43", "ザ・ロック"], "who": ["The Rock"], "src": [["Wrestling Observer Radio／F4W Daily Update（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2331118/wwe-survivor-series-wargames-2026-rock-dwayne-johnson-latest-update-presence-segment/"], ["Wrestling Observer Radio（Athlon Sportsが紹介）", "https://athlonsports.com/wrestling/backstage-update-on-the-rocks-wwe-future-after-teasing-retirement-at-survivor-series"]], "res": "open", "rn": "ザ・ロックがレッスルマニア43に出るかどうか。"}
,{"id": "n-merger-suit-settlement", "d": "2026-11-30", "k": "rep", "t": "WWEの合併をめぐる株主の訴え、和解が認められる", "b": "WWEの株主が起こしていた、UFC側との合併（TKOの誕生）をめぐる訴えについて、米デラウェア州の裁判所のトラヴィス・ラスター判事が1億4750万ドルの和解を認めたとBloombergが伝えた。株主側は2023年11月、ビンス・マクマホンが合併を急いだことで、より有利な売却の道が探られなかったと訴えていた。これまでの報道では、和解金のうち1億500万ドルをWWEが、4250万ドルをマクマホンが負担するとされているとWrestling Incが紹介している。", "tags": [], "who": ["Vince McMahon"], "src": [["Bloomberg Law（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2331405/wwe-judge-approves-settlement-deal-end-shareholder-lawsuit/"], ["Bloomberg Law", "https://news.bloomberglaw.com/litigation/wwes-147-million-payout-to-end-merger-suit-approved-by-judge"]], "res": "", "rn": ""}
,{"id": "n-aew-revolution-wm43-weekend", "d": "2026-12-03", "k": "off", "t": "レッスルマニア43と同じ週末に、他団体が大きな興行を発表", "b": "AEWが、2027年4月10日（土）にロサンゼルスのSoFiスタジアムで大会「レボリューション」を開くと発表した。AEWのトニー・カーン代表は12月3日の記者会見で、ROHの大会もこの週末に組み込むと話したという。POST Wrestlingのジョン・ポロックは、WWEが社内でレッスルマニア43を4月10・11日としているとの報道を挙げ、AEWが初日に真っ向からぶつける形だと論じた。WWEはレッスルマニア43の日程をまだ正式に発表していない。11月9日の報道の続報。", "tags": ["レッスルマニア43", "大会・日程"], "who": [], "src": [["POST Wrestling（ジョン・ポロックのコラム）", "https://www.postwrestling.com/2026/12/03/the-revolution-will-be-televised-aews-big-swing-against-wrestlemania/"], ["トニー・カーンの記者会見（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/12/03/tony-khan-confirms-roh-supercard-of-honor-will-be-part-of-aew-revolution-weekend/"]], "res": "", "rn": "", "safe": 1}
,{"id": "n-pc-recruits-dec2026", "d": "2026-12-03", "k": "off", "t": "WWEの養成所に新しい練習生たち、往年の選手の息子も", "b": "WWEが、パフォーマンス・センターに入る新しい練習生の顔ぶれを発表した。1990年代に活躍したタタンカの息子ジョセフ・チャビスや、元相撲のアマチュア王者というヒデトラ・ハナダ（Hidetora Hanada）らが含まれるとPOST Wrestlingが伝えた。前日には、大学アメフトでラインバッカーだったリース・エドワーズとの契約も報じられていた。", "tags": ["選手"], "who": ["Tatanka"], "src": [["WWE発表（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/12/03/tatankas-son-among-newest-class-of-wwe-performance-center-recruits/"]], "res": "", "rn": ""}
,{"id": "n-aaa-la-2027-pulled", "d": "2026-12-04", "k": "rep", "t": "来年のAAAツアー、ロサンゼルス公演が予定表から消える", "b": "WWEが告知していた2027年のAAA（ルチャ・リブレAAA）のハウスショー・ツアーのうち、2月7日のロサンゼルス（シュライン・オーディトリアム）公演が、WWEのサイトと会場の予定表から外れたとFightfulが伝えた。取り下げの理由は明らかになっていない。", "tags": ["大会・日程"], "who": [], "src": [["Fightful", "https://www.fightful.com/wrestling/aaa-date-in-los-angeles-pulled-from-wwe-schedule/"]], "res": "open", "rn": ""}
,{"id": "n-candice-producer", "d": "2026-12-04", "k": "self", "t": "ベテラン女子選手、裏方の仕事と現役の目標を語る", "b": "キャンディス・レラエが、SiriusXMの番組「Off The Ropes」に出演し、WWEでプロデューサー（試合づくりの裏方）を務めていることを認めたという。移行についてはトリプルHと話したといい、裏方の仕事に「こんなに夢中になるとは」と語った。一方で現役としての目標も残っており、女子US王座、オープンチャレンジ、夫ジョニー・ガルガーノとのレッスルマニアでの見せ場などを挙げたとFightfulが紹介している。", "tags": ["選手"], "who": ["Candice LeRae", "Johnny Gargano"], "src": [["SiriusXM「Off The Ropes」（Fightfulが紹介）", "https://www.fightful.com/wrestling/candice-lerae-confirms-wwe-producer-role-details-her-remaining-in-ring-goals/"]], "res": "", "rn": ""}
,{"id": "n-wm43-date-pressure-aew", "d": "2026-12-04", "k": "rep", "t": "レッスルマニア43の日程発表、他団体のチケット発売を前に圧力か", "b": "12月3日の発表の続報。Wrestling Observerのブライアン・アルバレスによると、WWEは、AEWの「レボリューション」のチケットが12月21日に一般発売される前に、レッスルマニア43の日程を正式に発表しなければという圧力を感じているという。WWEは大会を1週間ずらさず、同じ週末のまま行う見込みで、動かせば弱腰に見えかねないとの見方も伝えたとSacnilkが紹介している。日程は4月10・11日と報じられているが、WWEはまだ正式に発表していない。", "tags": ["レッスルマニア43", "大会・日程"], "who": [], "src": [["Wrestling Observer（Sacnilkが紹介）", "https://www.sacnilk.com/news/wwe-reportedly-feels-pressure-to-announce-wrestlemania-43-date-before-aew-revolution-ticket-sales"]], "res": "open", "rn": "12月21日より前に日程が発表されるかどうか。"},
{"id": "n-2027-roadtowm-7dates", "d": "2026-12-07", "k": "off", "t": "2027年3月までの北米ツアー、新たに7公演が発表される", "b": "WWEは2027年の「ロード・トゥ・レッスルマニア」ツアーとして新たに7公演を発表したと伝えられた。2月7日のロサンゼルス（AAAの興行）に始まり、3月はボルティモア、サウスカロライナ州コロンビア、モントリオール、バッファロー、ボストンでRAW、アレンタウンでハウスショーが組まれたという。チケットは先行販売が12月10日、一般発売が12月11日から。", "tags": ["大会・日程"], "who": [], "src": [["Fightful（WWEの発表）", "https://www.fightful.com/wrestling/wwe-announces-seven-new-live-events/"]], "safe": 1},
{"id": "n-wrestlepalooza-espn", "d": "2026-12-07", "k": "off", "t": "12月のオーストラリア大会、最初の1時間を地上波ESPNでも中継", "b": "12月12日にオーストラリアのパースで行われるプレミアム・ライブ・イベント「レッスルパルーザ」について、ESPNが前座番組（プレショー）全編と本編の最初の1時間をESPNのテレビ放送でも流すと発表したという。米東部時間で前座番組は午前5時、本編は午前7時から。それ以降はESPNアプリの有料プランでのみ視聴できると伝えられた。", "tags": ["大会・日程"], "who": [], "src": [["Fightful（ESPN広報の発表）", "https://www.fightful.com/wrestling/wwe-wrestlepaloozas-first-hour-to-air-on-espn-and-espn-app/"]], "safe": 1},
{"id": "n-worlds-collide-disneyplus", "d": "2026-12-07", "k": "rep", "t": "12月のWWEとAAAの合同興行、Disney+で見られるようになるとの報道", "b": "12月15日にフロリダ州オーランド近郊のディズニーの施設で行われるWWEとAAAの合同興行「ワールズ・コライド：ドゥームズデイ」は、ESPNでの生配信のあとDisney+にも収められると、スポーツメディア専門のAwful Announcingが伝えた。実現すればWWEの番組がDisney+に載るのは初めてだという。", "tags": ["大会・日程"], "who": [], "src": [["Fightful（Awful Announcingの報道）", "https://www.fightful.com/wrestling/report-wwe-worlds-collide-doomsday-to-be-archived-on-disney/"]], "res": "hit", "rn": "12月10日、ESPNが12月16日からDisney+とESPNアプリで配信すると発表"},
{"id": "n-damon-voss-tm", "d": "2026-12-07", "k": "rep", "t": "WWE、まだ登場していない新しいリングネームを商標出願", "b": "WWEがこの1週間ほどの間に「Damon Voss（デイモン・ヴォス）」という名前を商標として出願したと、Fightfulが伝えた。プロレスの興行や配信、ファンクラブなどの分野で、まだデビューしていない選手のリングネームになる見込みだという。", "tags": ["選手"], "who": [], "src": [["Fightful（米特許商標庁の記録）", "https://www.fightful.com/wrestling/wwe-files-to-trademark-damon-voss/"]], "res": "open", "rn": ""},
{"id": "n-laknight-after-retire", "d": "2026-12-09", "k": "self", "t": "ある人気選手、引退したあとの身の振り方を語る", "b": "LAナイトがトロント・サン紙のインタビューで、現役を終えたら表舞台から姿を消すつもりだと話したとFightfulが伝えた。お別れの試合も考えていないといい、出るとしてもたまにファンイベントに顔を出す程度だという。本人は「I'm out and I'm gone」と言い切っている。", "tags": ["選手"], "who": ["LA Knight"], "src": [["Toronto Sun（Fightfulが紹介）", "https://www.fightful.com/wrestling/la-knight-when-this-ride-is-over-its-over/"]], "res": "", "rn": ""},
{"id": "n-summerslam2027-early", "d": "2026-12-10", "k": "rum", "t": "来年夏の大一番、場所と日程の発表を前倒しする案", "b": "WrestleVotes Radioによると、他団体が来年4月のスタジアム大会を発表したことを受け、WWE本社ではサマースラム2027の開催地・日程・チケット発売日を早めに出す案が話し合われたという。遠征するファンが予定を立てやすくする狙いとされる。開催は米国東海岸の2夜興行になりそうだと伝えた。正式な発表はまだない。", "tags": ["大会・日程"], "who": [], "src": [["WrestleVotes Radio／Fightful Select（Fightfulが紹介）", "https://www.fightful.com/wrestling/idea-discussed-internally-at-wwe-to-move-up-announcement-for-summerslam-2027-details/"]], "res": "open", "rn": ""},
{"id": "n-wm46-orlando-2030", "d": "2026-12-10", "k": "rum", "t": "2030年のレッスルマニア、フロリダの都市が有力候補に", "b": "WrestleVotesによると、2030年のレッスルマニア46はWWEとオーランド市の双方が狙っている開催先だという。2028年のロイヤルランブルもオーランドが有力とされる。TKOとフロリダ州の長期的な協力関係（新しいパフォーマンスセンターの計画を含む）と結びついた動きだと伝えた。", "tags": ["大会・日程"], "who": [], "src": [["WrestleVotes／Fightful Select（Fightfulが紹介）", "https://www.fightful.com/wrestling/wrestlemania-46-in-2030-believed-to-be-target-for-both-wwe-orlando/"]], "res": "open", "rn": ""},
{"id": "n-lululemon-licensing", "d": "2026-12-10", "k": "rum", "t": "WWE、大手スポーツウェアとの提携を話し合いか", "b": "WrestleVotesによると、WWEとスポーツウェアのルルレモンがこの1年ほど、ライセンス契約について話し合ってきたという。実現すればストーン・コールド、ジョン・シナ、コーディ・ローデス、ベッキー・リンチ、リア・リプリーらをあしらった共同ブランドの商品が想定されていると伝えた。契約がまとまったかどうかは分かっていない。", "tags": ["選手"], "who": ["Stone Cold Steve Austin", "John Cena", "Cody Rhodes", "Becky Lynch", "Rhea Ripley"], "src": [["WrestleVotes／Fightful Select（Fightfulが紹介）", "https://www.fightful.com/wrestling/wwe-lululemon-have-been-in-discussions-about-a-potential-licensing-deal/"]], "res": "open", "rn": ""},
{"id": "n-rhea-rehab-dec2026", "d": "2026-12-10", "k": "self", "t": "欠場中の女子のトップ選手、リハビリの進み具合を語る", "b": "リア・リプリーがオーストラリアのラジオ番組Triple M Cricketで、8月に明かしたひざの手術後のリハビリについて話した。通院は週3回から2回に減り、良い兆しだという。一方で走り方や跳び方はまだ「ちゃんと覚え直していない」と話し、復帰までは「もう少し時間がある」との見方を示した。", "tags": ["選手"], "who": ["Rhea Ripley"], "src": [["Triple M Cricket（Fightfulが紹介）", "https://www.fightful.com/wrestling/rhea-ripley-gives-update-on-rehab-progress/"]], "res": "", "rn": ""},
{"id": "n-al-snow-legends", "d": "2026-12-08", "k": "self", "t": "アティテュード時代のベテラン、WWEとレジェンド契約を結んだと報告", "b": "アル・スノーがSiriusXMの番組Busted Openで、WWEとレジェンド契約を結んだと明かした。フィギュアやゲームなどに本人の肖像を使えるようになる内容だという。スノーは現在、団体OVWの運営に携わっている。", "tags": ["選手"], "who": ["Al Snow"], "src": [["Busted Open（Fightfulが紹介）", "https://www.fightful.com/wrestling/al-snow-announces-wwe-legends-deal/"]], "res": "", "rn": ""},
{"id": "n-tko-florida-deal", "d": "2026-12-08", "k": "off", "t": "TKO、フロリダ州・オーランド市と複数年の誘致契約を結ぶ", "b": "TKOが発表したところによると、フロリダ州、オーランド市、地元のスポーツ委員会と複数年の契約を結び、資金面の優遇を受ける代わりに、将来のレッスルマニアとロイヤルランブルをオーランドで開くという。開催の年は示されていない。あわせてオーランド中心部に約10万平方フィートの新しいパフォーマンス・センターを建て、1000席の会場でNXTを毎週開く計画だとPOST Wrestlingが伝えた。", "tags": ["大会・日程"], "who": [], "src": [["TKO発表（POST Wrestlingが紹介）", "https://www.postwrestling.com/2026/12/08/tko-wwe-land-financial-incentive-deal-to-bring-wrestlemania-royal-rumble-to-florida-includes-new-performance-center/"]], "res": "", "rn": "", "safe": 1},
{"id": "n-pc-hall-of-fame", "d": "2026-12-09", "k": "rum", "t": "オーランドの新拠点に、殿堂の常設展示を置く案か", "b": "False FinishがXで伝えたところによると、WWEはオーランドに計画中の新しいパフォーマンス・センターに、殿堂（ホール・オブ・フェーム）の実物の展示施設を置くことを考えているという。トリプルHは以前、社員が使える場所づくりを優先するとして、常設の殿堂には否定的な考えを示していたとWrestling Incが紹介した。", "tags": ["大会・日程"], "who": [], "src": [["False Finish（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2343067/wwe-building-physical-hall-of-fame-new-performance-center-pc-orlando/"]], "res": "open", "rn": ""},
{"id": "n-shapiro-mideast-ubs", "d": "2026-12-10", "k": "off", "t": "TKOの社長、中東での興行の続け方について語る", "b": "TKOのマーク・シャピロ社長が投資家向けのUBSメディア会議で、中東での興行について話した。今後は中東に偏りすぎないよう釣り合いを取る必要があるとし、現地の情勢を「めちゃくちゃ」と表現したという。安全面のチームや政府とのつながりで情報を得ており、危ないと判断すれば予算に関係なく撤収するとも述べたとWrestling Incが伝えた。", "tags": ["大会・日程"], "who": [], "src": [["UBS Global Media and Communications Conference（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2342990/tko-president-mark-shapiro-wwe-events-middle-east-ufc-zuffa-boxing/"]], "res": "", "rn": ""},
{"id": "n-tko-merch-top", "d": "2026-12-10", "k": "off", "t": "親会社の財務責任者、グッズ販売の伸びを語る", "b": "TKOのアンドリュー・シュライマー最高財務責任者がSports Business Journalの記事で、グッズなどの商品展開を「もう一つの成長エンジン」と位置づけた。正式な売上ランキングは出していないが、WWEではローマン・レインズ、ジョン・シナ、ペンタが売れ行きの良い選手として名前が挙がったという。", "tags": ["選手"], "who": ["Roman Reigns", "John Cena", "Penta"], "src": [["Sports Business Journal（Fightfulが紹介）", "https://www.fightful.com/wrestling/roman-reigns-john-cena-and-penta-cited-as-top-merchandise-performers-for-wwe/"]], "res": "", "rn": ""},
{id:"n-wm43-date-aew-weak", d:"2026-12-11", k:"rep", t:"レッスルマニア43の日程、動かさない理由について新たな話", b:"12月4日の報道の続報。Figure Four Weeklyのブライアン・アルバレスによると、WWEは他団体が同じ週末に大きな興行を発表したことに不意を突かれたが、こちらが日程を動かすと「弱く見える」と考えているという。先に出回った日付は相手の出方を探るためだった可能性にも触れ、オーストラリア遠征中に発表がなければ発表は1月にずれ込みそうだと伝えた。", tags:["レッスルマニア43", "大会・日程"], who:[], src:[["Figure Four Weekly（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2343610/wwe-wrestlemania-sources-believe-company-look-weak-moving-weekend/"]], res:"open", rn:""},
{id:"n-jevon-wm43-goal", d:"2026-12-12", k:"self", t:"ある若手、レッスルマニア43での目標を語る", b:"ジョシュ・ヘニッグのインタビューで、ジェヴォン・エヴァンスがレッスルマニア43への思いを話した。大会を終えるときには二つのベルトを手にしていたいといい、そのためにエリミネーション・チェンバーの予選に絡みたいという道筋も語ったという。", tags:["レッスルマニア43", "選手"], who:["Je'Von Evans"], src:[["Josh Hennigのインタビュー（Wrestling Incが紹介）", "https://www.wrestlinginc.com/2342537/wwe-wrestlemania-43-jevon-evans-reveals-specific-goal-two-championships/"]], res:"", rn:""}
];
