"use strict";

// Riot Set 19.2 gameplay changes evaluated against the published board recipes.
const patchMetaImpact = [
  {id:"legendary-aphelios",direction:"buff",reason:"Aphelios tăng SMCK gốc từ 60 lên 65. Mundo và K’Sante trụ lâu hơn, giúp Aphelios có thêm thời gian bắn ở bàn cấp 9.",changes:["da_aphelios19","da_drmundo19","da_ksante19"]},
  {id:"heartsteel-flex",direction:"buff",reason:"Khung 7 Heartsteel được tăng hiệu ứng từ +120% lên +140%. Aphelios tăng SMCK gốc và K’Sante nhận thêm lá chắn, nên mốc cấp 8 đáng nhắm hơn khi mở được Aphelios.",changes:["Heartsteel","da_aphelios19","da_ksante19"]},
  {id:"punch-line-sett",direction:"buff",reason:"Sett được hỗ trợ về cuối trận bởi mốc 7 Heartsteel mạnh hơn và Aphelios tăng SMCK. Vẫn ưu tiên hoàn thành Sett 3★ rồi mới đầu tư lên cấp.",changes:["Heartsteel","da_aphelios19","da_ksante19"]},
  {id:"ionic-jazz",direction:"buff",reason:"Tên lửa Jinx 2★ tăng từ 65% lên 68% SMCK; Yuumi và Smeech cũng mạnh hơn khi vào bàn cuối. Khung mẫu có 3 Jazz nên lợi thế chính đến từ các tướng được tăng trực tiếp.",changes:["da_jinx19","da_yuumi19","da_smeech19"]},
  {id:"ionic-spark",direction:"buff",reason:"Jinx tăng sát thương tên lửa. Aurora nhảy ngắn hơn nên ưu tiên Jinx làm chủ lực AD và dùng Aurora giữa trận để giữ đồ phép cho Gwen.",changes:["da_jinx19","da_aurora19"]},
  {id:"jazz-3-an",direction:"buff",reason:"Jinx, Yuumi và Smeech đều được tăng. Mốc 4 Jazz mới dồn thêm sức mạnh cho quân có Jazz, giúp nhánh có Smeech cầm đồ được hưởng lợi rõ hơn.",changes:["da_jinx19","da_yuumi19","da_smeech19","Jazz"]},
  {id:"zeri-fast-9",direction:"buff",reason:"Dàn cuối trận khỏe hơn nhờ Mundo tăng chống chịu, Nunu kích Disco sau 5 lần tung chiêu và Smeech thêm lá chắn. Lên 9 ổn hơn nếu đã có đủ vàng để nâng tuyến trước.",changes:["da_drmundo19","da_nunu19","da_smeech19"]},
  {id:"emo-slayers",direction:"buff",reason:"Đòn cường hóa của Briar 3★ tăng từ 190% lên 210% SMCK. Khi nhiều bản và có đồ đấu sĩ, Briar đáng được đầu tư làm chủ lực phụ cạnh Viego.",changes:["da_briar19"]},
  {id:"camille",direction:"buff",reason:"Kỹ năng Camille 3★ tăng từ 450% lên 475% SMPT. Swain trong bàn mẫu còn được thêm 50 Máu từ Trái Tim Kiên Định.",changes:["da_camille19","da_steadfastheart"]},
  {id:"kda-flex-duo",direction:"buff",reason:"Bàn Ahri–Mel được Mundo chống chịu lâu hơn và Smeech tăng sát thương đơn mục tiêu lẫn lá chắn. Lợi thế nằm ở bàn cuối trận khi đã mua được các quân 5 vàng trở lên.",changes:["da_drmundo19","da_smeech19","da_ksante19"]},
  {id:"malou-ahri",direction:"buff",reason:"Smeech và Yuumi được tăng sức mạnh ở 1–2★, K’Sante có thêm lá chắn. Giữ Ahri làm nguồn sát thương chính và nâng các quân hỗ trợ này khi ổn định bàn.",changes:["da_smeech19","da_yuumi19","da_ksante19"]},
  {id:"ahri-lv8",direction:"buff",reason:"Ahri giữ đồ tốt hơn với Nanh Nashor tăng tốc đánh từ 10% lên 15%; K’Sante có thêm lá chắn. Nhánh thêm Nidalee cấp 9 hưởng lợi chủ yếu từ hai thay đổi này.",changes:["da_nashorstooth","da_ksante19"]},
  {id:"bardxophone",direction:"buff",reason:"Nanh Nashor của Bard tăng thêm 5 điểm phần trăm tốc đánh. K’Sante phụ hàng trước có thêm lá chắn, cho Bard thêm thời gian tung kỹ năng.",changes:["da_nashorstooth","da_ksante19"]},
  {id:"encore-ezreal",direction:"buff",reason:"K’Sante giữ hàng trước tốt hơn và Yuumi tăng sát thương. Nếu dùng Varus giữ đồ đầu trận, ngưỡng 65 năng lượng giúp Varus tung chiêu sớm hơn.",changes:["da_ksante19","da_yuumi19","da_varus19"]},
  {id:"rock",direction:"buff",reason:"Varus giữ đồ từ đầu dễ tung chiêu hơn với 30/65 năng lượng, Camille tăng sát thương và Twisted Fate đánh mục tiêu chính mạnh hơn. Nhịp giữ máu thuận lợi hơn khi có bộ Rock sớm.",changes:["da_varus19","da_camille19","da_twistedfate19"]},
  {id:"rock-lv8",direction:"buff",reason:"Varus cầm đồ tạm ở bàn Rock đầu trận, còn Camille tăng sát thương khi đưa vào bàn cấp 8. Tập trung nâng Vayne và tuyến trước trước khi ghép bàn cuối.",changes:["da_varus19","da_camille19"]},
  {id:"rock-lv8-pyke",direction:"buff",reason:"Varus giữ đồ đầu trận tốt hơn và Twisted Fate 1–2★ tăng sát thương lên mục tiêu chính ở bàn 7 Rock. Ngũ Quý đổi sang ít bản Twisted Fate hơn, nên dự trù thêm vàng nếu còn thiếu bản nâng sao.",changes:["da_varus19","da_camille19","da_twistedfate19"]},
  {id:"rock-trickshot",direction:"buff",reason:"Twisted Fate tăng sát thương lên mục tiêu chính. Thresh hồi nhiều hơn ngay đầu kỹ năng ở 1–2★, giúp mua thời gian cho Vayne và tuyến sau.",changes:["da_twistedfate19","da_thresh19"]},
  {id:"academy-vayne-juggernauts",direction:"buff",reason:"Twisted Fate vào bàn cấp 9 gây nhiều sát thương hơn lên mục tiêu chính. Mốc giảm hồi máu của Zac chỉ áp dụng Zac 3★, nên ưu tiên Zac 2★ để giữ bàn.",changes:["da_twistedfate19","da_zac19"]},
  {id:"classic-vladimir",direction:"buff",reason:"K’Sante có thêm lá chắn và Smeech mạnh hơn ở 1–2★. Mốc 2 Cổ Điển của bàn mẫu vẫn giữ mức hồi máu hiện tại.",changes:["da_ksante19","da_smeech19"]},
  {id:"academy-kayn-katarina",direction:"buff",reason:"Briar và Camille gây nhiều sát thương hơn, K’Sante tăng lá chắn. Hàng trước ổn hơn khi giữ vàng chờ Kayn hoặc Katarina 3★.",changes:["da_briar19","da_camille19","da_ksante19"]},
  {id:"malzahar-reroll-3",direction:"buff",reason:"Ekko ghi nhận 35% sát thương thành máu xám, tăng từ 30%. Yuumi cũng tăng sát thương, hỗ trợ bàn khi còn chờ Malzahar 3★.",changes:["da_ekko19","da_yuumi19"]},
  {id:"full-tanky-malzahar",direction:"mixed",reason:"Ekko 3★ làm tuyến trước tốt hơn nhờ máu xám tăng, nhưng Gragas tự hồi ít hơn. Dồn đồ tank cho Ekko đã lên sao để Malzahar có thời gian ra chiêu.",changes:["da_ekko19","da_gragas19"]},
  {id:"cn-mel-arcanist",direction:"buff",reason:"Mundo hồi phục tốt hơn và Nunu kích Disco sớm hơn. Bàn mẫu có 4 Pháp Sư, còn sức mạnh hệ mới chỉ cộng thêm khi chạm mốc 6.",changes:["da_drmundo19","da_nunu19","Arcanist"]},
  {id:"good-collab-karthus",direction:"buff",reason:"Nếu có Ấn hoặc đủ ô lên 6 Pháp Sư, Karthus và cả đội nhận thêm SMPT. Vòng Tròn Pháp Sư mới cho thêm Karthus, có ích khi đuổi 3★.",changes:["Arcanist","da_19_arcanistcirclet3"]},
  {id:"renata-bodyguards",direction:"buff",reason:"Renata 3★ tăng từ 580% lên 600% SMPT, Lillia và K’Sante trụ tốt hơn. Ưu tiên hoàn thiện đồ Renata, nhất là khi Jax chỉ dùng để nối Vệ Sĩ lúc reroll.",changes:["da_renataglasc19","da_lillia19","da_ksante19"]},
  {id:"true-damage",direction:"buff",reason:"Mặt B nhận 22 Bling mỗi trận thua thay vì 20, nhờ đó dễ tiến đến ngưỡng mở Akali hơn khi đã chọn đánh chuỗi thua. Chuyển Mặt A đúng lúc để giữ máu.",changes:["True Damage","da_ekko19"]},
  {id:"cn-true-heartsteel",direction:"buff",reason:"Tích Bling Mặt B nhanh hơn, Ekko và K’Sante hỗ trợ hàng trước tốt hơn. Giá trị chính là đường chuyển từ nuôi hũ sang bàn Yasuo–Yone giữ máu.",changes:["True Damage","da_ekko19","da_ksante19"]},
  {id:"academy-true-damage-cashout",direction:"buff",reason:"Mặt B thưởng thêm Bling sau mỗi ván thua và giữ Bling khi thắng sau khi hoàn thành nhiệm vụ Kim Cương. Có thêm dư địa chốt bàn Yasuo–Akali sau khi nhận thưởng.",changes:["True Damage","da_19_truedamageprismatictour3"]},
  {id:"academy-senna-amumu",direction:"buff",reason:"Khung 5 True Damage dễ nuôi Bling hơn và Ekko trụ lâu hơn. Có thể gom bản Senna lúc giữ chuỗi thua rồi đổi Mặt A khi đã có đủ quân nâng sao.",changes:["True Damage","da_ekko19"]},
  {id:"jhin-on-the-beach",direction:"mixed",reason:"Nunu kích Disco sớm hơn, còn Graves giảm hệ số hiệu ứng trên mỗi viên đạn. Nếu ưu tiên Jhin làm chủ lực, cân nhắc dùng đồ Graves theo vai trò phụ thay vì dồn Rìu cho hắn.",changes:["da_nunu19","da_graves19"]},
  {id:"academy-xayah-flex",direction:"buff",reason:"Yuumi 2★ gây thêm sát thương đĩa và hất đổ mục tiêu chính mạnh hơn. Smeech cũng tăng lá chắn, còn Vuốt Rồng cho Ngộ Không thêm máu tối đa.",changes:["da_yuumi19","da_smeech19","da_dragonsclaw"]},
  {id:"cn-gu-feng-jazz",direction:"buff",reason:"Mundo trụ lâu hơn, Thresh 1–2★ tự hồi tốt hơn khi bắt đầu kỹ năng. Tuyến trước ổn hơn cho Xayah ở bàn cuối có cả hai tướng.",changes:["da_drmundo19","da_thresh19"]},
  {id:"gu-feng",direction:"buff",reason:"Mundo thêm giáp, kháng phép và hồi máu, K’Sante nhận thêm lá chắn. Khi đã mở dàn Cổ Phong, hai tướng tank có thể giúp Xayah đánh lâu hơn.",changes:["da_drmundo19","da_ksante19"]},
  {id:"legendary-nidalee-flex",direction:"buff",reason:"Nunu kích Disco sớm, Rell cầm Trái Tim Kiên Định có thêm 50 Máu, còn Đại Bác Liên Thanh trên Twisted Fate tăng khuếch đại sát thương. Buff trực tiếp cho Nidalee nằm ở mốc 3★.",changes:["da_nunu19","da_steadfastheart","da_artifact_rapidfirecannon","da_nidalee19"]},
  {id:"bite-marks-elise",direction:"buff",reason:"Lõi Bite Marks tăng hệ số sát thương lên tank từ 30% lên 40%. Nunu và Jinx hỗ trợ bàn cuối tốt hơn, nhưng Aurora khó áp sát chủ lực địch hơn.",changes:["da_elise19_heroaugment1","da_nunu19","da_jinx19","da_aurora19"]},
  {id:"axe-crescendo-olaf",direction:"buff",reason:"Lõi rìu tăng hệ số sát thương ở mọi mốc sao; riêng Olaf 3★ từ 375 lên 400. Graves nếu được thêm vào bàn chỉ nên nhận đồ dư khi không có bộ phù hợp.",changes:["da_olaf19_heroaugment1","da_graves19"]},
  {id:"im-a-dj",direction:"buff",reason:"Mundo, K’Sante và Smeech giúp bàn cấp 10 giữ giao tranh tốt hơn. Nếu lên được Sona 3★, bản sao của cô không còn nhận đồ hoặc gây sát thương lên Linh Thú.",changes:["da_drmundo19","da_ksante19","da_smeech19","da_sona19"]},
  {id:"edm-jax",direction:"nerf",reason:"Tia EDM của Jax 3★ giảm từ 115% xuống 100% SMPT, Seraphine 2★ cũng mất sát thương. Nên vào bài khi có nhiều bản Jax và đã nâng được hàng trước.",changes:["da_jax19","da_seraphine19_indie"]},
  {id:"hyperpop-reroll",direction:"nerf",reason:"Ziggs mất sát thương đòn đánh ở mọi mốc sao và Seraphine yếu hơn lúc 1–2★. Tristana được bù nhẹ, nên cân nhắc chia đồ AD cho Tristana nếu đã có nhiều bản.",changes:["da_ziggs19","da_seraphine19_indie","da_tristana19"]},
  {id:"cn-hyper-singer",direction:"nerf",reason:"Mất sức mạnh đầu và giữa trận do Ziggs và Seraphine bị giảm sát thương. Nanh Nashor và Tristana giúp bù một phần nếu đã có nâng cấp sớm.",changes:["da_ziggs19","da_seraphine19_indie","da_tristana19","da_nashorstooth"]},
  {id:"hyperpop-fast-10",direction:"mixed",reason:"Dùng Ziggs để giữ máu lên cấp 10 khó hơn. Khi đã có Teemo cầm Nanh Nashor, tốc đánh từ món này tăng, và Tristana giúp gánh thêm sát thương AD.",changes:["da_ziggs19","da_tristana19","da_nashorstooth"]},
  {id:"i-love-u-yunara",direction:"nerf",reason:"Bạn đánh cặp Yunara–Ziggs mất sát thương từ đòn đánh Ziggs ở mọi mốc sao. Đồ tank cho Elise bền hơn nếu dùng Trái Tim Kiên Định, nhưng cần nâng sớm carry để bù.",changes:["da_ziggs19","da_steadfastheart"]},
  {id:"alistar-aurora",direction:"nerf",reason:"Aurora chỉ nhảy tối đa 4 ô thay vì 10, khó vào tuyến sau từ vị trí cũ. Nanh Nashor tăng tốc đánh, nên thử đổi phía Aurora và xem lại tầm nhảy từng ván.",changes:["da_aurora19","da_nashorstooth"]},
  {id:"broseph-aurora",direction:"nerf",reason:"Bàn dùng Aurora đe dọa chủ lực đứng sâu bị giảm độ ổn định do tầm nhảy còn 4 ô. Scout và đổi phía để Aurora có điểm đáp phù hợp với Locke.",changes:["da_aurora19"]},
  {id:"rb-jazz-mel-locke-duo",direction:"nerf",reason:"Aurora khó tiếp cận chủ lực tuyến sau hơn. Giữ đồ phép theo sao thực tế giữa Aurora và Mel, đồng thời đổi chỗ Aurora theo bàn đối thủ.",changes:["da_aurora19"]},
  {id:"beach-pop",direction:"nerf",reason:"Graves chỉ áp dụng 40% hiệu ứng đòn đánh mỗi viên, giảm từ 60%, nên nhánh Rìu Đại Mãng Xà kém hơn. Yuumi 2★ có thể hỗ trợ sát thương phép ở bàn cuối.",changes:["da_graves19","da_yuumi19"]},
  {id:"beach-pop-lv8",direction:"nerf",reason:"Bàn mẫu có cả Graves và Ashe mà thiếu Lulu, nên cả hai đều mất hiệu quả các món kích trên đòn đánh. Chốt bàn 2★ đủ hàng trước trước khi đẩy cấp.",changes:["da_graves19","da_ashe19"]},
  {id:"beach-pop-emblem",direction:"nerf",reason:"Sát thương cộng thêm trên mỗi viên của Graves yếu đi khi dùng đồ hiệu ứng đòn đánh. Cân nhắc bố trí để Graves sống lâu với bộ đồ đấu sĩ.",changes:["da_graves19"]},
  {id:"academy-swiftstriker-graves",direction:"nerf",reason:"Tốc Kích vẫn tăng nhịp bắn, nhưng hiệu quả đòn đánh trên từng viên Graves giảm. Đồ hồi phục và chống sốc giúp hắn đánh lâu hơn; Rìu mất độ bùng nổ cũ.",changes:["da_graves19"]},
  {id:"juggernaut-graves",direction:"nerf",reason:"Graves giảm hiệu quả đòn đánh, rõ nhất với Rìu Đại Mãng Xà. Zac cầm Trái Tim Kiên Định được bù thêm 50 Máu cho tuyến trước.",changes:["da_graves19","da_steadfastheart"]},
  {id:"academy-vayne-graves",direction:"nerf",reason:"Graves mất một phần hiệu quả các món kích trên đòn đánh. Ưu tiên bộ đồ chủ lực cho Vayne; bộ đấu sĩ cho Graves ít chịu thay đổi hơn nhánh dồn Rìu.",changes:["da_graves19"]},
  {id:"illbeats-ashe",direction:"nerf",reason:"Ashe giảm hiệu quả đòn đánh mỗi mũi từ 60% xuống 45% và bàn mẫu thiếu Lulu. K’Sante được buff lá chắn để hỗ trợ tuyến trước.",changes:["da_ashe19","da_ksante19"]},
  {id:"special-qiyana-rng",direction:"nerf",reason:"Gragas hồi ít hơn, Evelynn xuyên kháng phép thấp hơn và Aurora nhảy ngắn hơn. Ưu tiên đồ và nâng sao cho Qiyana, kiểm tra tuyến trước trước khi đuổi thêm quân phụ.",changes:["da_gragas19","da_evelynn19","da_aurora19"]},
  {id:"academy-samira-qiyana",direction:"nerf",reason:"Gragas giữ tuyến trước kém hơn và Evelynn giảm bỏ qua kháng phép; Graves, Aurora cũng bị giảm. Ekko có thêm máu xám, nên có thể nâng để hỗ trợ chống chịu.",changes:["da_gragas19","da_evelynn19","da_graves19","da_aurora19","da_ekko19"]},
  {id:"academy-karthus-juggernaut",direction:"nerf",reason:"Seraphine yếu đi khi còn 1–2★ và Gragas hồi ít hơn. Ưu tiên đồ sát thương cho Karthus; dùng Seraphine cầm đồ hiệu ứng trong nhánh Dũng Sĩ.",changes:["da_seraphine19_indie","da_gragas19"]},
  {id:"academy-ashe-lulu",direction:"mixed",reason:"Tương tác Lulu trên mỗi mũi Ashe sửa từ khoảng 33,3% lên 45%, trong khi các hiệu ứng đòn đánh khác giảm về 45%. Ziggs yếu hơn lúc mở Lulu, nên tránh giữ đồ quá lâu.",changes:["da_ashe19","da_lulu19","da_ziggs19","Hyperpop"]},
  {id:"ashe-lulu-juggernauts",direction:"mixed",reason:"Ashe hưởng Lulu tốt hơn, còn hiệu ứng đòn đánh khác và Ziggs bị giảm. Khi đã nâng xong bộ đôi, ưu tiên Zac 2★ và Annie giữ hàng trước.",changes:["da_ashe19","da_lulu19","da_ziggs19"]},
  {id:"juggernaut-ashe-2",direction:"mixed",reason:"Nhánh 5 Beach Pop chỉ tận dụng sửa lỗi khi có Lulu đi cùng Ashe. Ziggs giữ máu đầu trận kém hơn, nên ưu tiên hoàn thành bộ đôi sớm rồi mới tích vàng lên 8.",changes:["da_ashe19","da_lulu19","da_ziggs19"]},
  {id:"classical-jhin",direction:"mixed",reason:"Mốc 4 Cổ Điển giảm hồi máu từ 10% xuống 8%, còn Thresh nhận thêm hồi máu đầu chiêu ở 1–2★. K’Sante và Smeech bù sức mạnh, nên chú ý hoàn thiện hàng trước sớm.",changes:["Classical","da_thresh19","da_ksante19","da_smeech19"]},
  {id:"academy-classic-rock",direction:"mixed",reason:"Varus đánh đầu trận tốt hơn và Thresh hồi đầu chiêu mạnh hơn. Mốc 4 Cổ Điển hồi ít hơn về sau, nên tránh để Thresh một mình chống cả bàn.",changes:["da_varus19","da_thresh19","Classical"]},
  {id:"illbeats-draven",direction:"mixed",reason:"Illbeats tăng xác suất rơi vàng nhưng giảm vàng mỗi mạng ở giai đoạn 4 và 6+. Yuumi tăng sát thương, còn lúc đuổi Draven 3★ nên tính vàng theo lượng thực nhận.",changes:["Illbeats","da_yuumi19"]},
  {id:"draven-viego",direction:"mixed",reason:"Illbeats thay đổi nhịp kiếm vàng, còn Twisted Fate gây sát thương tốt hơn khi lên cấp. Hoàn thiện Draven hoặc Viego 3★ theo số bản đang giữ.",changes:["Illbeats","da_twistedfate19"]},
  {id:"trickshot-draven",direction:"mixed",reason:"Twisted Fate bắn mục tiêu chính mạnh hơn, trong khi Illbeats giảm vàng mỗi mạng cuối trận. Gragas hồi ít hơn nên ưu tiên hoàn thành bộ đồ Braum sớm.",changes:["da_twistedfate19","Illbeats","da_gragas19"]},
  {id:"kaisa-titanic-hydra",direction:"mixed",reason:"Riot giảm hệ số đòn đánh của Graves, còn bàn này đặt Rìu lên Kai’Sa. Sức mạnh bàn đổi do Gragas hồi ít hơn và Twisted Fate đánh mục tiêu chính đau hơn.",changes:["da_graves19","da_gragas19","da_twistedfate19"]},
  {id:"not-solo-evelynn",direction:"mixed",reason:"Evelynn giảm bỏ qua kháng phép và Gragas hồi ít hơn. Khi gặp lõi mới của cặp Kai’Sa–Evelynn, có thể tận dụng thêm chí mạng và hiệu ứng kết liễu; Ekko cũng có thêm máu xám.",changes:["da_evelynn19","da_gragas19","da_ekko19","Hundred Percent Chance Of Slay"]},
  {id:"evelynn-kaisa-bodyguard",direction:"mixed",reason:"Nanh Nashor được tăng và K’Sante thêm lá chắn, nhưng Evelynn xuyên kháng phép thấp hơn. Có thể dùng Kai’Sa gánh chính khi đủ bản và đồ phù hợp.",changes:["da_evelynn19","da_nashorstooth","da_ksante19","Hundred Percent Chance Of Slay"]},
  {id:"academy-ahri-kda",direction:"mixed",reason:"Neeko và Lillia mạnh hơn, nhưng Gragas hồi ít hơn và Akali K/DA giảm hiệu ứng cho mục tiêu nhận thêm sát thương. Ahri cần thêm thời gian để kết liễu hàng trước.",changes:["da_neeko19","da_lillia19","da_gragas19","da_akalikda19"]},
  {id:"dancin-n-prancin-lillia",direction:"mixed",reason:"Neeko tăng sát thương, còn Gragas, Evelynn và Akali K/DA yếu đi. Lillia dùng kỹ năng riêng do lõi anh hùng đổi, nên mức tăng hồi máu kỹ năng gốc chỉ có ý nghĩa khi giữ máu trước lúc vào bài.",changes:["da_lillia19","da_neeko19","da_gragas19","da_evelynn19","da_akalikda19"]},
  {id:"k-da-reroll",direction:"mixed",reason:"Neeko tăng sát thương và Ekko trụ lâu hơn, còn Gragas hồi ít và Seraphine 2★ yếu hơn. Dồn nguồn lực cho Neeko khi đã có nhiều bản và đồ phù hợp.",changes:["da_neeko19","da_ekko19","da_gragas19","da_seraphine19_indie"]},
  {id:"senna-reroll-4",direction:"mixed",reason:"Mặt B tích Bling nhanh hơn và Ekko thêm máu xám, nhưng nhịp vàng Illbeats thay đổi. Chốt Senna dựa trên số bản và vàng thực có, thay vì chờ vàng từ hệ.",changes:["True Damage","da_ekko19","Illbeats"]},
  {id:"jazz-kayle",direction:"mixed",reason:"Kayle chốt thời lượng kỹ năng cố định 4,5 giây, còn Smeech thêm lá chắn và sát thương. Bàn mẫu có 3 Jazz; chỉ nhánh thêm đủ quân hoặc Ấn mới hưởng đổi mốc 4.",changes:["da_kayle19","da_smeech19","Jazz"]},
  {id:"data-vayne-rock-jazz",direction:"mixed",reason:"Camille và Smeech mạnh hơn, Aurora khó nhảy đến chủ lực. Dùng Aurora theo vị trí thực tế, ưu tiên bộ đồ đánh xa cho Vayne.",changes:["da_camille19","da_smeech19","da_aurora19"]},
  {id:"juggernatu-is-back",direction:"buff",reason:"Yuumi 2★ tăng sát thương đĩa và hất đổ mục tiêu chính. Ekko phụ hàng trước trụ tốt hơn, giúp Yuumi và Taliyah kéo dài giao tranh.",changes:["da_yuumi19","da_ekko19"]},
  {id:"lifeguard-on-duty-renekton",direction:"mixed",reason:"K’Sante thêm lá chắn nhưng Ashe giảm hệ số đòn đánh, và Jax mất sát thương nếu chọn nhánh EDM. Vẫn chốt Renekton 3★ trước rồi mới chọn hướng nâng cấp phụ.",changes:["da_ksante19","da_ashe19","da_jax19"]},
  {id:"tibbers-i-cant-see-the-stage",direction:"mixed",reason:"Aurora giảm tầm nhảy và K’Sante khỏe hơn. Các thay đổi sóng cổ vũ áp dụng ở Kim Cương 10 Ionic, nên khung 5–7 cần dựa vào Annie và Tibbers đã nâng sao.",changes:["da_aurora19","da_ksante19","Ionic Spark"]},
  {id:"hes-electric-kennen",direction:"mixed",reason:"K’Sante và Mundo khỏe hơn giúp Kennen kéo dài giao tranh. Nhánh dùng Seraphine giữ đồ yếu hơn ở 1–2★; nhánh Renata nhận thêm sát thương kỹ năng.",changes:["da_ksante19","da_drmundo19","da_seraphine19_indie","da_renataglasc19"]},
  {id:"jax-bard-swiftstriker",direction:"buff",reason:"Bard cầm Nanh Nashor nhận thêm 5 điểm phần trăm tốc đánh, K’Sante tăng lá chắn. Sát thương Jax chỉ giảm ở tia EDM, nên cân nhắc quân thêm cuối trận theo lực bàn.",changes:["da_nashorstooth","da_ksante19","da_jax19"]},
  {id:"pentakill",direction:"mixed",reason:"Kayle có thời lượng kỹ năng cố định và Yorick giảm hồi máu ở 3★. Nếu gặp lõi nhiệm vụ Kim Cương Pentakill, sát thương của quỷ tăng từ 10% lên 12% Máu tối đa.",changes:["da_kayle19","da_yorick19","da_19_pentakillprismatictour3"]},
  {id:"academy-kayle-juggernauts",direction:"mixed",reason:"Kayle ổn định thời lượng kỹ năng. Zac và Yorick chỉ bị giảm hồi máu khi lên 3★, nên ưu tiên hoàn thiện hàng trước 2★ khi lên cấp.",changes:["da_kayle19","da_zac19","da_yorick19"]},
  {id:"double-trouble-flex",direction:"mixed",reason:"Nhánh Viego–Briar hưởng buff đòn cường hóa của Briar; các bàn dùng Ekko được thêm máu xám. Nhánh Braum–Kai’Sa dùng Gragas hoặc Twisted Fate sẽ đổi sức mạnh theo hai quân này.",changes:["da_briar19","da_ekko19","da_gragas19","da_twistedfate19","da_18_weighttheworth2"]}
];

// Verified match-history snapshots. Each array preserves newest-first source order.
const patchMatchHistories = [
  {
    "patch": "19.2",
    "region": "EUNE",
    "player": "ARogers#EUNE",
    "url": "https://op.gg/tft/summoners/eune/ARogers-EUNE",
    "source": "MetaTFT Explorer",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&permit_filter_adjustment=false&server=EUN1",
    "consecutive": false,
    "matches": [
      {"id":"EUN1_4040940422","time":"2026-12-16T03:52:31.598Z","place":8,"comp":"","units":["da_alistar19","da_drmundo19","da_galio19","da_janna19","da_leona19","da_missfortune19","da_wukong19","da_xayah19"]},
      {"id":"EUN1_4040930772","time":"2026-12-16T03:36:42.108Z","place":8,"comp":"","units":["da_katarina19","da_leona19","da_lucian19","da_nasus19","da_swain19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "EUNE",
    "player": "Jmeeeh#immo",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/eune/Jmeeeh-immo",
    "matches": [
      {"id":"EUN1_4040937945","time":"2026-12-16T04:49:42.013Z","place":1,"comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_kennen19","da_ksante19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie","da_vi19"]},
      {"id":"EUN1_4040939723","time":"2026-12-16T04:13:20.688Z","place":8,"comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_aurora19","da_ekko19","da_evelynn19","da_gragas19","da_graves19","da_kennen19","da_ksante19","da_qiyana19"]},
      {"id":"EUN1_4040930957","time":"2026-12-16T03:30:48.928Z","place":2,"comp":"Jax · Nasus Vệ Sĩ","units":["da_bard19","da_jax19","da_kennen19","da_ksante19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie"]},
      {"id":"EUN1_4040937437","time":"2026-12-16T02:57:43.526Z","place":5,"comp":"Jinx · Ionic Spark","units":["da_annie19","da_bard19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "EUNE",
    "player": "KornjacaRade#8254",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/eune/KornjacaRade-8254",
    "matches": [
      {"id":"EUN1_4040944138","time":"2026-12-16T04:20:02.494Z","place":4,"comp":"Mordekaiser · Pentakill","units":["da_garen19","da_karthus19","da_mel19","da_mordekaiser19","da_olaf19","da_rell19","da_viego19","da_yorick19"]},
      {"id":"EUN1_4040938630","time":"2026-12-16T03:36:55.759Z","place":3,"comp":"Jinx · Ionic Spark","units":["da_annie19","da_aurora19","da_elise19","da_gwen19","da_jinx19","da_leona19","da_missfortune19","da_shyvana19","da_tibbers19"]},
      {"id":"EUN1_4040938390","time":"2026-12-16T02:53:42.482Z","place":5,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_drmundo19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"EUN1_4040883013","time":"2026-12-15T22:55:46.725Z","place":3,"comp":"Ahri · Alune","units":["da_19_ahri","da_alune19","da_garen19","da_ksante19","da_leona19","da_neeko19","da_nidalee19","da_viego19","da_yone19"]},
      {"id":"EUN1_4040843296","time":"2026-12-15T21:22:10.662Z","place":4,"comp":"","units":["da_amumu19","da_briar19","da_camille19","da_garen19","da_kayn19","da_viego19","da_yasuo19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "EUNE",
    "player": "Mordekaiser#TFT",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/eune/Mordekaiser-TFT",
    "matches": [
      {"id":"EUN1_4040942396","time":"2026-12-16T04:06:26.322Z","place":1,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19","da_zeri19"]},
      {"id":"EUN1_4040930957","time":"2026-12-16T03:30:48.928Z","place":4,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19","da_zeri19"]},
      {"id":"EUN1_4040930709","time":"2026-12-16T02:45:39.608Z","place":1,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_drmundo19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_smeech19","da_swain19","da_yorick19"]},
      {"id":"EUN1_4040883013","time":"2026-12-15T22:55:46.725Z","place":1,"comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_rell19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "EUNE",
    "player": "TTV fiskskagg#EUNE",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/eune/TTV%20fiskskagg-EUNE",
    "matches": [
      {"id":"EUN1_4040944138","time":"2026-12-16T04:20:02.494Z","place":2,"comp":"Ahri · Alune","units":["da_19_ahri","da_alune19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_nidalee19","da_viego19","da_yone19"]},
      {"id":"EUN1_4040938630","time":"2026-12-16T03:36:55.759Z","place":2,"comp":"Ahri · Alune","units":["da_19_ahri","da_alune19","da_drmundo19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_nidalee19","da_viego19","da_yone19"]},
      {"id":"EUN1_4040909467","time":"2026-12-16T00:04:03.469Z","place":3,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_smeech19","da_swain19","da_twistedfate19","da_yorick19"]},
      {"id":"EUN1_4040895751","time":"2026-12-15T23:24:25.782Z","place":3,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_smeech19","da_swain19","da_twistedfate19","da_yorick19"]},
      {"id":"EUN1_4040878645","time":"2026-12-15T22:39:00.685Z","place":4,"comp":"Jhin · Cổ Điển Jazz","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_thresh19","da_vladimir19"]},
      {"id":"EUN1_4040870078","time":"2026-12-15T22:06:37.536Z","place":7,"comp":"Locke · Aurora Jazz R&B","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]},
      {"id":"EUN1_4040845401","time":"2026-12-15T21:29:41.630Z","place":7,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "EUNE",
    "player": "Ustinamil#EUNE",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/eune/Ustinamil-EUNE",
    "matches": [
      {"id":"EUN1_4040945210","time":"2026-12-16T04:45:15.919Z","place":6,"comp":"","units":["da_galio19","da_ksante19","da_leesin19","da_missfortune19","da_rell19","da_twistedfate19","da_vladimir19","da_wukong19","da_xayah19"]},
      {"id":"EUN1_4040942396","time":"2026-12-16T04:06:26.322Z","place":2,"comp":"","units":["da_annie19","da_ashe19","da_lulu19","da_syndra19","da_taric19","da_yorick19","da_zac19","da_ziggs19"]},
      {"id":"EUN1_4040933793","time":"2026-12-16T03:09:13.212Z","place":4,"comp":"","units":["da_braum19","da_galio19","da_lucian19","da_mel19","da_smeech19","da_swain19","da_wukong19","da_xayah19","da_yuumi19"]},
      {"id":"EUN1_4040912649","time":"2026-12-16T00:27:22.626Z","place":4,"comp":"Jhin · Cổ Điển Jazz","units":["da_galio19","da_jhin19","da_katarina19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_thresh19","da_vladimir19"]},
      {"id":"EUN1_4040907272","time":"2026-12-15T23:47:48.051Z","place":5,"comp":"","units":["da_alune19","da_amumu19","da_braum19","da_ekko19","da_ksante19","da_lux19","da_malzahar19","da_neeko19"]},
      {"id":"EUN1_4040881897","time":"2026-12-15T22:46:54.105Z","place":2,"comp":"Jinx · Ionic Spark","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_katarina19","da_lucian19","da_mel19","da_shyvana19","da_smeech19","da_yuumi19"]},
      {"id":"EUN1_4040869313","time":"2026-12-15T22:10:43.465Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "buruzuai#JP1",
    "url": "https://tactics.tools/player/jp/buruzuai/JP1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618676310","time":"2026-12-16T03:28:22.935Z","place":4,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_bard19","da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie"]},
      {"id":"JP1_618673827","time":"2026-12-16T03:08:39.146Z","place":8,"comp":"","units":["da_bard19","da_illaoi19","da_locke19","da_nunu19","da_rell19","da_twistedfate19","da_viego19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "clock#9680",
    "url": "https://op.gg/tft/summoners/jp/clock-9680",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618684276","time":"2026-12-16T04:54:04.969Z","place":3,"comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_ekko19","da_ksante19","da_gragas19","da_graves19","da_aurora19"]},
      {"id":"JP1_618678979","time":"2026-12-16T04:02:52.973Z","place":4,"comp":"Jinx · Jazz","compId":"ionic-jazz","units":["da_galio19","da_braum19","da_jinx19","da_shyvana19","da_lucian19","da_annie19","da_yuumi19","da_smeech19","da_rakan19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "deu#6004",
    "url": "https://tactics.tools/player/jp/deu/6004",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677228","time":"2026-12-16T03:51:53.185Z","place":2,"comp":"Malzahar · Baron Nashor","units":["da_alune19","da_amumu19","da_baronnashor19","da_ekko19","da_ksante19","da_leona19","da_lux19","da_malzahar19"]},
      {"id":"JP1_618674495","time":"2026-12-16T03:16:10.228Z","place":5,"comp":"","units":["da_ashe19","da_bard19","da_renekton19","da_syndra19","da_taric19","da_zac19","da_zoe19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "fandel#kahn",
    "url": "https://tactics.tools/player/jp/fandel/kahn",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677228","time":"2026-12-16T03:51:53.185Z","place":8,"comp":"","units":["da_alune19","da_aphelios19","da_jax19","da_kayn19","da_leona19","da_nunu19","da_sett19","da_yone19"]},
      {"id":"JP1_618675255","time":"2026-12-16T03:22:51.736Z","place":7,"comp":"","units":["da_illaoi19","da_renekton19","da_syndra19","da_taliyah19","da_taric19","da_yuumi19","da_zac19","da_zoe19"]},
      {"id":"JP1_618670885","time":"2026-12-16T02:46:56.656Z","place":5,"comp":"Graves · Zac","units":["da_graves19","da_lucian19","da_nunu19","da_pyke19","da_renekton19","da_taliyah19","da_taric19","da_zac19","da_zoe19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "halkus9#4409",
    "url": "https://tactics.tools/player/jp/halkus9/4409",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618672804","time":"2026-12-16T03:01:16.918Z","place":4,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]},
      {"id":"JP1_618670326","time":"2026-12-16T02:17:09.063Z","place":5,"comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "player": "ishin#4635",
    "url": "https://tactics.tools/player/jp/ishin/4635",
    "source": "Tactics.tools",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&rank=GRANDMASTER%2CMASTER&permit_filter_adjustment=false&server=JP1",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618677016","place":3,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["Jax","Kennen","Seraphine","K’Sante","Lillia","Nasus","Leona","Vi"],"time":"2026-12-16T03:42:10.255Z"},
      {"id":"JP1_618672804","place":3,"comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["Kennen","Qiyana","Lillia","Evelynn","Gragas","Ekko","Aurora","Graves","Rell"],"time":"2026-12-16T03:01:16.918Z"},
      {"id":"JP1_618671241","place":2,"comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["Kennen","Qiyana","Evelynn","Ekko","Gragas","Leona","Aurora","Graves"],"time":"2026-12-16T02:21:45.480Z"},
      {"id":"tt-c94ac3c23a380dd6","place":5,"comp":"Jhin · Cổ Điển Jazz","compId":"classical-jhin","units":["K’Sante","Nasus","Thresh","Mel","Galio","Jhin","Lucian","Vladimir"]},
      {"id":"tt-199608df61f32590","place":7,"comp":"","units":["Malzahar","Braum","Neeko","Ekko","Amumu","Alune","Leona"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "iTU#III",
    "url": "https://tactics.tools/player/jp/iTU/III",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618675802","time":"2026-12-16T03:48:15.032Z","place":7,"comp":"","units":["da_bard19","da_drmundo19","da_galio19","da_jax19","da_leona19","da_rell19","da_smeech19","da_swain19","da_zeri19"]},
      {"id":"JP1_618672804","time":"2026-12-16T03:01:16.918Z","place":8,"comp":"Kayle · Mel Jazz","units":["da_graves19","da_kayle19","da_mel19","da_olaf19","da_pyke19","da_sett19","da_swain19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "khazd#JP1",
    "url": "https://tactics.tools/player/jp/khazd/JP1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618675802","time":"2026-12-16T03:48:15.032Z","place":4,"comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]},
      {"id":"JP1_618674495","time":"2026-12-16T03:16:10.228Z","place":7,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "kuronagenaihu#IKA",
    "url": "https://op.gg/tft/summoners/jp/kuronagenaihu-IKA",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618680898","time":"2026-12-16T04:24:09.032Z","place":5,"comp":"Ashe · Lulu Tốc Kích reroll","compId":"academy-ashe-lulu","units":["da_ziggs19","da_taric19","da_ashe19","da_lulu19","da_annie19","da_syndra19","da_bard19"]},
      {"id":"JP1_618678533","time":"2026-12-16T03:42:35.513Z","place":7,"comp":"Qiyana · Samira Ngoại Đạo","compId":"special-qiyana-rng","units":["da_qiyana19","da_kennen19","da_ekko19","da_gragas19","da_samira19","da_evelynn19","da_gnar19","da_graves19"]},
      {"id":"JP1_618677016","time":"2026-12-16T03:05:23.107Z","place":1,"comp":"Draven · Xạ Thuật Sư","compId":"trickshot-draven","units":["da_ksante19","da_kaisa19","da_gragas19","da_braum19","da_draven19","da_vayne19","da_leona19","da_twistedfate19","da_mel19","da_drmundo19"]},
      {"id":"JP1_618671241","time":"2026-12-16T01:46:42.444Z","place":4,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_ziggs19","da_olaf19","da_galio19","da_kayle19","da_yorick19","da_swain19","da_locke19","da_bard19"]},
      {"id":"JP1_618666245","time":"2026-12-16T00:17:43.579Z","place":2,"comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_samira19","da_gragas19","da_evelynn19","da_ekko19","da_kennen19","da_aurora19","da_graves19","da_ksante19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "ringooo#JP96",
    "url": "https://tactics.tools/player/jp/ringooo/JP96",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677228","time":"2026-12-16T03:51:53.185Z","place":7,"comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_pyke19","da_swain19","da_twistedfate19"]},
      {"id":"JP1_618673827","time":"2026-12-16T03:08:39.146Z","place":1,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_illaoi19","da_olaf19","da_swain19","da_twistedfate19","da_vayne19"]},
      {"id":"JP1_618670594","time":"2026-12-16T02:31:25.129Z","place":5,"comp":"Aphelios · Yone","units":["da_aphelios19","da_garen19","da_kayn19","da_leona19","da_twistedfate19","da_viego19","da_yasuo19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "sobachin#3150",
    "url": "https://op.gg/tft/summoners/jp/sobachin-3150",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618683304","time":"2026-12-16T04:39:38.059Z","place":8,"comp":"Vladimir · Cổ Điển","units":["da_thresh19","da_galio19","da_swain19","da_vladimir19","da_mel19","da_renataglasc19","da_jhin19","da_shyvana19"]},
      {"id":"JP1_618680561","time":"2026-12-16T04:09:58.794Z","place":6,"comp":"Alune · Garen Biên Đạo","units":["da_viego19","da_alune19","da_19_ahri","da_garen19","da_yone19","da_malzahar19","da_ksante19","da_leona19","da_nidalee19"]},
      {"id":"JP1_618677591","time":"2026-12-16T03:29:27.276Z","place":2,"comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_kennen19","da_qiyana19","da_ekko19","da_evelynn19","da_gragas19","da_graves19","da_leona19","da_aurora19"]},
      {"id":"JP1_618677016","time":"2026-12-16T03:05:23.107Z","place":8,"comp":"Alune · Garen Biên Đạo","units":["da_malzahar19","da_19_ahri","da_ksante19","da_viego19","da_garen19","da_alune19","da_yone19","da_leona19"]},
      {"id":"JP1_618673827","time":"2026-12-16T02:30:44.840Z","place":3,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_ziggs19","da_swain19","da_olaf19","da_bard19","da_kayle19","da_yorick19","da_galio19","da_locke19","da_zeri19"]},
      {"id":"JP1_618670594","time":"2026-12-16T01:54:17.616Z","place":4,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_leona19","da_garen19","da_ksante19","da_alune19","da_viego19","da_yone19","da_malzahar19","da_19_ahri"]},
      {"id":"JP1_618669133","time":"2026-12-16T01:17:45.178Z","place":3,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_leona19","da_malzahar19","da_19_ahri","da_viego19","da_ksante19","da_garen19","da_alune19","da_yone19","da_briar19"]},
      {"id":"JP1_618666245","time":"2026-12-16T00:17:43.579Z","place":7,"comp":"Bard · Amumu reroll","compId":"bardxophone","units":["da_amumu19","da_jax19","da_swain19","da_galio19","da_bard19","da_ksante19","da_mel19"]},
      {"id":"JP1_618663866","time":"2026-12-15T23:47:49.485Z","place":5,"comp":"Jhin · Cổ Điển Jazz","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_galio19","da_thresh19","da_lucian19","da_jhin19","da_mel19","da_vladimir19","da_missfortune19"]},
      {"id":"JP1_618662426","time":"2026-12-15T23:06:45.219Z","place":2,"comp":"Aurora · Alistar","compId":"alistar-aurora","units":["da_swain19","da_bard19","da_alistar19","da_galio19","da_pyke19","da_aurora19","da_locke19","da_mel19","da_samira19","da_rell19"]},
      {"id":"JP1_618661503","time":"2026-12-15T22:23:17.463Z","place":3,"comp":"Aurora · Alistar","compId":"alistar-aurora","units":["da_aurora19","da_locke19","da_alistar19","da_pyke19","da_galio19","da_bard19","da_swain19","da_mel19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "takodesu#tako",
    "url": "https://tactics.tools/player/jp/takodesu/tako",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618675255","time":"2026-12-16T03:22:51.736Z","place":2,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_drmundo19","da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie","da_yunara19"]},
      {"id":"JP1_618670885","time":"2026-12-16T02:46:56.656Z","place":3,"comp":"Graves · Zac","units":["da_graves19","da_kayle19","da_locke19","da_olaf19","da_pyke19","da_taric19","da_yorick19","da_zac19","da_zeri19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "tapi#7176",
    "url": "https://tactics.tools/player/jp/tapi/7176",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618676310","time":"2026-12-16T03:28:22.935Z","place":5,"comp":"","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"JP1_618672804","time":"2026-12-16T03:01:16.918Z","place":5,"comp":"Aphelios · Yone","units":["da_alune19","da_aphelios19","da_galio19","da_ksante19","da_kayn19","da_leona19","da_sett19","da_yone19"]},
      {"id":"JP1_618671241","time":"2026-12-16T02:21:45.480Z","place":1,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_rell19","da_shyvana19","da_smeech19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "tatty#2213",
    "url": "https://op.gg/tft/summoners/jp/tatty-2213",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618684276","time":"2026-12-16T04:54:04.969Z","place":8,"comp":"Vladimir · Zeri Jazz","compId":"classic-vladimir","units":["da_swain19","da_ksante19","da_galio19","da_bard19","da_rell19","da_vladimir19","da_nasus19","da_zeri19","da_nasus19"]},
      {"id":"JP1_618680898","time":"2026-12-16T04:24:09.032Z","place":8,"comp":"Jax · Seraphine 6 Vệ Sĩ","compId":"edm-jax","units":["da_jax19","da_lillia19","da_kennen19","da_nasus19","da_seraphine19_indie","da_leona19","da_ksante19"]},
      {"id":"JP1_618678774","time":"2026-12-16T03:53:20.599Z","place":8,"comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_gragas19","da_ksante19","da_ekko19"]},
      {"id":"JP1_618677228","time":"2026-12-16T03:14:17.918Z","place":5,"comp":"Jax · Seraphine 6 Vệ Sĩ","compId":"edm-jax","units":["da_lillia19","da_kennen19","da_jax19","da_seraphine19_indie","da_lillia19","da_leona19","da_ksante19","da_zeri19"]},
      {"id":"JP1_618670326","time":"2026-12-16T01:39:18.054Z","place":4,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_gnar19","da_zac19","da_pyke19","da_vayne19","da_graves19","da_yorick19","da_twistedfate19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "Vajra#JP2",
    "url": "https://op.gg/tft/summoners/jp/Vajra-JP2",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618674495","time":"2026-12-16T02:39:39.659Z","place":4,"comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_teemo19"]},
      {"id":"JP1_618670326","time":"2026-12-16T01:39:18.054Z","place":1,"comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_amumu19","da_kaisa19","da_braum19","da_draven19","da_twistedfate19","da_gragas19","da_vayne19","da_yorick19","da_vi19"]},
      {"id":"JP1_618667488","time":"2026-12-16T01:04:18.718Z","place":8,"comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_gragas19","da_braum19","da_olaf19","da_kaisa19","da_draven19","da_yorick19","da_twistedfate19"]},
      {"id":"JP1_618666245","time":"2026-12-16T00:17:43.579Z","place":3,"comp":"Yasuo · Yone Đồ Tể","units":["da_kayn19","da_viego19","da_yasuo19","da_ksante19","da_nidalee19","da_garen19","da_katarina19","da_yone19","da_leona19"]},
      {"id":"JP1_618662669","time":"2026-12-15T23:28:38.210Z","place":5,"comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_illaoi19","da_galio19","da_kaisa19","da_braum19","da_gragas19","da_illaoi19"]},
      {"id":"JP1_618662106","time":"2026-12-15T22:37:21.480Z","place":1,"comp":"Xayah · Ngộ Không Jazz","compId":"academy-xayah-flex","units":["da_illaoi19","da_shyvana19","da_galio19","da_xayah19","da_jinx19","da_nunu19","da_wukong19","da_lucian19","da_missfortune19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "WhoBlie#JP1",
    "url": "https://tactics.tools/player/jp/WhoBlie/JP1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618674495","time":"2026-12-16T03:16:10.228Z","place":1,"comp":"Qiyana · Evelynn","units":["da_akali_truedamage19","da_aurora19","da_ekko19","da_evelynn19","da_gragas19","da_ksante19","da_leona19","da_pyke19","da_qiyana19"]},
      {"id":"JP1_618670885","time":"2026-12-16T02:46:56.656Z","place":6,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "Yuna#FG20",
    "url": "https://tactics.tools/player/jp/Yuna/FG20",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618672655","time":"2026-12-16T02:49:10.029Z","place":3,"comp":"Viego · Briar","units":["da_briar19","da_garen19","da_kayn19","da_rakan19","da_rell19","da_viego19","da_yasuo19","da_yone19"]},
      {"id":"JP1_618671241","time":"2026-12-16T02:21:45.480Z","place":8,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_lillia19","da_nasus19","da_seraphine19_indie","da_vi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "ZeL0#JP1",
    "url": "https://tactics.tools/player/jp/ZeL0/JP1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618672655","time":"2026-12-16T02:49:10.029Z","place":8,"comp":"Jinx · Shyvana","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_senna19","da_shyvana19","da_yuumi19"]},
      {"id":"JP1_618671241","time":"2026-12-16T02:21:45.480Z","place":7,"comp":"Senna · Amumu","units":["da_akali_truedamage19","da_amumu19","da_ekko19","da_kennen19","da_missfortune19","da_senna19","da_yasuo19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "アース#earth",
    "url": "https://op.gg/tft/summoners/jp/%E3%82%A2%E3%83%BC%E3%82%B9-earth",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618680898","time":"2026-12-16T04:24:09.032Z","place":2,"comp":"Evelynn · Akali K/DA","units":["da_neeko19","da_gragas19","da_evelynn19","da_lillia19","da_ekko19","da_leona19","da_akalikda19","da_aurora19","da_qiyana19"]},
      {"id":"JP1_618678695","time":"2026-12-16T03:49:59.741Z","place":6,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_braum19","da_vayne19","da_pyke19","da_samira19","da_zac19","da_graves19"]},
      {"id":"JP1_618676310","time":"2026-12-16T02:55:04.296Z","place":1,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_braum19","da_draven19","da_vayne19","da_graves19","da_samira19","da_zac19","da_pyke19","da_twistedfate19"]},
      {"id":"JP1_618670885","time":"2026-12-16T02:09:33.510Z","place":1,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_graves19","da_vayne19","da_zac19","da_pyke19","da_samira19","da_twistedfate19","da_gnar19","da_yorick19"]},
      {"id":"JP1_618670224","time":"2026-12-16T01:34:25.576Z","place":6,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_pyke19","da_samira19","da_zac19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"JP1_618667357","time":"2026-12-16T00:56:26.024Z","place":4,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_zac19","da_braum19","da_vayne19","da_pyke19","da_samira19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"JP1_618664935","time":"2026-12-16T00:25:12.831Z","place":8,"comp":"Graves · Zac Dũng Sĩ","compId":"juggernaut-graves","units":["da_taric19","da_braum19","da_graves19","da_olaf19","da_zac19","da_qiyana19","da_pyke19","da_aurora19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "がなはる#JP1",
    "url": "https://tactics.tools/player/jp/%E3%81%8C%E3%81%AA%E3%81%AF%E3%82%8B/JP1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618675255","time":"2026-12-16T03:22:51.736Z","place":6,"comp":"Ashe · Lulu Hyperpop","units":["da_annie19","da_ashe19","da_lulu19","da_syndra19","da_taric19","da_zac19","da_ziggs19","da_zoe19"]},
      {"id":"JP1_618672804","time":"2026-12-16T03:01:16.918Z","place":7,"comp":"","units":["da_19_ahri","da_aurora19","da_evelynn19","da_garen19","da_graves19","da_ksante19","da_leona19","da_nidalee19","da_pyke19"]},
      {"id":"JP1_618670594","time":"2026-12-16T02:31:25.129Z","place":7,"comp":"","units":["da_bard19","da_galio19","da_kobuko19","da_lulu19","da_mel19","da_tristana19","da_xayah19","da_ziggs19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "なかやまじんに君#JP1",
    "url": "https://tactics.tools/player/jp/%E3%81%AA%E3%81%8B%E3%82%84%E3%81%BE%E3%81%98%E3%82%93%E3%81%AB%E5%90%9B/JP1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618675802","time":"2026-12-16T03:48:15.032Z","place":8,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_illaoi19","da_kaisa19","da_olaf19","da_swain19","da_twistedfate19"]},
      {"id":"JP1_618673827","time":"2026-12-16T03:08:39.146Z","place":2,"comp":"Qiyana · Evelynn","units":["da_akali_truedamage19","da_aurora19","da_ekko19","da_evelynn19","da_gragas19","da_ksante19","da_nunu19","da_pyke19","da_qiyana19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "ぽにやん#JP1",
    "url": "https://tactics.tools/player/jp/%E3%81%BD%E3%81%AB%E3%82%84%E3%82%93/JP1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618674495","time":"2026-12-16T03:16:10.228Z","place":3,"comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_rell19","da_swain19"]},
      {"id":"JP1_618670885","time":"2026-12-16T02:46:56.656Z","place":8,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_garen19","da_jhin19","da_lucian19","da_mel19","da_nasus19","da_renataglasc19","da_thresh19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "ポルやん最強#国王万歳",
    "url": "https://tactics.tools/player/jp/%E3%83%9D%E3%83%AB%E3%82%84%E3%82%93%E6%9C%80%E5%BC%B7/%E5%9B%BD%E7%8E%8B%E4%B8%87%E6%AD%B3",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618675802","time":"2026-12-16T03:48:15.032Z","place":2,"comp":"Jinx · Shyvana","units":["da_annie19","da_aurora19","da_elise19","da_gwen19","da_jinx19","da_nunu19","da_shyvana19","da_swain19","da_tibbers19"]},
      {"id":"JP1_618673827","time":"2026-12-16T03:08:39.146Z","place":5,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_thresh19","da_vladimir19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "マクD#1910",
    "url": "https://op.gg/tft/summoners/jp/%E3%83%9E%E3%82%AFD-1910",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618681981","time":"2026-12-16T04:42:32.767Z","place":2,"comp":"","units":["da_neeko19","da_gragas19","da_lillia19","da_evelynn19","da_ekko19","da_leona19","da_ezreal19","da_19_ahri","da_akalikda19","da_nidalee19"]},
      {"id":"JP1_618678979","time":"2026-12-16T04:02:52.973Z","place":5,"comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ksante19","da_shyvana19","da_alune19","da_yone19","da_leona19","da_aphelios19"]},
      {"id":"JP1_618677591","time":"2026-12-16T03:29:27.276Z","place":8,"comp":"","units":["da_viego19","da_amumu19","da_amumu19","da_garen19","da_nidalee19","da_viego19","da_briar19"]},
      {"id":"JP1_618676310","time":"2026-12-16T02:55:04.296Z","place":7,"comp":"Mordekaiser · Kayle Pentakill","compId":"pentakill","units":["da_olaf19","da_gnar19","da_karthus19","da_viego19","da_kayle19","da_garen19","da_mordekaiser19","da_yorick19"]},
      {"id":"JP1_618672655","time":"2026-12-16T02:13:58.845Z","place":1,"comp":"Graves · Beach Pop","compId":"beach-pop","units":["da_taric19","da_renekton19","da_illaoi19","da_graves19","da_zac19","da_yuumi19","da_taliyah19","da_rakan19","da_syndra19","da_braum19"]},
      {"id":"JP1_618670326","time":"2026-12-16T01:39:18.054Z","place":8,"comp":"Vayne · 7 Rock cấp 8","compId":"rock-lv8-pyke","units":["da_camille19","da_varus19","da_olaf19","da_swain19","da_vayne19","da_samira19","da_pyke19","da_locke19"]},
      {"id":"JP1_618665846","time":"2026-12-16T00:53:19.835Z","place":4,"comp":"Jinx · Gwen Ionic Spark","compId":"ionic-spark","units":["da_yunara19","da_elise19","da_annie19","da_briar19","da_tibbers19","da_graves19","da_shyvana19","da_jinx19","da_gwen19","da_aurora19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "りくるす#Recls",
    "url": "https://op.gg/tft/summoners/jp/%E3%82%8A%E3%81%8F%E3%82%8B%E3%81%99-Recls",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618683942","time":"2026-12-16T05:03:28.153Z","place":6,"comp":"Vladimir · Cổ Điển Jazz","units":["da_nasus19","da_thresh19","da_mel19","da_ksante19","da_lucian19","da_galio19","da_vladimir19","da_jhin19","da_bard19"]},
      {"id":"JP1_618680898","time":"2026-12-16T04:24:09.032Z","place":4,"comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_yone19","da_ksante19","da_kayn19","da_alune19","da_leona19","da_ezreal19","da_aphelios19","da_drmundo19"]},
      {"id":"JP1_618678533","time":"2026-12-16T03:42:35.513Z","place":4,"comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_galio19","da_xayah19","da_jinx19","da_wukong19","da_lucian19","da_nunu19","da_janna19","da_leesin19","da_missfortune19"]},
      {"id":"JP1_618677016","time":"2026-12-16T03:05:23.107Z","place":7,"comp":"","units":["da_galio19","da_illaoi19","da_leona19","da_lucian19","da_yuumi19","da_nidalee19","da_garen19","da_ksante19"]},
      {"id":"JP1_618672804","time":"2026-12-16T02:22:32.801Z","place":1,"comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_lucian19","da_xayah19","da_wukong19","da_jinx19","da_leesin19","da_janna19","da_rell19","da_missfortune19","da_rakan19"]},
      {"id":"JP1_618671241","time":"2026-12-16T01:46:42.444Z","place":5,"comp":"Jinx · Jazz","compId":"ionic-jazz","units":["da_jinx19","da_braum19","da_annie19","da_yuumi19","da_lucian19","da_mel19","da_galio19","da_shyvana19"]},
      {"id":"JP1_618665846","time":"2026-12-16T00:53:19.835Z","place":6,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_ziggs19","da_kayle19","da_bard19","da_galio19","da_swain19","da_olaf19","da_yorick19","da_locke19"]},
      {"id":"JP1_618666245","time":"2026-12-16T00:17:43.579Z","place":4,"comp":"Jinx · Jazz","compId":"ionic-jazz","units":["da_shyvana19","da_jinx19","da_lucian19","da_galio19","da_yuumi19","da_braum19","da_annie19","da_smeech19","da_twistedfate19"]},
      {"id":"JP1_618662817","time":"2026-12-15T23:41:03.577Z","place":7,"comp":"Ahri · Mel Jazz","compId":"kda-flex-duo","units":["da_mel19","da_19_ahri","da_swain19","da_garen19","da_drmundo19","da_leona19","da_lillia19","da_nunu19"]},
      {"id":"JP1_618662343","time":"2026-12-15T22:59:48.660Z","place":2,"comp":"Jinx · Jazz","compId":"ionic-jazz","units":["da_lucian19","da_braum19","da_galio19","da_jinx19","da_yuumi19","da_mel19","da_shyvana19","da_annie19","da_smeech19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "仮面棋士#4444",
    "url": "https://op.gg/tft/summoners/jp/%E4%BB%AE%E9%9D%A2%E6%A3%8B%E5%A3%AB-4444",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618684276","time":"2026-12-16T04:54:04.969Z","place":6,"comp":"Ahri · Mel Jazz","compId":"kda-flex-duo","units":["da_leona19","da_swain19","da_ksante19","da_bard19","da_19_ahri","da_galio19","da_mel19","da_nidalee19"]},
      {"id":"JP1_618680898","time":"2026-12-16T04:24:09.032Z","place":7,"comp":"Jinx · Shyvana","units":["da_elise19","da_lucian19","da_braum19","da_jinx19","da_galio19","da_yuumi19","da_nunu19","da_shyvana19"]},
      {"id":"JP1_618678533","time":"2026-12-16T03:42:35.513Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_vayne19","da_zac19","da_pyke19","da_taric19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"JP1_618677016","time":"2026-12-16T03:05:23.107Z","place":6,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_taric19","da_vayne19","da_zac19","da_yorick19","da_pyke19","da_graves19","da_twistedfate19"]},
      {"id":"JP1_618672804","time":"2026-12-16T02:22:32.801Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_graves19","da_yorick19","da_zac19","da_pyke19","da_twistedfate19","da_yone19"]},
      {"id":"JP1_618671241","time":"2026-12-16T01:46:42.444Z","place":3,"comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_galio19","da_pyke19","da_alistar19","da_bard19","da_leona19","da_zeri19","da_rell19","da_nunu19","da_ksante19","da_nunu19"]},
      {"id":"JP1_618667488","time":"2026-12-16T01:04:18.718Z","place":4,"comp":"Ahri · Mel Jazz","compId":"kda-flex-duo","units":["da_ksante19","da_bard19","da_galio19","da_mel19","da_swain19","da_locke19","da_leona19","da_19_ahri","da_garen19","da_smeech19"]},
      {"id":"JP1_618666442","time":"2026-12-16T00:31:55.061Z","place":5,"comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_gnar19","da_olaf19","da_qiyana19","da_gragas19","da_samira19","da_evelynn19","da_vayne19","da_yorick19"]},
      {"id":"JP1_618663947","time":"2026-12-15T23:55:09.829Z","place":6,"comp":"","units":["da_olaf19","da_annie19","da_lucian19","da_vayne19","da_xayah19","da_galio19","da_swain19","da_wukong19","da_locke19","da_twistedfate19"]},
      {"id":"JP1_618664054","time":"2026-12-15T23:16:35.150Z","place":5,"comp":"Draven · Xạ Thuật Sư","compId":"trickshot-draven","units":["da_illaoi19","da_draven19","da_kaisa19","da_galio19","da_nunu19","da_swain19","da_vayne19","da_twistedfate19"]},
      {"id":"JP1_618662106","time":"2026-12-15T22:37:21.480Z","place":6,"comp":"Jax · Bard Tốc Kích","compId":"jax-bard-swiftstriker","units":["da_jax19","da_bard19","da_galio19","da_ksante19","da_drmundo19","da_leona19","da_yuumi19","da_lucian19"]},
      {"id":"JP1_618659658","time":"2026-12-15T21:54:51.952Z","place":3,"comp":"","units":["da_lucian19","da_galio19","da_ezreal19","da_bard19","da_ziggs19","da_swain19","da_xayah19","da_rell19"]},
      {"id":"JP1_618658790","time":"2026-12-15T21:14:44.146Z","place":5,"comp":"","units":["da_braum19","da_ezreal19","da_leona19","da_ksante19","da_yuumi19","da_garen19","da_nidalee19","da_drmundo19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "才気煥発の極み#2581",
    "url": "https://tactics.tools/player/jp/%E6%89%8D%E6%B0%97%E7%85%A5%E7%99%BA%E3%81%AE%E6%A5%B5%E3%81%BF/2581",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677228","time":"2026-12-16T03:51:53.185Z","place":4,"comp":"Jinx · Shyvana","units":["da_annie19","da_gwen19","da_jinx19","da_ksante19","da_missfortune19","da_nunu19","da_shyvana19","da_tibbers19","da_vi19"]},
      {"id":"JP1_618675255","time":"2026-12-16T03:22:51.736Z","place":8,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "未来再考#9090",
    "url": "https://tactics.tools/player/jp/%E6%9C%AA%E6%9D%A5%E5%86%8D%E8%80%83/9090",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677016","time":"2026-12-16T03:42:10.255Z","place":5,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_nidalee19","da_viego19","da_yone19"]},
      {"id":"JP1_618672655","time":"2026-12-16T02:49:10.029Z","place":7,"comp":"Jinx · Shyvana","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_shyvana19","da_smeech19","da_tibbers19","da_yuumi19"]},
      {"id":"JP1_618671241","time":"2026-12-16T02:21:45.480Z","place":6,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_illaoi19","da_olaf19","da_swain19","da_vayne19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "JP",
    "player": "獣の奏者#かなちゃん",
    "url": "https://op.gg/tft/summoners/jp/%E7%8D%A3%E3%81%AE%E5%A5%8F%E8%80%85-%E3%81%8B%E3%81%AA%E3%81%A1%E3%82%83%E3%82%93",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"JP1_618683183","time":"2026-12-16T04:34:39.216Z","place":2,"comp":"Kennen · Lõi anh hùng","compId":"hes-electric-kennen","units":["da_kennen19","da_lillia19","da_nasus19","da_ksante19","da_ekko19","da_jax19","da_yasuo19","da_leona19","da_aurora19"]},
      {"id":"JP1_618678774","time":"2026-12-16T03:53:20.599Z","place":2,"comp":"Jax · Seraphine Vệ Sĩ","compId":"edm-jax","units":["da_jax19","da_lillia19","da_kennen19","da_seraphine19_indie","da_nasus19","da_ksante19","da_ekko19","da_zeri19"]},
      {"id":"JP1_618677478","time":"2026-12-16T03:25:09.845Z","place":8,"comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_elise19","da_xayah19","da_amumu19","da_jinx19","da_leesin19","da_wukong19","da_annie19","da_janna19","da_shyvana19","da_ekko19","da_missfortune19"]},
      {"id":"JP1_618676310","time":"2026-12-16T02:55:04.296Z","place":6,"comp":"Jinx · Gwen Ionic Spark","compId":"ionic-spark","units":["da_yunara19","da_annie19","da_elise19","da_jinx19","da_gwen19","da_tibbers19","da_shyvana19","da_missfortune19","da_xayah19"]},
      {"id":"JP1_618672655","time":"2026-12-16T02:13:58.845Z","place":5,"comp":"Jinx · Jazz","compId":"ionic-jazz","units":["da_braum19","da_lucian19","da_yone19","da_jinx19","da_galio19","da_shyvana19","da_annie19","da_yuumi19"]},
      {"id":"JP1_618669346","time":"2026-12-16T01:30:10.928Z","place":2,"comp":"Aurora · Alistar","compId":"alistar-aurora","units":["da_galio19","da_bard19","da_alistar19","da_pyke19","da_aurora19","da_swain19","da_mel19","da_locke19","da_rell19"]},
      {"id":"JP1_618665846","time":"2026-12-16T00:53:19.835Z","place":3,"comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_gragas19","da_ekko19","da_evelynn19","da_kennen19","da_aurora19","da_graves19","da_samira19"]},
      {"id":"JP1_618666245","time":"2026-12-16T00:17:43.579Z","place":8,"comp":"Jax · Seraphine Vệ Sĩ","compId":"edm-jax","units":["da_lillia19","da_jax19","da_seraphine19_indie","da_nasus19","da_ksante19","da_tibbers19"]},
      {"id":"JP1_618662669","time":"2026-12-15T23:28:38.210Z","place":1,"comp":"Aurora · Alistar","compId":"alistar-aurora","units":["da_bard19","da_alistar19","da_galio19","da_pyke19","da_mel19","da_swain19","da_locke19","da_aurora19","da_nunu19"]},
      {"id":"JP1_618663164","time":"2026-12-15T22:46:20.032Z","place":6,"comp":"Jinx · Jazz","compId":"ionic-jazz","units":["da_galio19","da_annie19","da_lucian19","da_shyvana19","da_jinx19","da_braum19","da_yuumi19","da_mel19","da_twistedfate19"]},
      {"id":"JP1_618661387","time":"2026-12-15T22:10:55.328Z","place":7,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_yorick19","da_zac19","da_pyke19","da_graves19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "超デカ超一撃#1211",
    "url": "https://tactics.tools/player/jp/%E8%B6%85%E3%83%87%E3%82%AB%E8%B6%85%E4%B8%80%E6%92%83/1211",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618675255","time":"2026-12-16T03:22:51.736Z","place":4,"comp":"Qiyana · Evelynn","units":["da_aurora19","da_ekko19","da_evelynn19","da_gragas19","da_kennen19","da_leona19","da_qiyana19","da_samira19"]},
      {"id":"JP1_618670885","time":"2026-12-16T02:46:56.656Z","place":4,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_illaoi19","da_kaisa19","da_olaf19","da_swain19","da_vayne19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "core#5748",
    "url": "https://tactics.tools/player/kr/core/5748",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506100635","time":"2026-12-16T01:42:13.077Z","place":4,"comp":"Jinx · Shyvana","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_rakan19","da_shyvana19","da_smeech19","da_yuumi19"]},
      {"id":"KR_8506101099","time":"2026-12-16T01:08:45.996Z","place":8,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_annie19","da_elise19","da_galio19","da_jhin19","da_lucian19","da_shyvana19","da_thresh19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "devote#KR1",
    "url": "https://op.gg/tft/summoners/kr/devote-KR1",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"KR_8506584929","place":3,"time":"2026-12-16T09:20:26.231Z","patch":"19.2","comp":"","units":["da_illaoi19","da_braum19","da_bard19","da_galio19","da_jax19","da_vi19","da_yuumi19","da_ksante19"]},
      {"id":"KR_8506551139","place":2,"time":"2026-12-16T08:42:06.421Z","patch":"19.2","comp":"","units":["da_aurora19","da_alistar19","da_pyke19","da_galio19","da_bard19","da_swain19","da_mel19","da_rell19","da_locke19"]},
      {"id":"KR_8506452772","place":1,"time":"2026-12-16T07:41:30.863Z","patch":"19.2","comp":"","units":["da_twistedfate19","da_jax19","da_amumu19","da_kennen19","da_kennen19","da_sona19","da_garen19","da_drmundo19"]},
      {"id":"KR_8506412224","place":2,"time":"2026-12-16T06:58:09.605Z","patch":"19.2","comp":"","units":["da_elise19","da_evelynn19","da_yunara19","da_missfortune19","da_jinx19","da_shyvana19","da_aurora19","da_gwen19","da_rakan19","da_sona19"]},
      {"id":"KR_8506353556","place":3,"time":"2026-12-16T06:17:23.158Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_alistar19","da_ksante19","da_alune19","da_leona19","da_aphelios19","da_sett19","da_yone19","da_drmundo19"]},
      {"id":"KR_8506320320","place":3,"time":"2026-12-16T05:38:23.181Z","patch":"19.2","comp":"","units":["da_taric19","da_zoe19","da_braum19","da_renekton19","da_zac19","da_taliyah19","da_graves19","da_yuumi19","da_nunu19"]},
      {"id":"KR_8506281035","place":3,"time":"2026-12-16T04:57:20.812Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_swain19","da_bard19","da_galio19","da_alistar19","da_pyke19","da_mel19","da_locke19","da_aurora19","da_twistedfate19"]},
      {"id":"KR_8506239369","place":3,"time":"2026-12-16T04:18:23.306Z","patch":"19.2","compId":"bardxophone","comp":"Bard · Amumu Jazz","units":["da_amumu19","da_ksante19","da_bard19","da_kennen19","da_evelynn19","da_swain19","da_galio19"]},
      {"id":"KR_8506208479","place":7,"time":"2026-12-16T03:42:13.947Z","patch":"19.2","compId":"renata-bodyguards","comp":"Renata · Vệ Sĩ","units":["da_nasus19","da_ksante19","da_kennen19","da_renataglasc19","da_jax19","da_lillia19","da_garen19","da_leona19"]},
      {"id":"KR_8506184241","place":3,"time":"2026-12-16T03:01:15.030Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_yorick19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_twistedfate19","da_graves19","da_gnar19"]},
      {"id":"KR_8506167071","place":6,"time":"2026-12-16T02:25:35.228Z","patch":"19.2","comp":"","units":["da_galio19","da_lucian19","da_mel19","da_annie19","da_jinx19","da_braum19","da_yuumi19","da_shyvana19"]},
      {"id":"KR_8506125436","place":5,"time":"2026-12-16T01:45:54.638Z","patch":"19.2","comp":"","units":["da_senna19","da_lucian19","da_galio19","da_ksante19","da_leona19","da_shyvana19","da_xayah19","da_wukong19","da_drmundo19","da_jhin19"]},
      {"id":"KR_8506100635","place":3,"time":"2026-12-16T01:05:28.809Z","patch":"19.2","comp":"","units":["da_lux19","da_annie19","da_aurora19","da_shyvana19","da_elise19","da_ekko19","da_tibbers19","da_aurora19","da_gwen19"]},
      {"id":"KR_8506096066","place":2,"time":"2026-12-16T00:25:20.974Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_sett19","da_yone19","da_ksante19","da_alune19","da_leona19","da_ezreal19","da_drmundo19","da_aphelios19"]},
      {"id":"KR_8506082259","place":4,"time":"2026-12-15T23:51:43.855Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_karthus19","da_olaf19","da_swain19","da_bard19","da_kayle19","da_galio19","da_yorick19","da_mordekaiser19"]},
      {"id":"KR_8506050997","place":7,"time":"2026-12-15T23:17:14.334Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_leona19","da_illaoi19","da_19_ahri","da_ksante19","da_garen19","da_yuumi19","da_galio19","da_lucian19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "freshZombie#KR2",
    "url": "https://tactics.tools/player/kr/freshZombie/KR2",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506186047","time":"2026-12-16T03:34:42.827Z","place":1,"comp":"","units":["da_galio19","da_pyke19","da_rakan19","da_rell19","da_samira19","da_smeech19","da_swain19","da_vayne19","da_vladimir19","da_yone19"]},
      {"id":"KR_8506094669","time":"2026-12-16T01:37:47.319Z","place":2,"comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_pyke19","da_rakan19","da_renataglasc19","da_swain19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "jjames#prac",
    "url": "https://op.gg/tft/summoners/kr/jjames-prac",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"KR_8507212426","place":4,"time":"2026-12-16T14:36:28.726Z","patch":"19.2","comp":"","units":["da_olaf19","da_varus19","da_swain19","da_camille19","da_vayne19","da_pyke19","da_yorick19","da_locke19"]},
      {"id":"KR_8507146221","place":8,"time":"2026-12-16T14:04:01.746Z","patch":"19.2","comp":"","units":["da_neeko19","da_gragas19","da_lillia19","da_seraphine19_indie","da_ekko19","da_nasus19","da_yuumi19"]},
      {"id":"KR_8507038931","place":2,"time":"2026-12-16T13:23:40.937Z","patch":"19.2","comp":"","units":["da_lillia19","da_jax19","da_seraphine19_indie","da_ksante19","da_nasus19","da_leona19","da_rell19","da_locke19"]},
      {"id":"KR_8506497560","place":1,"time":"2026-12-16T08:08:17.177Z","patch":"19.2","comp":"","units":["da_ksante19","da_jax19","da_lillia19","da_kennen19","da_nasus19","da_seraphine19_indie","da_zeri19","da_leona19","da_vi19"]},
      {"id":"KR_8506432768","place":2,"time":"2026-12-16T07:23:06.166Z","patch":"19.2","comp":"","units":["da_ziggs19","da_taric19","da_ashe19","da_annie19","da_lulu19","da_garen19","da_zac19","da_vi19","da_zeri19"]},
      {"id":"KR_8506183852","place":6,"time":"2026-12-16T03:23:52.882Z","patch":"19.2","comp":"Senna · True Damage","units":["da_kennen19","da_senna19","da_ekko19","da_missfortune19","da_yasuo19","da_leona19","da_yone19","da_vi19"]},
      {"id":"KR_8506150953","place":1,"time":"2026-12-16T02:46:22.994Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_sett19","da_yone19","da_ksante19","da_leona19","da_kayn19","da_aphelios19","da_nunu19","da_drmundo19","da_rakan19","da_19_ahri"]},
      {"id":"KR_8506132923","place":7,"time":"2026-12-16T02:13:32.188Z","patch":"19.2","compId":"zeri-fast-9","comp":"Zeri · Fast 9","units":["da_gragas19","da_vi19","da_bard19","da_drmundo19","da_galio19","da_leona19","da_jax19","da_nunu19","da_zeri19"]},
      {"id":"KR_8506124365","place":4,"time":"2026-12-16T01:39:55.955Z","patch":"19.2","comp":"Graves · Zac","units":["da_renekton19","da_taric19","da_illaoi19","da_zac19","da_pyke19","da_graves19","da_yuumi19","da_taliyah19","da_locke19"]},
      {"id":"KR_8506101402","place":1,"time":"2026-12-16T00:52:34.014Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_leona19","da_sett19","da_kayn19","da_yone19","da_ksante19","da_alune19","da_shyvana19","da_aphelios19","da_nunu19"]},
      {"id":"KR_8506075791","place":4,"time":"2026-12-16T00:16:11.099Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_taric19","da_renekton19","da_zoe19","da_zac19","da_graves19","da_taliyah19","da_pyke19","da_nunu19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "JURI#2002",
    "url": "https://tactics.tools/player/kr/JURI/2002",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506172820","time":"2026-12-16T03:42:59.401Z","place":4,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_olaf19","da_pyke19","da_samira19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"KR_8506159486","time":"2026-12-16T03:12:35.818Z","place":7,"comp":"Viego · Briar","units":["da_amumu19","da_briar19","da_camille19","da_garen19","da_kayn19","da_viego19","da_yasuo19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "Kanata#TFT",
    "url": "https://op.gg/tft/summoners/kr/Kanata-TFT",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"KR_8506272280","place":2,"time":"2026-12-16T04:51:28.643Z","patch":"19.2","compId":"edm-jax","comp":"Jax · Seraphine EDM","units":["da_jax19","da_nasus19","da_ksante19","da_seraphine19_indie","da_lillia19","da_leona19","da_kennen19","da_vi19","da_zeri19"]},
      {"id":"KR_8506228502","place":3,"time":"2026-12-16T04:12:27.025Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_bard19","da_swain19","da_alistar19","da_galio19","da_pyke19","da_locke19","da_aurora19","da_mel19"]},
      {"id":"KR_8506208479","place":8,"time":"2026-12-16T03:42:13.947Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_lucian19","da_jinx19","da_galio19","da_shyvana19","da_yuumi19","da_braum19","da_annie19","da_mel19"]},
      {"id":"KR_8506184241","place":1,"time":"2026-12-16T03:01:15.030Z","patch":"19.2","compId":"ahri-lv8","comp":"Ahri · Alune","units":["da_malzahar19","da_ksante19","da_alune19","da_viego19","da_leona19","da_19_ahri","da_garen19","da_rakan19","da_nidalee19"]},
      {"id":"KR_8506167071","place":3,"time":"2026-12-16T02:25:35.228Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_swain19","da_bard19","da_galio19","da_locke19","da_aurora19","da_alistar19","da_pyke19","da_mel19","da_aurora19"]},
      {"id":"KR_8506125436","place":4,"time":"2026-12-16T01:45:54.638Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_locke19","da_galio19","da_mel19","da_bard19","da_alistar19","da_graves19","da_aurora19","da_swain19","da_aurora19"]},
      {"id":"KR_8506094669","place":1,"time":"2026-12-16T00:59:18.912Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_qiyana19","da_ksante19","da_evelynn19","da_kennen19","da_gragas19","da_ekko19","da_aurora19","da_graves19","da_pyke19"]},
      {"id":"KR_8506096066","place":5,"time":"2026-12-16T00:25:20.974Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_galio19","da_mel19","da_aurora19","da_pyke19","da_swain19","da_alistar19","da_bard19","da_locke19"]},
      {"id":"KR_8506071386","place":4,"time":"2026-12-15T23:38:52.303Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_taric19","da_olaf19","da_vayne19","da_graves19","da_zac19","da_pyke19","da_yorick19","da_twistedfate19","da_gnar19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "KAST#KR1",
    "url": "https://op.gg/tft/summoners/kr/KAST-KR1",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"KR_8506257600","place":2,"time":"2026-12-16T04:45:42.119Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_qiyana19","da_gragas19","da_evelynn19","da_kennen19","da_ekko19","da_ksante19","da_graves19","da_kaisa19","da_aurora19"]},
      {"id":"KR_8506222640","place":4,"time":"2026-12-16T04:03:49.770Z","patch":"19.2","comp":"Graves · Zac","units":["da_olaf19","da_kayle19","da_taric19","da_yorick19","da_zac19","da_pyke19","da_locke19","da_graves19","da_xayah19"]},
      {"id":"KR_8506183852","place":1,"time":"2026-12-16T03:23:52.882Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa","units":["da_braum19","da_kaisa19","da_draven19","da_swain19","da_vayne19","da_olaf19","da_twistedfate19","da_illaoi19"]},
      {"id":"KR_8506180057","place":4,"time":"2026-12-16T02:50:37.412Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_19_ahri","da_lucian19","da_leona19","da_garen19","da_yuumi19","da_illaoi19","da_rell19","da_ksante19","da_sett19"]},
      {"id":"KR_8506132923","place":1,"time":"2026-12-16T02:13:32.188Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa","units":["da_olaf19","da_gragas19","da_yorick19","da_kaisa19","da_draven19","da_braum19","da_gnar19","da_twistedfate19","da_mel19"]},
      {"id":"KR_8506113889","place":7,"time":"2026-12-16T01:34:44.191Z","patch":"19.2","comp":"","units":["da_amumu19","da_galio19","da_bard19","da_ziggs19","da_jax19","da_renekton19","da_ksante19"]},
      {"id":"KR_8506094669","place":7,"time":"2026-12-16T00:59:18.912Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_galio19","da_garen19","da_ksante19","da_yuumi19","da_19_ahri","da_lucian19","da_leona19"]},
      {"id":"KR_8506096066","place":6,"time":"2026-12-16T00:25:20.974Z","patch":"19.2","compId":"bardxophone","comp":"Bard · Amumu Jazz","units":["da_galio19","da_bard19","da_jax19","da_ksante19","da_amumu19","da_swain19","da_mel19"]},
      {"id":"KR_8506082259","place":6,"time":"2026-12-15T23:51:43.855Z","patch":"19.2","comp":"","units":["da_bard19","da_kayle19","da_swain19","da_galio19","da_pyke19","da_mel19","da_olaf19","da_yorick19"]},
      {"id":"KR_8506067110","place":2,"time":"2026-12-15T23:10:59.292Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_qiyana19","da_evelynn19","da_gragas19","da_kennen19","da_ekko19","da_ksante19","da_akali_truedamage19","da_yasuo19"]},
      {"id":"KR_8506058423","place":5,"time":"2026-12-15T22:40:18.625Z","patch":"19.2","compId":"ionic-spark","comp":"Jinx · Shyvana Ionic Spark","units":["da_elise19","da_annie19","da_shyvana19","da_jinx19","da_briar19","da_aurora19","da_gwen19","da_missfortune19","da_rell19","da_sona19"]},
      {"id":"KR_8506034995","place":2,"time":"2026-12-15T22:03:03.242Z","patch":"19.2","compId":"gu-feng","comp":"Xayah · Cổ Phong","units":["da_xayah19","da_ksante19","da_wukong19","da_janna19","da_alune19","da_drmundo19","da_missfortune19","da_leona19","da_leesin19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "late night chess#TFT",
    "url": "https://tactics.tools/player/kr/late%20night%20chess/TFT",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506159486","time":"2026-12-16T03:12:35.818Z","place":4,"comp":"Kayle · Yorick Tốc Kích","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_yorick19","da_zeri19","da_ziggs19"]},
      {"id":"KR_8506094669","time":"2026-12-16T01:37:47.319Z","place":8,"comp":"Jinx · Shyvana","units":["da_annie19","da_briar19","da_elise19","da_jinx19","da_ksante19","da_lux19","da_shyvana19","da_yunara19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "Maladjust#1rdie",
    "url": "https://tactics.tools/player/kr/Maladjust/1rdie",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506180057","time":"2026-12-16T03:25:58.600Z","place":2,"comp":"","units":["da_galio19","da_illaoi19","da_janna19","da_leesin19","da_lucian19","da_smeech19","da_wukong19","da_xayah19","da_yuumi19"]},
      {"id":"KR_8506089782","time":"2026-12-16T01:21:27.082Z","place":4,"comp":"Mordekaiser · Pentakill","units":["da_garen19","da_karthus19","da_mel19","da_mordekaiser19","da_olaf19","da_viego19","da_yone19","da_yorick19"]},
      {"id":"KR_8506075791","time":"2026-12-16T00:52:44.173Z","place":8,"comp":"","units":["da_akalikda19","da_gragas19","da_leona19","da_lillia19","da_neeko19","da_seraphine19_indie"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "NAVI Jip pok#navi",
    "url": "https://tactics.tools/player/kr/NAVI%20Jip%20pok/navi",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-a3d3a6aae35fca8d","place":5,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["Olaf","Taric","Zac","Pyke","Twisted Fate","Vayne","Graves","Yorick"]},
      {"id":"tt-ba8ed3b6a60b20b6","place":1,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["K’Sante","Malzahar","Viego","Alune","Yone","Garen","Leona","Ahri","Nidalee","Rell"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "Serein#kr2",
    "url": "https://tactics.tools/player/kr/Serein/kr2",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506184241","time":"2026-12-16T03:38:27.935Z","place":4,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_galio19","da_jax19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"KR_8506167071","time":"2026-12-16T03:01:33.757Z","place":4,"comp":"Draven · Kai’Sa","units":["da_amumu19","da_braum19","da_draven19","da_gnar19","da_gragas19","da_kaisa19","da_olaf19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "SIHYUN#123",
    "url": "https://tactics.tools/player/kr/SIHYUN/123",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506185289","time":"2026-12-16T03:42:54.321Z","place":6,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie","da_vi19"]},
      {"id":"KR_8506096066","time":"2026-12-16T01:02:22.855Z","place":1,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_illaoi19","da_kaisa19","da_olaf19","da_swain19","da_twistedfate19","da_vayne19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "Ssangyeop#1234",
    "url": "https://tactics.tools/player/kr/Ssangyeop/1234",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-bd806f6d064060b2","place":3,"comp":"Evelynn · Kai’Sa","compId":"not-solo-evelynn","units":["Gragas","Evelynn","Samira","Ekko","Leona","Kai’Sa","K’Sante"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "Teukhan#KR1",
    "url": "https://tactics.tools/player/kr/Teukhan/KR1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506192366","time":"2026-12-16T03:52:58.120Z","place":5,"comp":"Jinx · Shyvana","units":["da_elise19","da_janna19","da_jinx19","da_leesin19","da_lux19","da_rell19","da_shyvana19","da_wukong19","da_xayah19"]},
      {"id":"KR_8506159486","time":"2026-12-16T03:12:35.818Z","place":2,"comp":"Kayle · Yorick Tốc Kích","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_yorick19","da_zeri19","da_ziggs19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "강선종#KR1",
    "url": "https://tactics.tools/player/kr/%EA%B0%95%EC%84%A0%EC%A2%85/KR1",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-fd43510b829f658f","place":5,"comp":"Draven · Kai’Sa","units":["Gnar","Olaf","Kai’Sa","Draven","Gragas","Braum","Vayne","Yorick"]},
      {"id":"tt-bef555d890d76971","place":3,"comp":"Bard · Amumu Jazz","units":["Amumu","Jax","K’Sante","Bard","Galio","Swain","Mel","Ziggs"]},
      {"id":"tt-bd8b9d9ec224f484","place":1,"comp":"Senna · True Damage","units":["Ekko","Senna","Qiyana","Akali","Braum","Yasuo","Miss Fortune","Twisted Fate","Samira","Pyke"]},
      {"id":"tt-d82f4b282096ffd2","place":7,"comp":"Draven · Kai’Sa","units":["Gnar","Draven","Olaf","Kai’Sa","Vayne","Braum","Zac","Yorick"]},
      {"id":"tt-d764e8cda1fcbb9a","place":6,"comp":"Jinx · Ionic Spark","units":["Shyvana","Lux","Elise","Annie","Jinx","Tibbers","K’Sante","Gwen"]},
      {"id":"tt-1298fe6b1ae78af5","place":4,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["Kennen","Jax","Seraphine","K’Sante","Nasus","Lillia","Tibbers","Vi","Bard"]},
      {"id":"tt-b5bec855317dbc24","place":3,"comp":"Ashe · Lulu Tốc Kích","compId":"academy-ashe-lulu","units":["Ziggs","Ashe","Annie","Lulu","Syndra","Taric","Zac","Nidalee","Vi"]},
      {"id":"tt-9c2016725f12d6db","place":4,"comp":"Jhin · Cổ Điển","compId":"classical-jhin","units":["Lucian","K’Sante","Galio","Thresh","Nasus","Jhin","Vladimir","Mel","Smeech"]},
      {"id":"tt-78c91a6e111bb976","place":3,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["Yone","Leona","Alune","Garen","Ahri","K’Sante","Malzahar","Viego"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "궁디이잉#KR1",
    "url": "https://op.gg/tft/summoners/kr/%EA%B6%81%EB%94%94%EC%9D%B4%EC%9E%89-KR1",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"KR_8506272280","place":6,"time":"2026-12-16T04:51:28.643Z","patch":"19.2","comp":"","units":["da_ksante19","da_nasus19","da_thresh19","da_thresh19","da_swain19","da_vladimir19","da_jhin19","da_lucian19","da_smeech19","da_missfortune19"]},
      {"id":"KR_8506228502","place":5,"time":"2026-12-16T04:12:27.025Z","patch":"19.2","compId":"pentakill","comp":"Kayle · Mordekaiser Pentakill","units":["da_olaf19","da_swain19","da_kayle19","da_karthus19","da_mordekaiser19","da_yorick19","da_locke19","da_galio19","da_mordekaiser19"]},
      {"id":"KR_8506172820","place":5,"time":"2026-12-16T03:07:56.282Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_qiyana19","da_sett19","da_yunara19","da_gragas19","da_ekko19","da_evelynn19","da_kennen19","da_bard19","da_galio19"]},
      {"id":"KR_8506167071","place":2,"time":"2026-12-16T02:25:35.228Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_gragas19","da_kennen19","da_qiyana19","da_evelynn19","da_lux19","da_ekko19","da_ksante19","da_twistedfate19"]},
      {"id":"KR_8506139389","place":8,"time":"2026-12-16T01:55:22.613Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_ezreal19","da_kennen19","da_ekko19","da_qiyana19","da_evelynn19","da_gragas19","da_yasuo19"]},
      {"id":"KR_8506111563","place":3,"time":"2026-12-16T01:15:01.763Z","patch":"19.2","comp":"","units":["da_bard19","da_galio19","da_seraphine19_indie","da_swain19","da_mel19","da_ksante19","da_jax19","da_lucian19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "그리드#12345",
    "url": "https://op.gg/tft/summoners/kr/%EA%B7%B8%EB%A6%AC%EB%93%9C-12345",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"KR_8506165827","place":1,"time":"2026-12-16T02:54:51.614Z","patch":"19.2","compId":"gu-feng","comp":"Xayah · Cổ Phong","units":["da_sett19","da_xayah19","da_jinx19","da_shyvana19","da_leesin19","da_wukong19","da_janna19","da_rakan19","da_lux19","da_sona19"]},
      {"id":"KR_8506132923","place":4,"time":"2026-12-16T02:13:32.188Z","patch":"19.2","comp":"Graves · Zac","units":["da_taric19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_zeri19","da_locke19","da_swain19"]},
      {"id":"KR_8506101099","place":3,"time":"2026-12-16T00:35:44.723Z","patch":"19.2","compId":"classical-jhin","comp":"Jhin · Thresh Cổ Điển","units":["da_lucian19","da_jhin19","da_thresh19","da_malzahar19","da_galio19","da_vladimir19","da_karthus19","da_smeech19","da_viego19","da_sona19"]},
      {"id":"KR_8506085308","place":2,"time":"2026-12-15T23:57:15.489Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_bard19","da_kayle19","da_olaf19","da_swain19","da_galio19","da_yorick19","da_locke19","da_mel19","da_zeri19","da_nunu19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "근연만화#TFT",
    "url": "https://tactics.tools/player/kr/%EA%B7%BC%EC%97%B0%EB%A7%8C%ED%99%94/TFT",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506180057","time":"2026-12-16T03:25:58.600Z","place":6,"comp":"Ashe · Lulu Hyperpop","units":["da_annie19","da_ashe19","da_lulu19","da_syndra19","da_taric19","da_ziggs19"]},
      {"id":"KR_8506094669","time":"2026-12-16T01:37:47.319Z","place":4,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie","da_vi19","da_zeri19"]},
      {"id":"KR_8506096066","time":"2026-12-16T01:02:22.855Z","place":7,"comp":"","units":["da_galio19","da_gragas19","da_jax19","da_leona19","da_lucian19","da_missfortune19","da_nidalee19","da_sona19","da_swain19","da_swain19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "끼룩끼룩단#KR2",
    "url": "https://tactics.tools/player/kr/%EB%81%BC%EB%A3%A9%EB%81%BC%EB%A3%A9%EB%8B%A8/KR2",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506177698","time":"2026-12-16T03:46:16.770Z","place":4,"comp":"","units":["da_annie19","da_gwen19","da_jinx19","da_missfortune19","da_nunu19","da_rell19","da_shyvana19","da_tibbers19","da_vi19","da_yunara19"]},
      {"id":"KR_8506159486","time":"2026-12-16T03:12:35.818Z","place":6,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_nidalee19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "나는야멋쟁이#1234",
    "url": "https://tactics.tools/player/kr/%EB%82%98%EB%8A%94%EC%95%BC%EB%A9%8B%EC%9F%81%EC%9D%B4/1234",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506165827","time":"2026-12-16T03:31:49.432Z","place":6,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_gnar19","da_gragas19","da_kaisa19","da_olaf19","da_twistedfate19","da_yorick19"]},
      {"id":"KR_8506100635","time":"2026-12-16T01:42:13.077Z","place":8,"comp":"Viego · Briar","units":["da_amumu19","da_briar19","da_camille19","da_katarina19","da_kayn19","da_viego19","da_yasuo19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "난 슬플때 풀캠을 돌아#매일매일",
    "url": "https://tactics.tools/player/kr/%EB%82%9C%20%EC%8A%AC%ED%94%8C%EB%95%8C%20%ED%92%80%EC%BA%A0%EC%9D%84%20%EB%8F%8C%EC%95%84/%EB%A7%A4%EC%9D%BC%EB%A7%A4%EC%9D%BC",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506192366","time":"2026-12-16T03:52:58.120Z","place":6,"comp":"Graves · Zac","units":["da_graves19","da_olaf19","da_taric19","da_yorick19","da_zac19"]},
      {"id":"KR_8506159486","time":"2026-12-16T03:12:35.818Z","place":1,"comp":"Evelynn · Kai’Sa","compId":"not-solo-evelynn","units":["da_akalikda19","da_ekko19","da_evelynn19","da_gragas19","da_kaisa19","da_leona19","da_lillia19","da_malzahar19","da_samira19"]},
      {"id":"KR_8506089782","time":"2026-12-16T01:21:27.082Z","place":1,"comp":"Jinx · Shyvana","units":["da_aurora19","da_elise19","da_gwen19","da_jinx19","da_ksante19","da_missfortune19","da_pyke19","da_shyvana19","da_tibbers19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "띵 땡#KR1",
    "url": "https://tactics.tools/player/kr/%EB%9D%B5%20%EB%95%A1/KR1",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-2b45ee3bb0389d37","place":8,"comp":"","units":["Draven","Nasus","Galio","K’Sante","Bard","Smeech","Vladimir","Mel","Rell"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "발 명#1234",
    "url": "https://tactics.tools/player/kr/%EB%B0%9C%20%EB%AA%85/1234",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506180057","time":"2026-12-16T03:25:58.600Z","place":8,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_kaisa19","da_olaf19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"KR_8506132923","time":"2026-12-16T02:48:47.466Z","place":5,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "베이비몬스터#CHOOM",
    "url": "https://tactics.tools/player/kr/%EB%B2%A0%EC%9D%B4%EB%B9%84%EB%AA%AC%EC%8A%A4%ED%84%B0/CHOOM",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506171812","time":"2026-12-16T03:37:10.677Z","place":8,"comp":"Qiyana · Evelynn","units":["da_ekko19","da_evelynn19","da_ezreal19","da_gragas19","da_graves19","da_ksante19","da_kennen19","da_qiyana19"]},
      {"id":"KR_8506139389","time":"2026-12-16T02:32:26.123Z","place":6,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "삼  디#KR2",
    "url": "https://tactics.tools/player/kr/%EC%82%BC%20%20%EB%94%94/KR2",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-a8ee725259df6b8b","place":3,"comp":"Renata · Jax","units":["Lillia","Kennen","Renata Glasc","Nasus","K’Sante","Jax","Ahri"]},
      {"id":"tt-8fb86a1b2e5ed539","place":1,"comp":"Mordekaiser · 7 Pentakill","units":["Olaf","Viego","Karthus","Yorick","Mordekaiser","Yone","Rell","Mel","Nidalee","Rakan"]},
      {"id":"tt-f9aabc78f533af43","place":6,"comp":"Viego · Briar","units":["Viego","Kayn","Briar","Yorick","Amumu","Olaf","Yone","Garen"]},
      {"id":"tt-9ae0186cb9b946aa","place":1,"comp":"","units":["Jax","Lillia","Ashe","Taric","Gragas","Ahri","Syndra","Zac","Graves"]},
      {"id":"tt-8c371bd6866d732c","place":5,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["K’Sante","Garen","Malzahar","Leona","Alune","Ahri","Nidalee","Dr. Mundo","Viego"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "새 벽#SOOP",
    "url": "https://tactics.tools/player/kr/%EC%83%88%20%EB%B2%BD/SOOP",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506100635","time":"2026-12-16T01:42:13.077Z","place":5,"comp":"Graves · Zac","units":["da_graves19","da_illaoi19","da_renekton19","da_taliyah19","da_taric19","da_vladimir19","da_yuumi19","da_zac19","da_zoe19"]},
      {"id":"KR_8506096066","time":"2026-12-16T01:02:22.855Z","place":4,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_rakan19","da_thresh19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "슥슥이#1711",
    "url": "https://op.gg/tft/summoners/kr/%EC%8A%A5%EC%8A%A5%EC%9D%B4-1711",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"KR_8506228502","place":1,"time":"2026-12-16T04:12:27.025Z","patch":"19.2","compId":"bardxophone","comp":"Bard · Amumu Jazz","units":["da_galio19","da_ksante19","da_amumu19","da_bard19","da_swain19","da_jax19","da_mel19","da_lucian19"]},
      {"id":"KR_8506199490","place":2,"time":"2026-12-16T03:31:40.408Z","patch":"19.2","compId":"malzahar-reroll-3","comp":"Malzahar · Baron Nashor","units":["da_ekko19","da_malzahar19","da_braum19","da_amumu19","da_yuumi19","da_baronnashor19","da_alune19"]},
      {"id":"KR_8506184241","place":6,"time":"2026-12-16T03:01:15.030Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa","units":["da_kaisa19","da_gragas19","da_gnar19","da_draven19","da_braum19","da_amumu19","da_twistedfate19"]},
      {"id":"KR_8506155268","place":3,"time":"2026-12-16T02:21:32.312Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_olaf19","da_swain19","da_kayle19","da_pyke19","da_galio19","da_yorick19","da_mel19","da_bard19","da_locke19"]},
      {"id":"KR_8506111563","place":2,"time":"2026-12-16T01:15:01.763Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa","units":["da_kaisa19","da_gragas19","da_draven19","da_braum19","da_gnar19","da_amumu19","da_vayne19","da_illaoi19"]},
      {"id":"KR_8506082987","place":5,"time":"2026-12-16T00:38:49.784Z","patch":"19.2","comp":"","units":["da_braum19","da_amumu19","da_ekko19","da_alune19","da_malzahar19","da_leona19","da_yuumi19","da_neeko19"]},
      {"id":"KR_8506070238","place":3,"time":"2026-12-15T23:23:42.170Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_olaf19","da_swain19","da_kayle19","da_galio19","da_yorick19","da_bard19","da_mel19","da_locke19","da_yone19","da_kayn19"]},
      {"id":"KR_8506043750","place":2,"time":"2026-12-15T22:38:30.852Z","patch":"19.2","compId":"academy-ashe-lulu","comp":"Ashe · Lulu Hyperpop","units":["da_ziggs19","da_taric19","da_annie19","da_lulu19","da_ashe19","da_syndra19","da_renekton19","da_zac19","da_yorick19"]},
      {"id":"KR_8506038803","place":4,"time":"2026-12-15T21:57:53.547Z","patch":"19.2","comp":"","units":["da_olaf19","da_taric19","da_karthus19","da_ekko19","da_annie19","da_zac19","da_nunu19","da_yorick19","da_galio19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "여쩌리#KR1",
    "url": "https://tactics.tools/player/kr/%EC%97%AC%EC%A9%8C%EB%A6%AC/KR1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506180057","time":"2026-12-16T03:25:58.600Z","place":3,"comp":"","units":["da_braum19","da_olaf19","da_taliyah19","da_taric19","da_vi19","da_yorick19","da_yuumi19","da_zac19"]},
      {"id":"KR_8506089782","time":"2026-12-16T01:21:27.082Z","place":6,"comp":"Ashe · Lulu Hyperpop","units":["da_annie19","da_ashe19","da_lulu19","da_syndra19","da_taric19","da_yorick19","da_ziggs19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "용서해라#무 케",
    "url": "https://tactics.tools/player/kr/%EC%9A%A9%EC%84%9C%ED%95%B4%EB%9D%BC/%EB%AC%B4%20%EC%BC%80",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506159486","time":"2026-12-16T03:12:35.818Z","place":8,"comp":"Draven · Kai’Sa","units":["da_amumu19","da_braum19","da_draven19","da_gnar19","da_gragas19","da_kaisa19","da_vayne19"]},
      {"id":"KR_8506132923","time":"2026-12-16T02:48:47.466Z","place":8,"comp":"","units":["da_evelynn19","da_gragas19","da_leona19","da_lillia19","da_neeko19","da_seraphine19_indie"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "윤보링#BORI",
    "url": "https://tactics.tools/player/kr/%EC%9C%A4%EB%B3%B4%EB%A7%81/BORI",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506100635","time":"2026-12-16T01:42:13.077Z","place":1,"comp":"Xayah · Cổ Phong","units":["da_bard19","da_galio19","da_illaoi19","da_janna19","da_leesin19","da_lucian19","da_rell19","da_wukong19","da_xayah19","da_yuumi19"]},
      {"id":"KR_8506101099","time":"2026-12-16T01:08:45.996Z","place":5,"comp":"Xayah · Cổ Phong","units":["da_galio19","da_lucian19","da_olaf19","da_smeech19","da_swain19","da_taliyah19","da_wukong19","da_xayah19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "작은거인#SOOP",
    "url": "https://tactics.tools/player/kr/%EC%9E%91%EC%9D%80%EA%B1%B0%EC%9D%B8/SOOP",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506139389","time":"2026-12-16T02:32:26.123Z","place":5,"comp":"","units":["da_19_ahri","da_garen19","da_kobuko19","da_lulu19","da_seraphine19_indie","da_swain19","da_teemo19","da_tristana19","da_ziggs19"]},
      {"id":"KR_8506101099","time":"2026-12-16T01:08:45.996Z","place":4,"comp":"Kayle · Mel Jazz","units":["da_galio19","da_jax19","da_kayle19","da_mel19","da_mordekaiser19","da_olaf19","da_pyke19","da_swain19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "클레스메이트#KR1",
    "url": "https://tactics.tools/player/kr/%ED%81%B4%EB%A0%88%EC%8A%A4%EB%A9%94%EC%9D%B4%ED%8A%B8/KR1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506165827","time":"2026-12-16T03:31:49.432Z","place":3,"comp":"Mordekaiser · Pentakill","units":["da_garen19","da_mel19","da_mordekaiser19","da_nidalee19","da_olaf19","da_rell19","da_viego19","da_yone19","da_yorick19"]},
      {"id":"KR_8506132923","time":"2026-12-16T02:48:47.466Z","place":2,"comp":"","units":["da_drmundo19","da_garen19","da_jax19","da_kayle19","da_leona19","da_mordekaiser19","da_nidalee19","da_olaf19","da_vi19"]},
      {"id":"KR_8506094669","time":"2026-12-16T01:37:47.319Z","place":5,"comp":"Viego · Briar","units":["da_amumu19","da_briar19","da_camille19","da_kayn19","da_viego19","da_yasuo19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "하루카#KR1",
    "url": "https://op.gg/tft/summoners/kr/%ED%95%98%EB%A3%A8%EC%B9%B4-KR1",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"KR_8506253315","place":7,"time":"2026-12-16T04:36:07.630Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_syndra19","da_renekton19","da_illaoi19","da_taric19","da_yuumi19","da_zac19","da_taliyah19","da_graves19"]},
      {"id":"KR_8506215571","place":3,"time":"2026-12-16T03:54:33.519Z","patch":"19.2","compId":"academy-ashe-lulu","comp":"Ashe · Lulu Hyperpop","units":["da_taric19","da_ziggs19","da_ashe19","da_lulu19","da_syndra19","da_annie19","da_zac19","da_taliyah19","da_vi19","da_renataglasc19"]},
      {"id":"KR_8506177698","place":1,"time":"2026-12-16T03:12:59.474Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_kennen19","da_qiyana19","da_evelynn19","da_ekko19","da_ksante19","da_gragas19","da_aurora19","da_graves19"]},
      {"id":"KR_8506159486","place":5,"time":"2026-12-16T02:36:37.664Z","patch":"19.2","compId":"bardxophone","comp":"Bard · Amumu Jazz","units":["da_jax19","da_amumu19","da_swain19","da_galio19","da_mel19","da_bard19","da_ksante19"]},
      {"id":"KR_8506139389","place":2,"time":"2026-12-16T01:55:22.613Z","patch":"19.2","compId":"ahri-lv8","comp":"Ahri · Alune","units":["da_malzahar19","da_ksante19","da_alune19","da_viego19","da_yone19","da_19_ahri","da_garen19","da_nidalee19","da_leona19","da_rell19"]},
      {"id":"KR_8506111563","place":1,"time":"2026-12-16T01:15:01.763Z","patch":"19.2","compId":"edm-jax","comp":"Jax · Seraphine EDM","units":["da_lillia19","da_seraphine19_indie","da_jax19","da_ksante19","da_nasus19","da_vi19","da_ziggs19","da_leona19"]},
      {"id":"KR_8506089782","place":8,"time":"2026-12-16T00:46:25.042Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_gragas19","da_kennen19","da_qiyana19","da_evelynn19","da_ksante19","da_ekko19","da_graves19"]},
      {"id":"KR_8506069807","place":5,"time":"2026-12-16T00:07:40.030Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_taric19","da_illaoi19","da_renekton19","da_syndra19","da_zac19","da_taliyah19","da_graves19","da_yuumi19","da_mel19"]},
      {"id":"KR_8506063822","place":8,"time":"2026-12-15T23:33:22.319Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_taric19","da_olaf19","da_vayne19","da_pyke19","da_zac19","da_graves19","da_yorick19"]},
      {"id":"KR_8506058597","place":5,"time":"2026-12-15T22:55:58.530Z","patch":"19.2","compId":"classical-jhin","comp":"Jhin · Thresh Cổ Điển","units":["da_nasus19","da_ksante19","da_thresh19","da_galio19","da_lucian19","da_mel19","da_vladimir19","da_jhin19"]},
      {"id":"KR_8506050387","place":4,"time":"2026-12-15T22:22:32.990Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_lillia19","da_nasus19","da_kennen19","da_seraphine19_indie","da_ksante19","da_ziggs19"]},
      {"id":"KR_8506036769","place":2,"time":"2026-12-15T21:43:02.672Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_qiyana19","da_gragas19","da_kennen19","da_evelynn19","da_ekko19","da_ksante19","da_graves19","da_aurora19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "하스스톤투기장장인#9320",
    "url": "https://tactics.tools/player/kr/%ED%95%98%EC%8A%A4%EC%8A%A4%ED%86%A4%ED%88%AC%EA%B8%B0%EC%9E%A5%EC%9E%A5%EC%9D%B8/9320",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506186047","time":"2026-12-16T03:34:42.827Z","place":3,"comp":"Jinx · Shyvana","units":["da_annie19","da_aurora19","da_elise19","da_gwen19","da_jinx19","da_leona19","da_missfortune19","da_shyvana19","da_tibbers19"]},
      {"id":"KR_8506167071","time":"2026-12-16T03:01:33.757Z","place":5,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_rakan19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "호빵맨지환이#KR1",
    "url": "https://op.gg/tft/summoners/kr/%ED%98%B8%EB%B9%B5%EB%A7%A8%EC%A7%80%ED%99%98%EC%9D%B4-KR1",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"KR_8506139389","place":4,"time":"2026-12-16T01:55:22.613Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_annie19","da_galio19","da_lucian19","da_shyvana19","da_jinx19","da_braum19","da_yuumi19","da_smeech19","da_mel19"]},
      {"id":"KR_8506111563","place":5,"time":"2026-12-16T01:15:01.763Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_ekko19","da_qiyana19","da_kennen19","da_evelynn19","da_gragas19","da_ksante19","da_aurora19","da_neeko19"]},
      {"id":"KR_8506101099","place":2,"time":"2026-12-16T00:35:44.723Z","patch":"19.2","compId":"pentakill","comp":"Kayle · Mordekaiser Pentakill","units":["da_olaf19","da_karthus19","da_yorick19","da_swain19","da_kayle19","da_viego19","da_mordekaiser19","da_nunu19","da_locke19"]},
      {"id":"KR_8506082259","place":2,"time":"2026-12-15T23:51:43.855Z","patch":"19.2","compId":"classical-jhin","comp":"Jhin · Thresh Cổ Điển","units":["da_nasus19","da_thresh19","da_galio19","da_vladimir19","da_jhin19","da_ksante19","da_mel19","da_lucian19","da_missfortune19","da_rakan19"]},
      {"id":"KR_8506067110","place":1,"time":"2026-12-15T23:10:59.292Z","patch":"19.2","compId":"ahri-lv8","comp":"Ahri · Alune","units":["da_ksante19","da_yone19","da_alune19","da_19_ahri","da_leona19","da_rell19","da_garen19","da_nidalee19","da_drmundo19"]},
      {"id":"KR_8506058423","place":7,"time":"2026-12-15T22:40:18.625Z","patch":"19.2","comp":"","units":["da_gnar19","da_olaf19","da_samira19","da_vladimir19","da_swain19","da_yorick19","da_smeech19","da_galio19","da_pyke19","da_sona19"]},
      {"id":"KR_8506034995","place":5,"time":"2026-12-15T22:03:03.242Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_olaf19","da_kayle19","da_bard19","da_galio19","da_locke19","da_yorick19","da_swain19","da_mel19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "화 경#완 숙",
    "url": "https://tactics.tools/player/kr/%ED%99%94%20%EA%B2%BD/%EC%99%84%20%EC%88%99",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506165827","time":"2026-12-16T03:31:49.432Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"KR_8506167071","time":"2026-12-16T03:01:33.757Z","place":7,"comp":"Jinx · Shyvana","units":["da_annie19","da_gwen19","da_jinx19","da_missfortune19","da_nunu19","da_shyvana19","da_swain19","da_tibbers19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "AzureB#ezpz",
    "url": "https://op.gg/tft/summoners/oce/AzureB-ezpz",
    "source": "MetaTFT Explorer",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&permit_filter_adjustment=false&server=OC1&rank=DIAMOND",
    "consecutive": false,
    "matches": [
      {"id":"OC1_717591959","time":"2026-12-16T03:45:14.574Z","place":3,"comp":"","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_thresh19","da_vladimir19"]},
      {"id":"OC1_717594513","time":"2026-12-16T03:15:01.648Z","place":7,"comp":"","units":["da_annie19","da_aurora19","da_bard19","da_galio19","da_locke19","da_pyke19","da_shyvana19","da_swain19"]},
      {"id":"OC1_717591230","time":"2026-12-16T02:33:13.722Z","place":2,"comp":"","units":["da_bard19","da_kayle19","da_locke19","da_nunu19","da_olaf19","da_swain19","da_yorick19","da_zeri19","da_ziggs19"]},
      {"id":"OC1_717586344","time":"2026-12-16T00:55:00.460Z","place":1,"comp":"","units":["da_draven19","da_gnar19","da_olaf19","da_pyke19","da_rell19","da_twistedfate19","da_vayne19","da_vi19","da_yorick19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "Bahamut#2759",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/oce/Bahamut-2759",
    "matches": [
      {"id":"OC1_717598985","time":"2026-12-16T04:29:39.046Z","place":1,"comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_graves19","da_mel19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"OC1_717600286","time":"2026-12-16T03:52:36.540Z","place":4,"comp":"Xayah · Ngộ Không Cổ Phong","units":["da_janna19","da_ksante19","da_leona19","da_missfortune19","da_rell19","da_wukong19","da_xayah19"]},
      {"id":"OC1_717591959","time":"2026-12-16T03:03:48.471Z","place":4,"comp":"","units":["da_drmundo19","da_garen19","da_jax19","da_leona19","da_missfortune19","da_nidalee19","da_rell19","da_vi19","da_zeri19"]},
      {"id":"OC1_717595319","time":"2026-12-16T02:26:49.377Z","place":5,"comp":"Jinx · Mel Jazz","units":["da_annie19","da_drmundo19","da_galio19","da_jinx19","da_ksante19","da_leona19","da_lucian19","da_mel19","da_yuumi19"]},
      {"id":"OC1_717592129","time":"2026-12-16T01:46:45.298Z","place":1,"comp":"Xayah · Ngộ Không Cổ Phong","units":["da_alune19","da_drmundo19","da_janna19","da_ksante19","da_leesin19","da_leona19","da_missfortune19","da_rell19","da_wukong19","da_xayah19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "bulgingberries47#plump",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/oce/bulgingberries47-plump",
    "matches": [
      {"id":"OC1_717600286","time":"2026-12-16T03:52:36.540Z","place":3,"comp":"Locke · Aurora Jazz R&B","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]},
      {"id":"OC1_717596866","time":"2026-12-16T03:15:04.612Z","place":4,"comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"OC1_717591708","time":"2026-12-16T02:41:02.098Z","place":5,"comp":"Jinx · Ionic Spark","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]},
      {"id":"OC1_717594140","time":"2026-12-16T02:03:48.155Z","place":4,"comp":"Locke · Aurora Jazz R&B","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_pyke19","da_rakan19","da_swain19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "Cinas#OC",
    "url": "https://op.gg/tft/summoners/oce/Cinas-OC",
    "source": "MetaTFT Explorer",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&permit_filter_adjustment=false&server=OC1&rank=MASTER",
    "consecutive": false,
    "matches": [
      {"id":"OC1_717595319","time":"2026-12-16T03:03:52.004Z","place":6,"comp":"Locke · Aurora Jazz R&B","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]},
      {"id":"OC1_717593133","time":"2026-12-16T02:28:43.000Z","place":3,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_twistedfate19","da_yorick19","da_zeri19","da_ziggs19"]},
      {"id":"OC1_717588621","time":"2026-12-16T01:30:35.046Z","place":7,"comp":"Jinx · Mel Jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]},
      {"id":"OC1_717586344","time":"2026-12-16T00:55:00.460Z","place":5,"comp":"","units":["da_elise19","da_jhin19","da_jinx19","da_missfortune19","da_nasus19","da_shyvana19","da_wukong19","da_xayah19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "Harry#Brogs",
    "url": "https://op.gg/tft/summoners/oce/Harry-Brogs",
    "source": "MetaTFT Explorer",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&permit_filter_adjustment=false&server=OC1&rank=MASTER",
    "consecutive": false,
    "matches": [
      {"id":"OC1_717596632","time":"2026-12-16T03:33:35.337Z","place":8,"comp":"Jinx · Ionic Spark","units":["da_alune19","da_aurora19","da_drmundo19","da_elise19","da_jinx19","da_leona19","da_lux19","da_shyvana19"]},
      {"id":"OC1_717595319","time":"2026-12-16T03:03:52.004Z","place":8,"comp":"Vayne · Graves Dũng Sĩ","units":["da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"OC1_717593133","time":"2026-12-16T02:28:43.000Z","place":5,"comp":"","units":["da_drmundo19","da_elise19","da_gwen19","da_jinx19","da_leona19","da_missfortune19","da_rell19","da_shyvana19","da_tibbers19"]},
      {"id":"OC1_717583895","time":"2026-12-15T23:48:42.175Z","place":6,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]},
      {"id":"OC1_717584595","time":"2026-12-15T23:04:39.084Z","place":1,"comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_kennen19","da_ksante19","da_lillia19","da_nasus19","da_rell19","da_seraphine19_indie","da_vi19","da_zeri19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "mana usi#142",
    "url": "https://op.gg/tft/summoners/oce/mana%20usi-142",
    "source": "MetaTFT Explorer",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&permit_filter_adjustment=false&server=OC1&rank=DIAMOND",
    "consecutive": false,
    "matches": [
      {"id":"OC1_717596632","time":"2026-12-16T03:33:35.337Z","place":1,"comp":"","units":["da_19_ahri","da_drmundo19","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]},
      {"id":"OC1_717594324","time":"2026-12-16T02:56:01.530Z","place":3,"comp":"","units":["da_19_ahri","da_drmundo19","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_smeech19","da_yuumi19"]},
      {"id":"OC1_717593133","time":"2026-12-16T02:28:43.000Z","place":7,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]},
      {"id":"OC1_717588113","time":"2026-12-16T00:28:02.581Z","place":5,"comp":"","units":["da_19_ahri","da_drmundo19","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "Phoenix#umomc",
    "url": "https://op.gg/tft/summoners/oce/Phoenix-umomc",
    "source": "MetaTFT Explorer",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&permit_filter_adjustment=false&server=OC1&rank=DIAMOND",
    "consecutive": false,
    "matches": [
      {"id":"OC1_717594920","time":"2026-12-16T03:40:54.046Z","place":3,"comp":"","units":["da_ashe19","da_bard19","da_galio19","da_jax19","da_kayle19","da_ksante19","da_renekton19","da_taric19"]},
      {"id":"OC1_717594513","time":"2026-12-16T03:15:01.648Z","place":8,"comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_drmundo19","da_ekko19","da_evelynn19","da_gragas19","da_kennen19","da_leona19","da_qiyana19"]},
      {"id":"OC1_717593133","time":"2026-12-16T02:28:43.000Z","place":1,"comp":"","units":["da_alune19","da_drmundo19","da_janna19","da_ksante19","da_leesin19","da_leona19","da_missfortune19","da_wukong19","da_xayah19"]},
      {"id":"OC1_717588113","time":"2026-12-16T00:28:02.581Z","place":6,"comp":"","units":["da_ekko19","da_evelynn19","da_gragas19","da_leona19","da_lillia19","da_neeko19","da_seraphine19_indie"]},
      {"id":"OC1_717583895","time":"2026-12-15T23:48:42.175Z","place":7,"comp":"","units":["da_ashe19","da_bard19","da_galio19","da_jax19","da_ksante19","da_renekton19","da_taric19"]},
      {"id":"OC1_717584595","time":"2026-12-15T23:04:39.084Z","place":7,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "piapiapiu#OC",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/oce/piapiapiu-OC",
    "matches": [
      {"id":"OC1_717600435","time":"2026-12-16T04:04:38.490Z","place":3,"comp":"Jhin · Cổ Điển Jazz","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_rell19","da_thresh19","da_vladimir19"]},
      {"id":"OC1_717598179","time":"2026-12-16T03:29:39.904Z","place":6,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"OC1_717595574","time":"2026-12-16T02:51:56.946Z","place":5,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_yorick19","da_zeri19"]},
      {"id":"OC1_717594324","time":"2026-12-16T02:19:49.145Z","place":7,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19","da_ziggs19"]},
      {"id":"OC1_717592057","time":"2026-12-16T01:38:52.358Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"OC1_717587440","time":"2026-12-16T00:28:42.448Z","place":3,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_yorick19","da_zeri19","da_ziggs19"]},
      {"id":"OC1_717588113","time":"2026-12-15T23:50:17.051Z","place":3,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19","da_zeri19"]},
      {"id":"OC1_717583885","time":"2026-12-15T23:10:21.318Z","place":2,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_rakan19","da_swain19","da_yorick19","da_zeri19","da_ziggs19"]},
      {"id":"OC1_717584591","time":"2026-12-15T22:24:49.388Z","place":2,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mordekaiser19","da_olaf19","da_swain19","da_yorick19","da_zeri19","da_ziggs19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "RKMaster#OC",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/oce/RKMaster-OC",
    "matches": [
      {"id":"OC1_717600696","time":"2026-12-16T04:23:15.451Z","place":2,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_rakan19","da_swain19","da_yorick19"]},
      {"id":"OC1_717595319","time":"2026-12-16T02:26:49.377Z","place":4,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_rell19","da_swain19","da_yorick19","da_ziggs19"]},
      {"id":"OC1_717593133","time":"2026-12-16T01:50:27.749Z","place":4,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_rell19","da_swain19","da_yorick19","da_zeri19"]},
      {"id":"OC1_717586845","time":"2026-12-16T01:13:19.134Z","place":3,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_twistedfate19","da_yorick19","da_zeri19","da_ziggs19"]},
      {"id":"OC1_717588376","time":"2026-12-16T00:25:08.677Z","place":2,"comp":"Kayle · Yorick Jazz","units":["da_alistar19","da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"OC1_717588113","time":"2026-12-15T23:50:17.051Z","place":7,"comp":"Jinx · Ionic Spark","units":["da_aurora19","da_elise19","da_galio19","da_graves19","da_jinx19","da_lucian19","da_renekton19","da_shyvana19"]},
      {"id":"OC1_717583895","time":"2026-12-15T23:11:17.236Z","place":5,"comp":"Vayne · 4 Xạ Thuật Sư","units":["da_braum19","da_draven19","da_gnar19","da_olaf19","da_pyke19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"OC1_717584595","time":"2026-12-15T22:26:15.980Z","place":4,"comp":"Vayne · Graves Dũng Sĩ","units":["da_graves19","da_olaf19","da_pyke19","da_rell19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"OC1_717581477","time":"2026-12-15T21:46:53.420Z","place":3,"comp":"Vayne · 4 Xạ Thuật Sư","units":["da_braum19","da_draven19","da_gnar19","da_olaf19","da_rell19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "Ryndyroke#OC",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/oce/Ryndyroke-OC",
    "matches": [
      {"id":"OC1_717601246","time":"2026-12-16T04:39:34.813Z","place":2,"comp":"Jinx · Ionic Spark","units":["da_annie19","da_galio19","da_jinx19","da_karthus19","da_kayle19","da_lucian19","da_shyvana19","da_smeech19","da_yorick19","da_zeri19"]},
      {"id":"OC1_717600435","time":"2026-12-16T04:04:38.490Z","place":7,"comp":"Seraphine · K/DA","units":["da_ekko19","da_evelynn19","da_gragas19","da_kaisa19","da_lillia19","da_neeko19","da_seraphine19_indie"]},
      {"id":"OC1_717597176","time":"2026-12-16T03:21:49.447Z","place":4,"comp":"Jinx · Ionic Spark","units":["da_annie19","da_aurora19","da_elise19","da_gwen19","da_jinx19","da_ksante19","da_missfortune19","da_shyvana19","da_tibbers19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "Xue#OC",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/oce/Xue-OC",
    "matches": [
      {"id":"OC1_717603258","time":"2026-12-16T04:58:27.527Z","place":3,"comp":"Vayne · Graves Dũng Sĩ","units":["da_draven19","da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"OC1_717597664","time":"2026-12-16T03:59:11.902Z","place":1,"comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_kennen19","da_ksante19","da_lillia19","da_mel19","da_nasus19","da_seraphine19_indie","da_vi19","da_ziggs19"]},
      {"id":"OC1_717596632","time":"2026-12-16T02:56:18.217Z","place":3,"comp":"Kayle · Pentakill","units":["da_karthus19","da_kayle19","da_locke19","da_mordekaiser19","da_nidalee19","da_olaf19","da_rakan19","da_swain19","da_viego19","da_yorick19"]},
      {"id":"OC1_717594140","time":"2026-12-16T02:03:48.155Z","place":1,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_lucian19","da_mel19","da_olaf19","da_rakan19","da_swain19","da_yorick19"]},
      {"id":"OC1_717588503","time":"2026-12-16T00:41:36.039Z","place":7,"comp":"Seraphine · K/DA","units":["da_akalikda19","da_evelynn19","da_gragas19","da_lillia19","da_neeko19","da_seraphine19_indie"]},
      {"id":"OC1_717588113","time":"2026-12-15T23:50:17.051Z","place":2,"comp":"Locke · Aurora Jazz R&B","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]},
      {"id":"OC1_717583895","time":"2026-12-15T23:11:17.236Z","place":4,"comp":"","units":["da_19_ahri","da_alune19","da_drmundo19","da_ksante19","da_leona19","da_malzahar19","da_nidalee19","da_renekton19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "OCE",
    "player": "yourmathsteacher#OC",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/oce/yourmathsteacher-OC",
    "matches": [
      {"id":"OC1_717596866","time":"2026-12-16T03:15:04.612Z","place":2,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_ksante19","da_locke19","da_mel19","da_olaf19","da_smeech19","da_swain19","da_yorick19"]},
      {"id":"OC1_717591708","time":"2026-12-16T02:41:02.098Z","place":4,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"OC1_717594203","time":"2026-12-16T02:09:17.961Z","place":6,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"OC1_717588981","time":"2026-12-16T01:33:30.003Z","place":5,"comp":"","units":["da_amumu19","da_briar19","da_garen19","da_kayn19","da_viego19","da_yasuo19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "RU",
    "player": "CEKCTYPNCT#EU1",
    "url": "https://op.gg/tft/summoners/ru/CEKCTYPNCT-EU1",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"RU_576007628","place":6,"time":"2026-12-16T05:00:57.007Z","comp":"","units":["da_kayn19","da_lucian19","da_galio19","da_sett19","da_bard19","da_renekton19","da_missfortune19"]},
      {"id":"RU_576011455","place":6,"time":"2026-12-16T04:25:25.464Z","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_swain19","da_lulu19","da_tristana19","da_xayah19","da_teemo19","da_kennen19"]},
      {"id":"RU_576007360","place":3,"time":"2026-12-16T03:30:34.017Z","comp":"Malzahar · Phi Thường","compId":"malzahar-reroll-3","units":["da_malzahar19","da_neeko19","da_ekko19","da_braum19","da_amumu19","da_alune19","da_janna19","da_rell19"]},
      {"id":"RU_575999925","place":7,"time":"2026-12-15T22:38:11.022Z","comp":"","units":["da_illaoi19","da_galio19","da_lucian19","da_braum19","da_yuumi19","da_bard19","da_draven19","da_twistedfate19"]},
      {"id":"RU_576001319","place":7,"time":"2026-12-15T21:54:20.535Z","comp":"","units":["da_gragas19","da_annie19","da_aurora19","da_xayah19","da_wukong19","da_jinx19","da_pyke19","da_missfortune19","da_drmundo19"]},
      {"id":"RU_575994927","place":3,"time":"2026-12-15T21:16:06.555Z","comp":"","units":["da_syndra19","da_taric19","da_zoe19","da_renekton19","da_garen19","da_zac19","da_graves19","da_nunu19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "RU",
    "player": "Chubakarubaka#RU1",
    "url": "https://op.gg/tft/summoners/ru/Chubakarubaka-RU1",
    "source": "MetaTFT Explorer",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&permit_filter_adjustment=false&server=RU",
    "consecutive": false,
    "matches": [
      {"id":"RU_576010236","time":"2026-12-16T03:50:48.624Z","place":8,"comp":"","units":["da_annie19","da_braum19","da_ekko19","da_gragas19","da_karthus19","da_mel19","da_nunu19","da_swain19","da_yorick19"]},
      {"id":"RU_576008156","time":"2026-12-16T03:17:10.265Z","place":6,"comp":"Karthus · Annie","units":["da_annie19","da_elise19","da_jhin19","da_karthus19","da_kayn19","da_malzahar19","da_swain19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "RU",
    "player": "mangaRead#9864",
    "url": "https://op.gg/tft/summoners/ru/mangaRead-9864",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"RU_576011558","place":3,"time":"2026-12-16T04:56:59.864Z","comp":"Ahri · Akali K/DA dọc","compId":"academy-ahri-kda","units":["da_kaisa19","da_lillia19","da_neeko19","da_evelynn19","da_leona19","da_19_ahri","da_gragas19","da_akalikda19","da_twistedfate19"]},
      {"id":"RU_576011455","place":8,"time":"2026-12-16T04:25:25.464Z","comp":"","units":["da_jax19","da_nasus19","da_kennen19","da_seraphine19_indie","da_lillia19","da_ksante19","da_twistedfate19"]},
      {"id":"RU_576007430","place":5,"time":"2026-12-16T03:52:30.462Z","comp":"","units":["da_ekko19","da_qiyana19","da_samira19","da_evelynn19","da_senna19","da_graves19","da_yorick19","da_yasuo19"]},
      {"id":"RU_576007318","place":2,"time":"2026-12-16T03:18:55.187Z","comp":"Evelynn · Kai’Sa K/DA","compId":"not-solo-evelynn","units":["da_lillia19","da_gragas19","da_evelynn19","da_seraphine19_indie","da_neeko19","da_kaisa19","da_leona19"]},
      {"id":"RU_576008156","place":3,"time":"2026-12-16T02:38:32.822Z","comp":"","units":["da_kaisa19","da_lillia19","da_evelynn19","da_gragas19","da_19_ahri","da_leona19","da_drmundo19","da_twistedfate19","da_twistedfate19"]},
      {"id":"RU_576011046","place":8,"time":"2026-12-16T02:10:14.594Z","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_illaoi19","da_ekko19","da_braum19","da_samira19","da_kaisa19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "RU",
    "player": "Sora#FUMIY",
    "url": "https://op.gg/tft/summoners/ru/Sora-FUMIY",
    "source": "MetaTFT Explorer",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&permit_filter_adjustment=false&server=RU",
    "consecutive": false,
    "matches": [
      {"id":"RU_576010236","time":"2026-12-16T03:50:48.624Z","place":2,"comp":"","units":["da_alune19","da_aphelios19","da_drmundo19","da_kayn19","da_ksante19","da_leona19","da_twistedfate19","da_yone19"]},
      {"id":"RU_576008175","time":"2026-12-16T03:19:53.680Z","place":8,"comp":"","units":["da_galio19","da_jhin19","da_lucian19","da_nasus19","da_renataglasc19","da_samira19","da_thresh19","da_vladimir19","da_xayah19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "RU",
    "player": "Адмирал Днище#RU1",
    "url": "https://op.gg/tft/summoners/ru/%D0%90%D0%B4%D0%BC%D0%B8%D1%80%D0%B0%D0%BB%20%D0%94%D0%BD%D0%B8%D1%89%D0%B5-RU1",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"RU_576002119","place":6,"time":"2026-12-15T22:43:35.642Z","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_ksante19","da_viego19","da_leona19","da_alune19","da_19_ahri","da_garen19","da_yone19"]},
      {"id":"RU_575998647","place":6,"time":"2026-12-15T22:10:47.024Z","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_qiyana19","da_kennen19","da_ekko19","da_amumu19","da_yasuo19","da_yone19"]},
      {"id":"RU_575995843","place":1,"time":"2026-12-15T21:12:03.849Z","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_ekko19","da_amumu19","da_kennen19","da_senna19","da_yasuo19","da_xayah19","da_yone19","da_akali_truedamage19","da_vi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Atjedia#SG2",
    "url": "https://tactics.tools/player/sea/Atjedia/SG2",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048175","time":"2026-12-16T03:35:43.822Z","place":6,"comp":"Aphelios · Yone","units":["da_alune19","da_aphelios19","da_drmundo19","da_ezreal19","da_ksante19","da_kayn19","da_leona19","da_sett19","da_yone19"]},
      {"id":"SG2_190045457","time":"2026-12-16T03:06:23.347Z","place":8,"comp":"Xayah · Cổ Phong","units":["da_alune19","da_elise19","da_janna19","da_jinx19","da_leesin19","da_shyvana19","da_wukong19","da_xayah19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "AXM Pai#AXM",
    "url": "https://op.gg/tft/summoners/sea/AXM%20Pai-AXM",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190059094","time":"2026-12-16T04:59:17.542Z","place":1,"comp":"Xayah · Ngộ Không Jazz","compId":"academy-xayah-flex","units":["da_xayah19","da_missfortune19","da_galio19","da_jinx19","da_wukong19","da_lucian19","da_drmundo19","da_nunu19","da_rell19"]},
      {"id":"SG2_190045457","time":"2026-12-16T02:26:12.329Z","place":4,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_olaf19","da_vayne19","da_pyke19","da_zac19","da_yorick19","da_graves19"]},
      {"id":"SG2_190039477","time":"2026-12-16T01:30:43.377Z","place":2,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_locke19","da_kayle19","da_galio19","da_swain19","da_mel19","da_yorick19","da_rell19","da_sona19"]},
      {"id":"SG2_190034818","time":"2026-12-16T00:37:34.426Z","place":1,"comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_teemo19","da_garen19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "AXM sens#11111",
    "url": "https://tactics.tools/player/sea/AXM%20sens/11111",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048175","time":"2026-12-16T03:35:43.822Z","place":7,"comp":"","units":["da_alune19","da_aurora19","da_drmundo19","da_ekko19","da_evelynn19","da_gnar19","da_gragas19","da_kennen19","da_rell19","da_sona19"]},
      {"id":"SG2_190045457","time":"2026-12-16T03:06:23.347Z","place":7,"comp":"","units":["da_ekko19","da_evelynn19","da_gragas19","da_lillia19","da_nasus19","da_neeko19","da_seraphine19_indie"]},
      {"id":"SG2_190042173","time":"2026-12-16T02:28:51.786Z","place":4,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_olaf19","da_rell19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "blackwhite2310#1110",
    "url": "https://tactics.tools/player/sea/blackwhite2310/1110",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190042926","time":"2026-12-16T03:12:42.218Z","place":8,"comp":"Kayle · Mel Jazz","units":["da_annie19","da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_swain19","da_yorick19"]},
      {"id":"SG2_190044114","time":"2026-12-16T02:36:25.971Z","place":6,"comp":"","units":["da_19_ahri","da_aphelios19","da_drmundo19","da_garen19","da_ksante19","da_leona19","da_sett19","da_shyvana19","da_twistedfate19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Cedric#2k1",
    "url": "https://tactics.tools/player/sea/Cedric/2k1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048361","time":"2026-12-16T03:38:50.749Z","place":8,"comp":"","units":["da_kobuko19","da_lulu19","da_seraphine19_indie","da_swain19","da_tristana19","da_ziggs19"]},
      {"id":"SG2_190039477","time":"2026-12-16T02:08:48.756Z","place":5,"comp":"Zeri · Vladimir","units":["da_annie19","da_drmundo19","da_mel19","da_nunu19","da_swain19","da_twistedfate19","da_vladimir19","da_zeri19","da_ziggs19","da_zoe19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Chumchumpotato#8687",
    "url": "https://tactics.tools/player/sea/Chumchumpotato/8687",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048175","time":"2026-12-16T03:35:43.822Z","place":8,"comp":"","units":["da_kobuko19","da_lulu19","da_seraphine19_indie","da_swain19","da_tristana19","da_ziggs19"]},
      {"id":"SG2_190039477","time":"2026-12-16T02:08:48.756Z","place":6,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_illaoi19","da_kaisa19","da_olaf19","da_swain19","da_vayne19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "deeznutss#1995",
    "url": "https://op.gg/tft/summoners/sea/deeznutss-1995",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190059094","time":"2026-12-16T04:59:17.542Z","place":7,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_graves19","da_taric19","da_twistedfate19"]},
      {"id":"SG2_190053626","time":"2026-12-16T04:13:37.370Z","place":1,"comp":"Neeko · K/DA reroll","compId":"k-da-reroll","units":["da_gragas19","da_neeko19","da_lillia19","da_evelynn19","da_seraphine19_indie","da_leona19","da_akalikda19"]},
      {"id":"SG2_190048895","time":"2026-12-16T03:32:46.535Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_vayne19","da_graves19","da_zac19","da_taric19","da_pyke19","da_yorick19","da_twistedfate19","da_kaisa19"]},
      {"id":"SG2_190048090","time":"2026-12-16T02:50:46.073Z","place":2,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_kennen19","da_nasus19","da_jax19","da_seraphine19_indie","da_vi19","da_ksante19","da_leona19"]},
      {"id":"SG2_190044557","time":"2026-12-16T02:21:04.302Z","place":8,"comp":"Draven · Xạ Thuật Sư","compId":"trickshot-draven","units":["da_draven19","da_gragas19","da_braum19","da_kaisa19","da_amumu19","da_twistedfate19","da_vayne19"]},
      {"id":"SG2_190038659","time":"2026-12-16T01:42:33.291Z","place":2,"comp":"Draven · Xạ Thuật Sư","compId":"trickshot-draven","units":["da_braum19","da_draven19","da_kaisa19","da_amumu19","da_vayne19","da_gragas19","da_twistedfate19","da_leona19","da_drmundo19"]},
      {"id":"SG2_190039135","time":"2026-12-16T01:07:21.262Z","place":8,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_viego19","da_alune19","da_garen19","da_yone19","da_mel19","da_19_ahri","da_ksante19","da_rell19"]},
      {"id":"SG2_190034818","time":"2026-12-16T00:37:34.426Z","place":8,"comp":"Malzahar · Phi Thường","compId":"malzahar-reroll-3","units":["da_malzahar19","da_neeko19","da_lux19","da_ksante19","da_alune19","da_ekko19","da_leona19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "DekZo#IUNO1",
    "url": "https://tactics.tools/player/sea/DekZo/IUNO1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048090","time":"2026-12-16T03:28:05.654Z","place":5,"comp":"Senna · Amumu","units":["da_akali_truedamage19","da_amumu19","da_ekko19","da_jinx19","da_kennen19","da_mel19","da_senna19","da_yasuo19","da_yone19"]},
      {"id":"SG2_190042512","time":"2026-12-16T02:45:59.625Z","place":6,"comp":"","units":["da_drmundo19","da_galio19","da_jax19","da_leona19","da_lucian19","da_missfortune19","da_nunu19","da_vi19","da_zeri19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "DevV#AuP",
    "url": "https://op.gg/tft/summoners/sea/DevV-AuP",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190059094","time":"2026-12-16T04:59:17.542Z","place":6,"comp":"","units":["da_ksante19","da_ekko19","da_shyvana19","da_graves19","da_locke19","da_bard19","da_yunara19","da_zeri19","da_elise19"]},
      {"id":"SG2_190055122","time":"2026-12-16T04:20:34.163Z","place":4,"comp":"Aurora · Mel R&B","units":["da_swain19","da_galio19","da_aurora19","da_pyke19","da_mel19","da_aurora19","da_locke19","da_alistar19"]},
      {"id":"SG2_190053091","time":"2026-12-16T03:49:52.766Z","place":5,"comp":"Jinx · Yuumi","units":["da_annie19","da_elise19","da_jinx19","da_yuumi19","da_yorick19","da_braum19","da_ekko19","da_lucian19"]},
      {"id":"SG2_190049264","time":"2026-12-16T03:11:19.215Z","place":7,"comp":"Vayne · 4 Xạ Thuật Sư Dũng Sĩ","compId":"academy-vayne-juggernauts","units":["da_olaf19","da_gnar19","da_vayne19","da_braum19","da_vi19","da_draven19","da_yorick19","da_twistedfate19"]},
      {"id":"SG2_190042926","time":"2026-12-16T02:33:07.669Z","place":5,"comp":"Vayne · 5 Rock cấp 8","compId":"rock-lv8","units":["da_swain19","da_pyke19","da_locke19","da_shyvana19","da_vayne19","da_mel19","da_ziggs19","da_draven19"]},
      {"id":"SG2_190044114","time":"2026-12-16T01:56:43.382Z","place":5,"comp":"Jhin · Cổ Điển Jazz","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_galio19","da_vladimir19","da_ksante19","da_lucian19","da_mel19","da_jhin19","da_senna19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Disco#tft",
    "url": "https://tactics.tools/player/sea/Disco/tft",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190045457","time":"2026-12-16T03:06:23.347Z","place":1,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_nunu19","da_seraphine19_indie","da_vi19"]},
      {"id":"SG2_190038659","time":"2026-12-16T02:18:47.644Z","place":3,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_olaf19","da_pyke19","da_rell19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Elder Lain#1193",
    "url": "https://tactics.tools/player/sea/Elder%20Lain/1193",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048090","time":"2026-12-16T03:28:05.654Z","place":6,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_aphelios19","da_drmundo19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_nidalee19"]},
      {"id":"SG2_190044557","time":"2026-12-16T02:57:47.957Z","place":7,"comp":"","units":["da_akalikda19","da_evelynn19","da_gragas19","da_lillia19","da_neeko19","da_seraphine19_indie"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "FS Boomhae#0901",
    "url": "https://op.gg/tft/summoners/sea/FS%20Boomhae-0901",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190059094","time":"2026-12-16T04:59:17.542Z","place":8,"comp":"Jax · Seraphine 6 Vệ Sĩ","compId":"edm-jax","units":["da_kennen19","da_ksante19","da_jax19","da_seraphine19_indie","da_nasus19","da_leona19","da_lillia19"]},
      {"id":"SG2_190055122","time":"2026-12-16T04:20:34.163Z","place":2,"comp":"Jax · Seraphine 6 Vệ Sĩ","compId":"edm-jax","units":["da_kennen19","da_nasus19","da_jax19","da_seraphine19_indie","da_leona19","da_ksante19","da_lillia19","da_vi19","da_vladimir19"]},
      {"id":"SG2_190049785","time":"2026-12-16T03:36:11.866Z","place":6,"comp":"Seraphine · Hyperpop","units":["da_ziggs19","da_kobuko19","da_lulu19","da_seraphine19_indie","da_swain19","da_tristana19","da_missfortune19","da_teemo19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "fzz#SEA",
    "url": "https://tactics.tools/player/sea/fzz/SEA",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190042926","time":"2026-12-16T03:12:42.218Z","place":1,"comp":"Malzahar · Baron Nashor","units":["da_alune19","da_amumu19","da_baronnashor19","da_drmundo19","da_ekko19","da_lux19","da_malzahar19","da_rell19"]},
      {"id":"SG2_190042173","time":"2026-12-16T02:28:51.786Z","place":3,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_rakan19","da_thresh19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "hrr#ipw",
    "url": "https://op.gg/tft/summoners/sea/hrr-ipw",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190038659","time":"2026-12-16T01:42:33.291Z","place":1,"comp":"Jinx · Jazz","compId":"ionic-jazz","units":["da_annie19","da_yuumi19","da_jinx19","da_galio19","da_braum19","da_lucian19","da_shyvana19","da_mel19","da_smeech19"]},
      {"id":"SG2_190036893","time":"2026-12-16T00:56:36.089Z","place":1,"comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_braum19","da_draven19","da_kaisa19","da_illaoi19","da_swain19","da_olaf19","da_twistedfate19","da_vayne19","da_yuumi19"]},
      {"id":"SG2_190036397","time":"2026-12-16T00:08:36.404Z","place":6,"comp":"Ahri · Nidalee Jazz Illbeats","compId":"malou-ahri","units":["da_illaoi19","da_ksante19","da_19_ahri","da_leona19","da_yuumi19","da_nidalee19","da_galio19","da_lucian19"]},
      {"id":"SG2_190033785","time":"2026-12-15T23:17:27.172Z","place":2,"comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_braum19","da_olaf19","da_illaoi19","da_swain19","da_vayne19","da_kaisa19","da_twistedfate19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "JimmyDelacour#0817",
    "url": "https://tactics.tools/player/sea/JimmyDelacour/0817",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048175","time":"2026-12-16T03:35:43.822Z","place":5,"comp":"Kayle · Yorick Tốc Kích","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_nunu19","da_olaf19","da_swain19","da_yorick19","da_ziggs19"]},
      {"id":"SG2_190042512","time":"2026-12-16T02:45:59.625Z","place":1,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_smeech19","da_sona19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "kannok#2000",
    "url": "https://op.gg/tft/summoners/sea/kannok-2000",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190055326","time":"2026-12-16T04:29:39.677Z","place":2,"comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_teemo19","da_garen19","da_nidalee19"]},
      {"id":"SG2_190053091","time":"2026-12-16T03:49:52.766Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"SG2_190049264","time":"2026-12-16T03:11:19.215Z","place":8,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_zac19","da_olaf19","da_yorick19","da_vayne19","da_pyke19","da_graves19"]},
      {"id":"SG2_190042926","time":"2026-12-16T02:33:07.669Z","place":4,"comp":"Jhin · Cổ Điển Jazz","compId":"classical-jhin","units":["da_nasus19","da_samira19","da_thresh19","da_galio19","da_jhin19","da_vladimir19","da_lucian19","da_ksante19","da_mel19"]},
      {"id":"SG2_190042173","time":"2026-12-16T01:49:59.132Z","place":1,"comp":"Ahri · Rakan Jazz","units":["da_galio19","da_lucian19","da_yuumi19","da_ksante19","da_leona19","da_illaoi19","da_garen19","da_smeech19","da_19_ahri","da_rakan19"]},
      {"id":"SG2_190041008","time":"2026-12-16T01:16:09.028Z","place":7,"comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_kennen19","da_ekko19","da_gragas19","da_evelynn19","da_qiyana19","da_amumu19"]},
      {"id":"SG2_190034818","time":"2026-12-16T00:37:34.426Z","place":4,"comp":"Ashe · Lulu Tốc Kích reroll","compId":"academy-ashe-lulu","units":["da_illaoi19","da_lulu19","da_galio19","da_ashe19","da_syndra19","da_zoe19","da_bard19","da_ziggs19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Kuze#2912",
    "url": "https://tactics.tools/player/sea/Kuze/2912",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190042926","time":"2026-12-16T03:12:42.218Z","place":3,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_gnar19","da_illaoi19","da_kaisa19","da_olaf19","da_swain19","da_vayne19"]},
      {"id":"SG2_190044114","time":"2026-12-16T02:36:25.971Z","place":7,"comp":"","units":["da_bard19","da_galio19","da_lucian19","da_missfortune19","da_nunu19","da_rell19","da_smeech19","da_yone19","da_zeri19"]},
      {"id":"SG2_190039477","time":"2026-12-16T02:08:48.756Z","place":8,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_lillia19","da_nasus19","da_seraphine19_indie"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "liiilliiiiil#TTTV",
    "url": "https://tactics.tools/player/sea/liiilliiiiil/TTTV",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048361","time":"2026-12-16T03:38:50.749Z","place":6,"comp":"","units":["da_draven19","da_gnar19","da_kaisa19","da_olaf19","da_vayne19","da_vi19","da_yorick19","da_zac19"]},
      {"id":"SG2_190042926","time":"2026-12-16T03:12:42.218Z","place":6,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "MagicElephant#SG2",
    "url": "https://op.gg/tft/summoners/sea/MagicElephant-SG2",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190055122","time":"2026-12-16T04:20:34.163Z","place":3,"comp":"Yasuo · Akali True Damage Cổ Phong","units":["da_senna19","da_ekko19","da_xayah19","da_yasuo19","da_yorick19","da_wukong19","da_akali_truedamage19","da_yone19","da_janna19","da_mel19"]},
      {"id":"SG2_190052064","time":"2026-12-16T03:41:18.413Z","place":5,"comp":"Jinx · Vladimir Cổ Điển","units":["da_elise19","da_nasus19","da_thresh19","da_shyvana19","da_jinx19","da_lucian19","da_jhin19","da_vladimir19","da_mel19"]},
      {"id":"SG2_190048175","time":"2026-12-16T02:55:45.230Z","place":2,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_jinx19","da_lucian19","da_shyvana19","da_mel19","da_braum19","da_galio19","da_yuumi19","da_smeech19","da_briar19"]},
      {"id":"SG2_190044557","time":"2026-12-16T02:21:04.302Z","place":3,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_mel19","da_lucian19","da_jinx19","da_yuumi19","da_shyvana19","da_smeech19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "MaskGasZ#888",
    "url": "https://tactics.tools/player/sea/MaskGasZ/888",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048175","time":"2026-12-16T03:35:43.822Z","place":3,"comp":"Mordekaiser · Pentakill","units":["da_karthus19","da_kayle19","da_locke19","da_mordekaiser19","da_olaf19","da_swain19","da_viego19","da_yorick19","da_zeri19"]},
      {"id":"SG2_190044557","time":"2026-12-16T02:57:47.957Z","place":5,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_rakan19","da_swain19","da_yorick19"]},
      {"id":"SG2_190038659","time":"2026-12-16T02:18:47.644Z","place":4,"comp":"","units":["da_bard19","da_drmundo19","da_galio19","da_jax19","da_leona19","da_nunu19","da_rell19","da_smeech19","da_vi19","da_zeri19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "Moustsuko#Ninja",
    "url": "https://op.gg/tft/summoners/sea/Moustsuko-Ninja",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190055326","time":"2026-12-16T04:29:39.677Z","place":4,"comp":"Yuumi · Taliyah Dũng Sĩ","compId":"juggernatu-is-back","units":["da_zoe19","da_illaoi19","da_mel19","da_yuumi19","da_taliyah19","da_braum19","da_nunu19","da_zac19"]},
      {"id":"SG2_190053091","time":"2026-12-16T03:49:52.766Z","place":4,"comp":"Senna · Yasuo 5 True Damage","units":["da_kennen19","da_ekko19","da_senna19","da_yasuo19","da_missfortune19","da_akali_truedamage19","da_kayn19"]},
      {"id":"SG2_190048361","time":"2026-12-16T03:04:37.913Z","place":2,"comp":"Draven · 4 Illbeats","compId":"illbeats-draven","units":["da_illaoi19","da_braum19","da_twistedfate19","da_nunu19","da_draven19","da_ekko19","da_rell19","da_yuumi19"]},
      {"id":"SG2_190045457","time":"2026-12-16T02:26:12.329Z","place":6,"comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_swain19","da_lulu19","da_tristana19","da_teemo19","da_renataglasc19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Nanande#nana",
    "url": "https://tactics.tools/player/sea/Nanande/nana",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048361","time":"2026-12-16T03:38:50.749Z","place":7,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie","da_vi19"]},
      {"id":"SG2_190045457","time":"2026-12-16T03:06:23.347Z","place":3,"comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_aurora19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Pixiedoll#Chiix",
    "url": "https://tactics.tools/player/sea/Pixiedoll/Chiix",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048090","time":"2026-12-16T03:28:05.654Z","place":1,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_illaoi19","da_kaisa19","da_nunu19","da_olaf19","da_swain19","da_twistedfate19","da_vayne19"]},
      {"id":"SG2_190042512","time":"2026-12-16T02:45:59.625Z","place":3,"comp":"Senna · Amumu","units":["da_amumu19","da_ekko19","da_jax19","da_ksante19","da_kennen19","da_missfortune19","da_rell19","da_senna19","da_vi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "Ryukana#7128",
    "url": "https://op.gg/tft/summoners/sea/Ryukana-7128",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190055770","time":"2026-12-16T04:46:24.254Z","place":7,"comp":"Malzahar · Phi Thường","compId":"malzahar-reroll-3","units":["da_malzahar19","da_neeko19","da_lux19","da_ekko19","da_alune19","da_leona19","da_kennen19"]},
      {"id":"SG2_190050746","time":"2026-12-16T04:00:16.758Z","place":2,"comp":"Nidalee · Alune Biên Đạo","units":["da_garen19","da_alune19","da_viego19","da_ksante19","da_19_ahri","da_yone19","da_nidalee19","da_leona19","da_malzahar19","da_renataglasc19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Silentreaper#Fool",
    "url": "https://tactics.tools/player/sea/Silentreaper/Fool",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190044557","time":"2026-12-16T02:57:47.957Z","place":4,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_drmundo19","da_garen19","da_ksante19","da_leona19","da_nidalee19","da_yone19"]},
      {"id":"SG2_190038659","time":"2026-12-16T02:18:47.644Z","place":6,"comp":"Viego · Briar","units":["da_briar19","da_camille19","da_garen19","da_kayn19","da_syndra19","da_viego19","da_yasuo19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "SNORLAXKODCHILL#ggwp",
    "url": "https://tactics.tools/player/sea/SNORLAXKODCHILL/ggwp",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190042926","time":"2026-12-16T03:12:42.218Z","place":7,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_thresh19","da_vladimir19"]},
      {"id":"SG2_190042173","time":"2026-12-16T02:28:51.786Z","place":2,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_drmundo19","da_garen19","da_ksante19","da_leona19","da_lillia19","da_malzahar19","da_viego19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "sojuuu#9999",
    "url": "https://op.gg/tft/summoners/sea/sojuuu-9999",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190059094","time":"2026-12-16T04:59:17.542Z","place":5,"comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_kayn19","da_yone19","da_ksante19","da_leona19","da_aphelios19","da_nunu19","da_nunu19","da_alune19"]},
      {"id":"SG2_190055122","time":"2026-12-16T04:20:34.163Z","place":7,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_annie19","da_jinx19","da_galio19","da_braum19","da_shyvana19","da_yuumi19","da_mel19"]},
      {"id":"SG2_190053091","time":"2026-12-16T03:49:52.766Z","place":6,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_mel19","da_jinx19","da_lucian19","da_galio19","da_braum19","da_shyvana19","da_yuumi19","da_annie19"]},
      {"id":"SG2_190048175","time":"2026-12-16T02:55:45.230Z","place":1,"comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_ksante19","da_alune19","da_leona19","da_twistedfate19","da_aphelios19","da_rell19","da_nunu19","da_drmundo19","da_sett19","da_yone19"]},
      {"id":"SG2_190042512","time":"2026-12-16T02:09:51.372Z","place":2,"comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_ksante19","da_alune19","da_yone19","da_aphelios19","da_leona19","da_nunu19","da_drmundo19","da_rakan19"]},
      {"id":"SG2_190041008","time":"2026-12-16T01:16:09.028Z","place":4,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_mel19","da_bard19","da_kayle19","da_mordekaiser19","da_swain19","da_galio19","da_yorick19","da_locke19"]},
      {"id":"SG2_190034818","time":"2026-12-16T00:37:34.426Z","place":3,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_galio19","da_swain19","da_locke19","da_kayle19","da_mel19","da_yorick19","da_bard19","da_nidalee19"]},
      {"id":"SG2_190034227","time":"2026-12-15T23:37:21.836Z","place":1,"comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_wukong19","da_leesin19","da_janna19","da_missfortune19","da_drmundo19","da_leona19","da_ksante19","da_sona19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "TaNTaNCE#3443",
    "url": "https://tactics.tools/player/sea/TaNTaNCE/3443",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190042926","time":"2026-12-16T03:12:42.218Z","place":2,"comp":"","units":["da_bard19","da_galio19","da_kobuko19","da_nunu19","da_rell19","da_shyvana19","da_swain19","da_teemo19","da_zeri19"]},
      {"id":"SG2_190039477","time":"2026-12-16T02:08:48.756Z","place":1,"comp":"Aphelios · Yone","units":["da_alune19","da_aphelios19","da_ekko19","da_garen19","da_jax19","da_leona19","da_rakan19","da_twistedfate19","da_vi19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "Traumer#009",
    "url": "https://tactics.tools/player/sea/Traumer/009",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048361","time":"2026-12-16T03:38:50.749Z","place":3,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"SG2_190045457","time":"2026-12-16T03:06:23.347Z","place":5,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_senna19","da_thresh19","da_vladimir19"]},
      {"id":"SG2_190042173","time":"2026-12-16T02:28:51.786Z","place":7,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_galio19","da_gragas19","da_illaoi19","da_kaisa19","da_lucian19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "SG",
    "server": "SG2",
    "player": "เบาเบา#SEA",
    "url": "https://tactics.tools/player/sea/%E0%B9%80%E0%B8%9A%E0%B8%B2%E0%B9%80%E0%B8%9A%E0%B8%B2/SEA",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190045457","time":"2026-12-16T03:06:23.347Z","place":2,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_mel19","da_olaf19","da_pyke19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"SG2_190044114","time":"2026-12-16T02:36:25.971Z","place":8,"comp":"Ashe · Lulu Hyperpop","units":["da_annie19","da_ashe19","da_lulu19","da_syndra19","da_taric19","da_ziggs19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "742#1905",
    "url": "https://op.gg/tft/summoners/tr/742-1905",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TR1_1766414569","place":1,"time":"2026-12-16T05:05:45.280Z","comp":"Graves · Beach Pop","compId":"beach-pop","units":["da_renekton19","da_taric19","da_graves19","da_zac19","da_illaoi19","da_syndra19","da_yuumi19","da_pyke19","da_taliyah19"]},
      {"id":"TR1_1766413945","place":7,"time":"2026-12-16T04:34:46.678Z","comp":"","units":["da_renataglasc19","da_nasus19","da_lucian19","da_galio19","da_thresh19","da_ksante19","da_jhin19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "Deathless#999",
    "url": "https://op.gg/tft/summoners/tr/Deathless-999",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TR1_1766416202","place":1,"time":"2026-12-16T04:58:50.867Z","comp":"","units":["da_neeko19","da_ekko19","da_malzahar19","da_lux19","da_braum19","da_alune19","da_drmundo19","da_baronnashor19","da_yuumi19"]},
      {"id":"TR1_1766411981","place":4,"time":"2026-12-16T04:21:58.448Z","comp":"","units":["da_olaf19","da_swain19","da_bard19","da_kayle19","da_locke19","da_galio19","da_mel19","da_drmundo19","da_yorick19"]},
      {"id":"TR1_1766401110","place":2,"time":"2026-12-16T00:31:32.304Z","comp":"","units":["da_swain19","da_olaf19","da_bard19","da_kayle19","da_locke19","da_galio19","da_yorick19","da_mel19","da_smeech19"]},
      {"id":"TR1_1766398119","place":7,"time":"2026-12-15T23:58:43.597Z","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_amumu19","da_senna19","da_ekko19","da_kennen19","da_yasuo19","da_xayah19","da_akali_truedamage19","da_yone19"]},
      {"id":"TR1_1766392189","place":7,"time":"2026-12-15T23:27:52.285Z","comp":"","units":["da_kayn19","da_ksante19","da_sett19","da_neeko19","da_alune19","da_yone19","da_leona19","da_aphelios19","da_swain19"]},
      {"id":"TR1_1766386752","place":7,"time":"2026-12-15T22:59:54.635Z","comp":"","units":["da_elise19","da_annie19","da_ksante19","da_jinx19","da_aurora19","da_shyvana19","da_tibbers19","da_gwen19"]},
      {"id":"TR1_1766380221","place":3,"time":"2026-12-15T22:25:09.009Z","comp":"","units":["da_lillia19","da_neeko19","da_seraphine19_indie","da_gragas19","da_ekko19","da_akalikda19","da_19_ahri","da_leona19","da_garen19"]},
      {"id":"TR1_1766366973","place":5,"time":"2026-12-15T21:38:57.458Z","comp":"","units":["da_kayn19","da_viego19","da_briar19","da_yasuo19","da_amumu19","da_camille19","da_yone19"]},
      {"id":"TR1_1766355280","place":1,"time":"2026-12-15T20:56:07.693Z","comp":"","units":["da_jax19","da_leona19","da_nunu19","da_smeech19","da_drmundo19","da_galio19","da_vi19","da_zeri19","da_bard19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "DenizGörmüşKürt#TR1",
    "url": "https://op.gg/tft/summoners/tr/DenizG%C3%B6rm%C3%BC%C5%9FK%C3%BCrt-TR1",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TR1_1766414569","place":2,"time":"2026-12-16T05:05:45.280Z","comp":"Malzahar · Phi Thường","compId":"malzahar-reroll-3","units":["da_neeko19","da_amumu19","da_lux19","da_braum19","da_malzahar19","da_ekko19","da_alune19","da_zeri19"]},
      {"id":"TR1_1766413945","place":6,"time":"2026-12-16T04:34:46.678Z","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_swain19","da_seraphine19_indie","da_lulu19","da_tristana19"]},
      {"id":"TR1_1766411844","place":5,"time":"2026-12-16T03:59:40.766Z","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_swain19","da_tristana19","da_lulu19","da_garen19","da_teemo19","da_twistedfate19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "DenZ#ggwp",
    "url": "https://op.gg/tft/summoners/tr/DenZ-ggwp",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TR1_1766411942","place":1,"time":"2026-12-16T04:15:37.537Z","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_seraphine19_indie","da_kobuko19","da_lulu19","da_tristana19","da_swain19","da_teemo19","da_alistar19","da_vladimir19","da_mel19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "JaMiRyUm#0770",
    "url": "https://op.gg/tft/summoners/tr/JaMiRyUm-0770",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TR1_1766412959","place":7,"time":"2026-12-16T04:21:26.710Z","comp":"","units":["da_lucian19","da_ksante19","da_samira19","da_galio19","da_nasus19","da_jhin19","da_samira19","da_thresh19"]},
      {"id":"TR1_1766403153","place":2,"time":"2026-12-16T00:52:42.891Z","comp":"","units":["da_olaf19","da_karthus19","da_taric19","da_braum19","da_graves19","da_annie19","da_yorick19","da_zac19"]},
      {"id":"TR1_1766396720","place":2,"time":"2026-12-16T00:12:01.805Z","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_illaoi19","da_draven19","da_swain19","da_braum19","da_kaisa19","da_vayne19","da_yuumi19"]},
      {"id":"TR1_1766394376","place":4,"time":"2026-12-15T23:37:33.750Z","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_swain19","da_olaf19","da_kaisa19","da_braum19","da_illaoi19","da_vayne19","da_draven19"]},
      {"id":"TR1_1766388296","place":5,"time":"2026-12-15T23:07:09.322Z","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_illaoi19","da_draven19","da_kaisa19","da_braum19","da_swain19","da_vayne19"]},
      {"id":"TR1_1766382815","place":7,"time":"2026-12-15T22:40:59.483Z","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_draven19","da_illaoi19","da_kaisa19","da_swain19","da_vayne19","da_braum19"]},
      {"id":"TR1_1766378201","place":7,"time":"2026-12-15T22:11:37.538Z","comp":"","units":["da_renekton19","da_taric19","da_ashe19","da_graves19","da_annie19","da_syndra19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "Jazzpunk#3131",
    "url": "https://op.gg/tft/summoners/tr/Jazzpunk-3131",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TR1_1766416202","place":2,"time":"2026-12-16T04:58:50.867Z","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_swain19","da_seraphine19_indie","da_tristana19","da_lulu19","da_garen19","da_teemo19","da_nidalee19"]},
      {"id":"TR1_1766411981","place":1,"time":"2026-12-16T04:21:58.448Z","comp":"","units":["da_lillia19","da_gragas19","da_seraphine19_indie","da_ekko19","da_neeko19","da_evelynn19","da_leona19","da_akalikda19","da_ksante19"]},
      {"id":"TR1_1766408354","place":4,"time":"2026-12-16T01:34:43.613Z","comp":"","units":["da_jax19","da_galio19","da_leona19","da_vi19","da_zeri19","da_drmundo19","da_nunu19","da_bard19","da_nunu19"]},
      {"id":"TR1_1766401780","place":6,"time":"2026-12-16T00:59:18.893Z","comp":"","units":["da_viego19","da_kayn19","da_amumu19","da_yasuo19","da_camille19","da_briar19","da_yone19","da_garen19"]},
      {"id":"TR1_1766397785","place":1,"time":"2026-12-16T00:20:07.350Z","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_nasus19","da_seraphine19_indie","da_ksante19","da_lillia19","da_vi19","da_leona19"]},
      {"id":"TR1_1766393664","place":3,"time":"2026-12-15T23:44:54.701Z","comp":"","units":["da_lillia19","da_neeko19","da_seraphine19_indie","da_evelynn19","da_gragas19","da_leona19","da_ekko19"]},
      {"id":"TR1_1766387737","place":3,"time":"2026-12-15T23:09:34.540Z","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_lulu19","da_seraphine19_indie","da_tristana19","da_swain19","da_teemo19","da_garen19","da_nidalee19"]},
      {"id":"TR1_1766382592","place":5,"time":"2026-12-15T22:36:56.357Z","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_lillia19","da_nasus19","da_seraphine19_indie","da_vi19","da_leona19"]},
      {"id":"TR1_1766372756","place":8,"time":"2026-12-15T21:59:40.308Z","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_illaoi19","da_draven19","da_kaisa19","da_swain19","da_braum19","da_twistedfate19"]},
      {"id":"TR1_1766364293","place":3,"time":"2026-12-15T21:23:46.608Z","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_seraphine19_indie","da_kobuko19","da_lulu19","da_tristana19","da_swain19","da_teemo19","da_garen19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "lamelo ball#tag",
    "url": "https://op.gg/tft/summoners/tr/lamelo%20ball-tag",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TR1_1766416237","place":1,"time":"2026-12-16T05:05:07.266Z","comp":"","units":["da_neeko19","da_lillia19","da_seraphine19_indie","da_gragas19","da_evelynn19","da_leona19","da_akalikda19","da_ekko19"]},
      {"id":"TR1_1766407351","place":3,"time":"2026-12-16T01:33:23.005Z","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_gnar19","da_olaf19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_yorick19"]},
      {"id":"TR1_1766401744","place":3,"time":"2026-12-16T00:57:33.754Z","comp":"","units":["da_gragas19","da_bard19","da_galio19","da_drmundo19","da_leona19","da_vi19","da_nunu19","da_jax19","da_zeri19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "Quockerwodger#2127",
    "url": "https://op.gg/tft/summoners/tr/Quockerwodger-2127",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TR1_1766411968","place":1,"time":"2026-12-16T04:19:06.060Z","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_ksante19","da_lillia19","da_seraphine19_indie","da_nasus19","da_vi19","da_leona19"]},
      {"id":"TR1_1766409141","place":1,"time":"2026-12-16T01:29:27.004Z","comp":"","units":["da_kennen19","da_qiyana19","da_gragas19","da_evelynn19","da_ekko19","da_graves19","da_aurora19","da_ksante19","da_pyke19","da_vi19"]},
      {"id":"TR1_1766400602","place":8,"time":"2026-12-16T00:43:42.861Z","comp":"","units":["da_varus19","da_jax19","da_kennen19","da_yunara19","da_jax19"]},
      {"id":"TR1_1766396786","place":7,"time":"2026-12-16T00:14:16.625Z","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_vayne19","da_yorick19","da_twistedfate19","da_taric19","da_zac19","da_graves19"]},
      {"id":"TR1_1766386141","place":6,"time":"2026-12-15T22:46:46.113Z","comp":"","units":["da_bard19","da_galio19","da_alistar19","da_locke19","da_swain19","da_mel19","da_aurora19","da_missfortune19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "7DeadlySins#0322",
    "url": "https://tactics.tools/player/tw/7DeadlySins/0322",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472225130","time":"2026-12-16T03:05:08.241Z","place":4,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_olaf19","da_samira19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"TW2_472212036","time":"2026-12-16T01:57:15.507Z","place":3,"comp":"","units":["da_19_ahri","da_drmundo19","da_galio19","da_garen19","da_ksante19","da_leona19","da_mel19","da_nidalee19","da_swain19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "CallmeJay#勁捷啦",
    "url": "https://tactics.tools/player/tw/CallmeJay/%E5%8B%81%E6%8D%B7%E5%95%A6",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472225256","time":"2026-12-16T03:15:52.181Z","place":7,"comp":"Zeri · Vladimir","units":["da_bard19","da_galio19","da_ksante19","da_nasus19","da_rell19","da_smeech19","da_swain19","da_vladimir19","da_zeri19"]},
      {"id":"TW2_472220231","time":"2026-12-16T02:52:01.789Z","place":6,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_senna19","da_thresh19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "ding#JTHG",
    "url": "https://op.gg/tft/summoners/tw/ding-JTHG",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TW2_472351708","place":2,"time":"2026-12-16T14:20:33.493Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_sett19","da_ezreal19","da_alune19","da_leona19","da_ksante19","da_yone19","da_aphelios19","da_rell19","da_nunu19"]},
      {"id":"TW2_472334721","place":6,"time":"2026-12-16T13:44:43.613Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_ksante19","da_sett19","da_alune19","da_ezreal19","da_leona19","da_yone19","da_aphelios19","da_nunu19"]},
      {"id":"TW2_472322311","place":2,"time":"2026-12-16T13:07:36.665Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_sett19","da_kayn19","da_ezreal19","da_alune19","da_yone19","da_aphelios19","da_ksante19","da_leona19","da_nunu19"]},
      {"id":"TW2_472286979","place":8,"time":"2026-12-16T11:20:34.348Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_illaoi19","da_kayn19","da_yone19","da_ksante19","da_nunu19","da_aphelios19","da_alune19","da_leona19","da_rell19"]},
      {"id":"TW2_472286374","place":5,"time":"2026-12-16T10:46:45.288Z","patch":"19.2","comp":"","units":["da_draven19","da_illaoi19","da_yorick19","da_braum19","da_vayne19","da_twistedfate19","da_ekko19"]},
      {"id":"TW2_472275731","place":4,"time":"2026-12-16T09:59:34.285Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_sett19","da_ksante19","da_yone19","da_alune19","da_nunu19","da_ezreal19","da_leona19","da_aphelios19"]},
      {"id":"TW2_472268884","place":1,"time":"2026-12-16T09:11:28.697Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_sett19","da_ksante19","da_alune19","da_yone19","da_aphelios19","da_nunu19","da_leona19","da_rell19"]},
      {"id":"TW2_472259758","place":2,"time":"2026-12-16T08:30:43.590Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_sett19","da_ksante19","da_leona19","da_alune19","da_yone19","da_rell19","da_aphelios19","da_nunu19"]},
      {"id":"TW2_472254606","place":1,"time":"2026-12-16T07:36:48.286Z","patch":"19.2","comp":"","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_graves19","da_zac19","da_pyke19","da_yorick19","da_twistedfate19"]},
      {"id":"TW2_472250252","place":1,"time":"2026-12-16T06:53:30.292Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_sett19","da_leona19","da_ksante19","da_alune19","da_yone19","da_aphelios19","da_rakan19","da_nunu19"]},
      {"id":"TW2_472243539","place":5,"time":"2026-12-16T06:13:49.175Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_sett19","da_alune19","da_yone19","da_ksante19","da_leona19","da_aphelios19","da_galio19"]},
      {"id":"TW2_472236868","place":2,"time":"2026-12-16T05:24:51.614Z","patch":"19.2","comp":"","units":["da_yuumi19","da_garen19","da_lucian19","da_illaoi19","da_ksante19","da_leona19","da_19_ahri","da_galio19","da_nidalee19"]},
      {"id":"TW2_472233586","place":7,"time":"2026-12-16T04:51:23.826Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_ksante19","da_kayn19","da_yone19","da_leona19","da_aphelios19","da_alune19","da_rell19","da_sett19","da_nunu19"]},
      {"id":"TW2_472237012","place":6,"time":"2026-12-16T04:14:13.232Z","patch":"19.2","comp":"","units":["da_gragas19","da_19_ahri","da_braum19","da_leona19","da_galio19","da_illaoi19","da_sona19","da_nunu19","da_garen19","da_ksante19"]},
      {"id":"TW2_472225714","place":2,"time":"2026-12-16T03:32:19.717Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_sett19","da_ksante19","da_alune19","da_yone19","da_ezreal19","da_aphelios19","da_leona19","da_rell19"]},
      {"id":"TW2_472227319","place":8,"time":"2026-12-16T02:56:13.671Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_sett19","da_ksante19","da_alune19","da_kayn19","da_leona19","da_shyvana19","da_yone19","da_aphelios19"]},
      {"id":"TW2_472227003","place":3,"time":"2026-12-16T02:18:05.009Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_annie19","da_braum19","da_lucian19","da_jinx19","da_galio19","da_yuumi19","da_shyvana19","da_mel19","da_nunu19"]},
      {"id":"TW2_472215027","place":1,"time":"2026-12-16T01:26:03.235Z","patch":"19.2","compId":"pentakill","comp":"Kayle · Mordekaiser Pentakill","units":["da_olaf19","da_karthus19","da_yorick19","da_braum19","da_kayle19","da_mordekaiser19","da_locke19","da_pyke19","da_viego19","da_nidalee19"]},
      {"id":"TW2_472209357","place":1,"time":"2026-12-16T00:40:27.584Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_kayn19","da_sett19","da_ksante19","da_nunu19","da_alune19","da_leona19","da_drmundo19","da_aphelios19","da_yone19","da_sona19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "FallHalp#3663",
    "url": "https://op.gg/tft/summoners/tw/FallHalp-3663",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TW2_472231526","place":2,"time":"2026-12-16T04:31:24.342Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_yorick19","da_vayne19","da_zac19","da_pyke19","da_taric19","da_graves19","da_twistedfate19","da_rakan19"]},
      {"id":"TW2_472223993","place":4,"time":"2026-12-16T03:54:50.472Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_galio19","da_yuumi19","da_lucian19","da_garen19","da_leona19","da_ksante19","da_19_ahri","da_smeech19"]},
      {"id":"TW2_472215959","place":8,"time":"2026-12-16T03:25:49.186Z","patch":"19.2","comp":"","units":["da_nasus19","da_kennen19","da_jax19","da_seraphine19_indie","da_ksante19","da_ziggs19","da_mel19"]},
      {"id":"TW2_472224374","place":6,"time":"2026-12-16T02:49:56.881Z","patch":"19.2","comp":"","units":["da_galio19","da_nidalee19","da_jhin19","da_renataglasc19","da_ezreal19","da_yuumi19","da_illaoi19","da_lucian19"]},
      {"id":"TW2_472227003","place":5,"time":"2026-12-16T02:18:05.009Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_swain19","da_ziggs19","da_bard19","da_kayle19","da_galio19","da_locke19","da_yorick19","da_olaf19"]},
      {"id":"TW2_472210552","place":5,"time":"2026-12-16T01:47:11.102Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_ziggs19","da_galio19","da_kayle19","da_swain19","da_olaf19","da_yorick19","da_locke19","da_bard19"]},
      {"id":"TW2_472205886","place":3,"time":"2026-12-16T01:06:49.608Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_bard19","da_kayle19","da_galio19","da_olaf19","da_locke19","da_swain19","da_yorick19","da_zeri19","da_rakan19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "kisso#1810",
    "url": "https://tactics.tools/player/tw/kisso/1810",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472225256","time":"2026-12-16T03:15:52.181Z","place":6,"comp":"","units":["da_garen19","da_kobuko19","da_lulu19","da_seraphine19_indie","da_swain19","da_teemo19","da_tristana19","da_ziggs19"]},
      {"id":"TW2_472220231","time":"2026-12-16T02:52:01.789Z","place":8,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "Nimabee#7777",
    "url": "https://tactics.tools/player/tw/Nimabee/7777",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472224145","time":"2026-12-16T02:59:41.735Z","place":4,"comp":"","units":["da_alune19","da_aphelios19","da_ezreal19","da_ksante19","da_kayn19","da_leona19","da_sett19","da_yone19"]},
      {"id":"TW2_472210552","time":"2026-12-16T02:20:36.804Z","place":4,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "OolongTea#卡比獸",
    "url": "https://op.gg/tft/summoners/tw/OolongTea-%E5%8D%A1%E6%AF%94%E7%8D%B8",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TW2_472231213","place":8,"time":"2026-12-16T04:01:26.647Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_ksante19","da_lucian19","da_galio19","da_garen19","da_19_ahri","da_yuumi19","da_illaoi19","da_leona19"]},
      {"id":"TW2_472225672","place":6,"time":"2026-12-16T03:26:57.868Z","patch":"19.2","compId":"illbeats-draven","comp":"Draven · Kai’Sa","units":["da_draven19","da_olaf19","da_braum19","da_kaisa19","da_illaoi19","da_swain19","da_vayne19"]},
      {"id":"TW2_472228099","place":2,"time":"2026-12-16T02:33:17.058Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa","units":["da_kaisa19","da_braum19","da_draven19","da_gragas19","da_amumu19","da_vayne19","da_twistedfate19","da_rell19"]},
      {"id":"TW2_472212265","place":4,"time":"2026-12-16T01:52:38.478Z","patch":"19.2","compId":"zeri-fast-9","comp":"Zeri · Fast 9","units":["da_jax19","da_galio19","da_drmundo19","da_gragas19","da_zeri19","da_vi19","da_leona19","da_nunu19","da_bard19"]},
      {"id":"TW2_472215027","place":8,"time":"2026-12-16T01:26:03.235Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_renataglasc19","da_kennen19","da_jax19","da_nasus19","da_lillia19","da_ksante19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "OрenAI#0204",
    "url": "https://tactics.tools/player/tw/O%D1%80enAI/0204",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472210552","time":"2026-12-16T02:20:36.804Z","place":8,"comp":"Aphelios · Yone","units":["da_alune19","da_aphelios19","da_ksante19","da_kayn19","da_leona19","da_sett19","da_swain19","da_yone19"]},
      {"id":"TW2_472212036","time":"2026-12-16T01:57:15.507Z","place":7,"comp":"Xayah · Cổ Phong","units":["da_alune19","da_ekko19","da_janna19","da_ksante19","da_leona19","da_missfortune19","da_wukong19","da_xayah19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "YTNye#tw2",
    "url": "https://tactics.tools/player/tw/YTNye/tw2",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472225130","time":"2026-12-16T03:05:08.241Z","place":7,"comp":"Kayle · Yorick Tốc Kích","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_sett19","da_swain19","da_yorick19"]},
      {"id":"TW2_472206865","time":"2026-12-16T01:52:11.741Z","place":6,"comp":"","units":["da_19_ahri","da_drmundo19","da_galio19","da_garen19","da_illaoi19","da_leona19","da_lucian19","da_nidalee19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "yuxi#7777",
    "url": "https://tactics.tools/player/tw/yuxi/7777",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472227319","time":"2026-12-16T03:34:36.244Z","place":5,"comp":"","units":["da_akali_truedamage19","da_bard19","da_ekko19","da_galio19","da_jax19","da_nunu19","da_rell19","da_vi19","da_zeri19"]},
      {"id":"TW2_472224145","time":"2026-12-16T02:59:41.735Z","place":5,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "Zartheit1#太公望",
    "url": "https://tactics.tools/player/tw/Zartheit1/%E5%A4%AA%E5%85%AC%E6%9C%9B",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472225130","time":"2026-12-16T03:05:08.241Z","place":6,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_katarina19","da_lucian19","da_mel19","da_nasus19","da_rell19","da_thresh19","da_vladimir19"]},
      {"id":"TW2_472206865","time":"2026-12-16T01:52:11.741Z","place":2,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_rakan19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "Zhang#0830",
    "url": "https://tactics.tools/player/tw/Zhang/0830",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472224374","time":"2026-12-16T03:24:32.578Z","place":3,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_smeech19","da_yuumi19"]},
      {"id":"TW2_472224145","time":"2026-12-16T02:59:41.735Z","place":7,"comp":"","units":["da_19_ahri","da_drmundo19","da_garen19","da_ksante19","da_leona19","da_mel19","da_nidalee19","da_renataglasc19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "Zopa#9898",
    "url": "https://op.gg/tft/summoners/tw/Zopa-9898",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TW2_472234391","place":3,"time":"2026-12-16T04:40:50.582Z","patch":"19.2","comp":"","units":["da_bard19","da_galio19","da_kayle19","da_ziggs19","da_swain19","da_locke19","da_zeri19","da_yorick19","da_rakan19"]},
      {"id":"TW2_472231284","place":6,"time":"2026-12-16T04:07:59.852Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_annie19","da_lucian19","da_mel19","da_braum19","da_jinx19","da_galio19","da_shyvana19","da_yuumi19"]},
      {"id":"TW2_472215959","place":3,"time":"2026-12-16T03:25:49.186Z","patch":"19.2","comp":"","units":["da_olaf19","da_locke19","da_yorick19","da_kayle19","da_galio19","da_swain19","da_bard19","da_zeri19","da_ziggs19"]},
      {"id":"TW2_472224374","place":1,"time":"2026-12-16T02:49:56.881Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_taric19","da_graves19","da_vayne19","da_pyke19","da_yorick19","da_twistedfate19","da_zac19"]},
      {"id":"TW2_472227003","place":7,"time":"2026-12-16T02:18:05.009Z","patch":"19.2","compId":"gu-feng","comp":"Xayah · Cổ Phong","units":["da_xayah19","da_jinx19","da_wukong19","da_janna19","da_leona19","da_ksante19","da_drmundo19","da_sett19"]},
      {"id":"TW2_472215027","place":4,"time":"2026-12-16T01:26:03.235Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa","units":["da_illaoi19","da_draven19","da_gnar19","da_kaisa19","da_gragas19","da_braum19","da_vayne19"]},
      {"id":"TW2_472206727","place":4,"time":"2026-12-16T00:47:13.111Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_yorick19","da_zac19","da_pyke19","da_graves19","da_kaisa19"]},
      {"id":"TW2_472202457","place":2,"time":"2026-12-15T22:25:58.116Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_galio19","da_swain19","da_locke19","da_alistar19","da_bard19","da_mel19","da_pyke19","da_aurora19","da_yone19"]},
      {"id":"TW2_472207142","place":1,"time":"2026-12-15T21:40:08.324Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_ksante19","da_garen19","da_galio19","da_illaoi19","da_yuumi19","da_leona19","da_19_ahri","da_lucian19","da_smeech19","da_rakan19"]},
      {"id":"TW2_472199656","place":6,"time":"2026-12-15T21:05:33.191Z","patch":"19.2","compId":"ahri-lv8","comp":"Ahri · Alune","units":["da_viego19","da_ksante19","da_alune19","da_malzahar19","da_19_ahri","da_leona19","da_garen19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "乂阿達乂#0607",
    "url": "https://op.gg/tft/summoners/tw/%E4%B9%82%E9%98%BF%E9%81%94%E4%B9%82-0607",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TW2_472225745","place":7,"time":"2026-12-16T03:35:28.012Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_viego19","da_kayn19","da_briar19","da_amumu19","da_yasuo19","da_camille19","da_yone19"]},
      {"id":"TW2_472227319","place":6,"time":"2026-12-16T02:56:13.671Z","patch":"19.2","comp":"","units":["da_malzahar19","da_alune19","da_ksante19","da_19_ahri","da_baronnashor19","da_rell19","da_garen19","da_leona19"]},
      {"id":"TW2_472227003","place":1,"time":"2026-12-16T02:18:05.009Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_taric19","da_olaf19","da_graves19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_twistedfate19","da_vi19"]},
      {"id":"TW2_472210552","place":7,"time":"2026-12-16T01:47:11.102Z","patch":"19.2","comp":"Graves · Zac","units":["da_zoe19","da_taric19","da_renekton19","da_zac19","da_taliyah19","da_pyke19","da_yuumi19","da_graves19"]},
      {"id":"TW2_472207800","place":1,"time":"2026-12-16T01:01:02.806Z","patch":"19.2","compId":"gu-feng","comp":"Xayah · Cổ Phong","units":["da_xayah19","da_wukong19","da_janna19","da_leona19","da_missfortune19","da_ksante19","da_alune19","da_leesin19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "player": "作 息#1202",
    "url": "https://tactics.tools/player/tw/%E4%BD%9C%20%E6%81%AF/1202",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-310af82e4232b545","place":1,"comp":"Draven · Kai’Sa","units":["Braum","Kai’Sa","Draven","Illaoi","Swain","Gragas","Twisted Fate","Gnar","Mel"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "冠冠1#666",
    "url": "https://op.gg/tft/summoners/tw/%E5%86%A0%E5%86%A01-666",
    "source": "OP.GG",
    "matches": [
      {"id":"TW2_472225130","place":2,"time":"2026-12-16T02:27:04.704Z","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_nasus19","da_lillia19","da_seraphine19_indie","da_kennen19","da_ksante19","da_leona19","da_vi19","da_ziggs19"]},
      {"id":"TW2_472210552","place":1,"time":"2026-12-16T01:47:11.102Z","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_nasus19","da_seraphine19_indie","da_kennen19","da_jax19","da_leona19","da_ksante19","da_vi19"]},
      {"id":"TW2_472205886","place":4,"time":"2026-12-16T01:06:49.608Z","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_alune19","da_leona19","da_garen19","da_19_ahri","da_ksante19","da_rell19","da_nidalee19","da_drmundo19","da_sona19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "天晴Haruru#haru",
    "url": "https://tactics.tools/player/tw/%E5%A4%A9%E6%99%B4Haruru/haru",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472228099","time":"2026-12-16T03:08:59.709Z","place":1,"comp":"","units":["da_19_ahri","da_drmundo19","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_smeech19","da_yuumi19"]},
      {"id":"TW2_472212036","time":"2026-12-16T01:57:15.507Z","place":5,"comp":"Jinx · Shyvana","units":["da_annie19","da_aurora19","da_elise19","da_gwen19","da_jinx19","da_ksante19","da_missfortune19","da_shyvana19","da_tibbers19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "姜承録#tsts",
    "url": "https://tactics.tools/player/tw/%E5%A7%9C%E6%89%BF%E9%8C%B2/tsts",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472224145","time":"2026-12-16T02:59:41.735Z","place":2,"comp":"Kayle · Mel Jazz","units":["da_karthus19","da_kayle19","da_mel19","da_mordekaiser19","da_nidalee19","da_olaf19","da_viego19","da_yorick19","da_zeri19"]},
      {"id":"TW2_472206865","time":"2026-12-16T01:52:11.741Z","place":3,"comp":"","units":["da_bard19","da_drmundo19","da_galio19","da_jax19","da_leona19","da_nunu19","da_smeech19","da_vi19","da_zeri19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "小joe#104",
    "url": "https://op.gg/tft/summoners/tw/%E5%B0%8Fjoe-104",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TW2_472233248","place":7,"time":"2026-12-16T04:21:15.739Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_olaf19","da_vayne19","da_pyke19","da_yorick19","da_taric19","da_zac19","da_graves19"]},
      {"id":"TW2_472225800","place":2,"time":"2026-12-16T03:42:32.605Z","patch":"19.2","comp":"","units":["da_lux19","da_garen19","da_yone19","da_alune19","da_19_ahri","da_rell19","da_aphelios19","da_ksante19","da_sona19","da_leona19"]},
      {"id":"TW2_472217774","place":6,"time":"2026-12-16T03:08:10.678Z","patch":"19.2","compId":"ionic-spark","comp":"Jinx · Shyvana Ionic Spark","units":["da_annie19","da_elise19","da_tibbers19","da_jinx19","da_gwen19","da_aurora19","da_missfortune19","da_shyvana19","da_rell19"]},
      {"id":"TW2_472228099","place":8,"time":"2026-12-16T02:33:17.058Z","patch":"19.2","compId":"ahri-lv8","comp":"Ahri · Alune","units":["da_ekko19","da_ksante19","da_gragas19","da_alune19","da_19_ahri","da_garen19","da_yone19","da_leona19"]},
      {"id":"TW2_472216263","place":8,"time":"2026-12-16T02:07:52.712Z","patch":"19.2","comp":"","units":["da_ekko19","da_senna19","da_lucian19","da_braum19","da_yone19","da_rell19","da_yasuo19"]},
      {"id":"TW2_472215027","place":2,"time":"2026-12-16T01:26:03.235Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_ashe19","da_syndra19","da_taric19","da_zac19","da_zeri19","da_taliyah19","da_yuumi19","da_graves19","da_garen19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "小娜啊#tw2",
    "url": "https://tactics.tools/player/tw/%E5%B0%8F%E5%A8%9C%E5%95%8A/tw2",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472224145","time":"2026-12-16T02:59:41.735Z","place":3,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]},
      {"id":"TW2_472210552","time":"2026-12-16T02:20:36.804Z","place":3,"comp":"Xayah · Cổ Phong","units":["da_alune19","da_drmundo19","da_janna19","da_ksante19","da_leesin19","da_leona19","da_missfortune19","da_wukong19","da_xayah19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "小瘦司#19204",
    "url": "https://tactics.tools/player/tw/%E5%B0%8F%E7%98%A6%E5%8F%B8/19204",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472224374","time":"2026-12-16T03:24:32.578Z","place":7,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_illaoi19","da_kaisa19","da_olaf19","da_samira19","da_swain19","da_vayne19"]},
      {"id":"TW2_472227003","time":"2026-12-16T02:53:40.548Z","place":6,"comp":"","units":["da_bard19","da_drmundo19","da_galio19","da_jax19","da_kayle19","da_leona19","da_rakan19","da_zeri19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "小青蛙與呱#tw2",
    "url": "https://tactics.tools/player/tw/%E5%B0%8F%E9%9D%92%E8%9B%99%E8%88%87%E5%91%B1/tw2",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472227319","time":"2026-12-16T03:34:36.244Z","place":4,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]},
      {"id":"TW2_472225130","time":"2026-12-16T03:05:08.241Z","place":8,"comp":"","units":["da_bard19","da_bard19","da_galio19","da_jax19","da_ksante19","da_mel19","da_swain19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "尼美的超巨大螢幕#222",
    "url": "https://tactics.tools/player/tw/%E5%B0%BC%E7%BE%8E%E7%9A%84%E8%B6%85%E5%B7%A8%E5%A4%A7%E8%9E%A2%E5%B9%95/222",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472227319","time":"2026-12-16T03:34:36.244Z","place":3,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_mel19","da_nasus19","da_seraphine19_indie"]},
      {"id":"TW2_472227003","time":"2026-12-16T02:53:40.548Z","place":2,"comp":"Qiyana · Evelynn","units":["da_ekko19","da_evelynn19","da_gragas19","da_kennen19","da_leona19","da_lux19","da_qiyana19","da_rell19","da_samira19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "拿起武器#1022",
    "url": "https://op.gg/tft/summoners/tw/%E6%8B%BF%E8%B5%B7%E6%AD%A6%E5%99%A8-1022",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TW2_472227878","place":1,"time":"2026-12-16T04:01:14.425Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa","units":["da_olaf19","da_kaisa19","da_draven19","da_braum19","da_vayne19","da_swain19","da_illaoi19","da_ksante19","da_twistedfate19"]},
      {"id":"TW2_472224624","place":2,"time":"2026-12-16T03:19:28.864Z","patch":"19.2","compId":"illbeats-draven","comp":"Draven · Kai’Sa","units":["da_olaf19","da_braum19","da_illaoi19","da_swain19","da_draven19","da_kaisa19","da_vayne19","da_annie19","da_gragas19"]},
      {"id":"TW2_472225256","place":4,"time":"2026-12-16T02:41:55.712Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_taric19","da_gnar19","da_yorick19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_twistedfate19","da_rakan19"]},
      {"id":"TW2_472220231","place":7,"time":"2026-12-16T02:10:29.183Z","patch":"19.2","compId":"malzahar-reroll-3","comp":"Malzahar · Amumu Phi Thường","units":["da_malzahar19","da_neeko19","da_ekko19","da_braum19","da_alune19","da_lux19","da_amumu19"]},
      {"id":"TW2_472212036","place":4,"time":"2026-12-16T01:19:25.127Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa","units":["da_olaf19","da_draven19","da_swain19","da_illaoi19","da_kaisa19","da_braum19","da_twistedfate19","da_vayne19"]},
      {"id":"TW2_472209357","place":2,"time":"2026-12-16T00:40:27.584Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_taric19","da_olaf19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"TW2_472200465","place":5,"time":"2026-12-15T21:11:39.623Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_graves19","da_zac19","da_pyke19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "player": "桃子葛格#5793",
    "url": "https://tactics.tools/player/tw/%E6%A1%83%E5%AD%90%E8%91%9B%E6%A0%BC/5793",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-1500e69e486a2897","place":6,"comp":"Locke · Aurora R&B Jazz","compId":"rb-jazz-mel-locke-duo","units":["Swain","Galio","Locke","Bard","Alistar","Pyke","Aurora","Mel","Graves"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "維尼寶寶#1014",
    "url": "https://tactics.tools/player/tw/%E7%B6%AD%E5%B0%BC%E5%AF%B6%E5%AF%B6/1014",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472225256","time":"2026-12-16T03:15:52.181Z","place":5,"comp":"Jinx · Shyvana","units":["da_annie19","da_gwen19","da_jax19","da_jinx19","da_mel19","da_missfortune19","da_shyvana19","da_tibbers19","da_vi19"]},
      {"id":"TW2_472212036","time":"2026-12-16T01:57:15.507Z","place":1,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie","da_vladimir19","da_ziggs19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "肥寶九五血量換夢想要拚#123",
    "url": "https://op.gg/tft/summoners/tw/%E8%82%A5%E5%AF%B6%E4%B9%9D%E4%BA%94%E8%A1%80%E9%87%8F%E6%8F%9B%E5%A4%A2%E6%83%B3%E8%A6%81%E6%8B%9A-123",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TW2_472235459","place":5,"time":"2026-12-16T04:47:49.892Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_rell19"]},
      {"id":"TW2_472231284","place":4,"time":"2026-12-16T04:07:59.852Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_swain19","da_galio19","da_alistar19","da_bard19","da_pyke19","da_mel19","da_locke19","da_aurora19","da_rell19"]},
      {"id":"TW2_472228603","place":2,"time":"2026-12-16T03:29:22.127Z","patch":"19.2","compId":"gu-feng","comp":"Xayah · Cổ Phong","units":["da_ksante19","da_xayah19","da_jinx19","da_wukong19","da_leona19","da_janna19","da_rell19","da_leesin19","da_drmundo19"]},
      {"id":"TW2_472227319","place":7,"time":"2026-12-16T02:56:13.671Z","patch":"19.2","comp":"","units":["da_ksante19","da_leona19","da_garen19","da_malzahar19","da_19_ahri","da_alune19","da_viego19","da_yone19"]},
      {"id":"TW2_472220231","place":3,"time":"2026-12-16T02:10:29.183Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_yuumi19","da_lucian19","da_galio19","da_19_ahri","da_garen19","da_ksante19","da_rakan19","da_leona19","da_nidalee19"]},
      {"id":"TW2_472212036","place":2,"time":"2026-12-16T01:19:25.127Z","patch":"19.2","compId":"gu-feng","comp":"Xayah · Cổ Phong","units":["da_xayah19","da_wukong19","da_leesin19","da_janna19","da_alune19","da_ksante19","da_leona19","da_drmundo19","da_missfortune19"]},
      {"id":"TW2_472206727","place":7,"time":"2026-12-16T00:47:13.111Z","patch":"19.2","comp":"","units":["da_olaf19","da_karthus19","da_mel19","da_kayle19","da_viego19","da_garen19","da_yorick19","da_mordekaiser19","da_nidalee19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "葛葛葛葛#8352",
    "url": "https://tactics.tools/player/tw/%E8%91%9B%E8%91%9B%E8%91%9B%E8%91%9B/8352",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472228099","time":"2026-12-16T03:08:59.709Z","place":4,"comp":"Jinx · Shyvana","units":["da_annie19","da_aurora19","da_elise19","da_gwen19","da_jinx19","da_missfortune19","da_shyvana19","da_vi19","da_wukong19","da_xayah19"]},
      {"id":"TW2_472210552","time":"2026-12-16T02:20:36.804Z","place":6,"comp":"Qiyana · Evelynn","units":["da_akali_truedamage19","da_aurora19","da_ekko19","da_evelynn19","da_gragas19","da_graves19","da_qiyana19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "邊渡友次子#0303",
    "url": "https://op.gg/tft/summoners/tw/%E9%82%8A%E6%B8%A1%E5%8F%8B%E6%AC%A1%E5%AD%90-0303",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"TW2_472234148","place":1,"time":"2026-12-16T04:16:57.026Z","patch":"19.2","comp":"","units":["da_gragas19","da_missfortune19","da_lucian19","da_ksante19","da_galio19","da_rell19","da_smeech19","da_vi19","da_rakan19","da_jax19"]},
      {"id":"TW2_472231002","place":3,"time":"2026-12-16T03:38:26.403Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_lucian19","da_ksante19","da_garen19","da_galio19","da_leona19","da_yuumi19","da_19_ahri","da_tristana19"]},
      {"id":"TW2_472222648","place":5,"time":"2026-12-16T03:05:31.035Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_qiyana19","da_gragas19","da_kennen19","da_evelynn19","da_ekko19","da_ksante19","da_graves19","da_aurora19"]},
      {"id":"TW2_472225130","place":3,"time":"2026-12-16T02:27:04.704Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_graves19","da_vayne19","da_zac19","da_taric19","da_pyke19","da_yorick19","da_twistedfate19","da_rell19"]},
      {"id":"TW2_472212265","place":3,"time":"2026-12-16T01:52:38.478Z","patch":"19.2","compId":"pentakill","comp":"Kayle · Mordekaiser Pentakill","units":["da_gnar19","da_olaf19","da_karthus19","da_viego19","da_kayle19","da_yorick19","da_locke19","da_mordekaiser19","da_swain19"]},
      {"id":"TW2_472212036","place":6,"time":"2026-12-16T01:19:25.127Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_renataglasc19","da_lillia19","da_nasus19","da_ksante19","da_kennen19","da_19_ahri","da_leona19"]},
      {"id":"TW2_472209357","place":3,"time":"2026-12-16T00:40:27.584Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_galio19","da_yuumi19","da_garen19","da_19_ahri","da_leona19","da_ksante19","da_lucian19","da_smeech19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "ATIRASHA#2006",
    "url": "https://tactics.tools/player/vn/ATIRASHA/2006",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674025801","time":"2026-12-16T02:53:25.559Z","place":8,"comp":"Qiyana · Evelynn","units":["da_aurora19","da_ekko19","da_evelynn19","da_gragas19","da_ksante19","da_kennen19","da_qiyana19"]},
      {"id":"VN2_1674006764","time":"2026-12-16T02:19:47.630Z","place":5,"comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "c2w#cktg",
    "url": "https://tactics.tools/player/vn/c2w/cktg",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674063039","time":"2026-12-16T03:34:31.302Z","place":3,"comp":"Jinx · Shyvana","units":["da_aurora19","da_gwen19","da_jinx19","da_leona19","da_missfortune19","da_nunu19","da_rell19","da_shyvana19","da_tibbers19","da_vi19"]},
      {"id":"VN2_1674036130","time":"2026-12-16T02:48:28.514Z","place":3,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_mel19","da_nasus19","da_seraphine19_indie","da_vi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "chikimi#bilii",
    "url": "https://tactics.tools/player/vn/chikimi/bilii",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674068348","time":"2026-12-16T03:42:54.829Z","place":8,"comp":"","units":["da_19_ahri","da_garen19","da_ksante19","da_leona19","da_mel19","da_renataglasc19","da_viego19","da_vladimir19"]},
      {"id":"VN2_1674025801","time":"2026-12-16T02:53:25.559Z","place":1,"comp":"","units":["da_drmundo19","da_garen19","da_ksante19","da_leona19","da_nidalee19","da_viego19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "crocodile tears#ppy",
    "url": "https://tactics.tools/player/vn/crocodile%20tears/ppy",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-f72bb8edebb29cc9","place":3,"comp":"Ashe · Lulu Tốc Kích","compId":"academy-ashe-lulu","units":["Ziggs","Taric","Annie","Ashe","Lulu","Syndra","Vi","Zac","Zac"]},
      {"id":"tt-01da32dfd24b5201","place":8,"comp":"","units":["Nasus","Draven","Samira","Galio","Jax","Illaoi","Bard"]},
      {"id":"tt-c61b4095759b31dd","place":1,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["Garen","Nidalee","K’Sante","Ahri","Malzahar","Alune","Leona","Yone","Viego"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "D V H#2001",
    "url": "https://tactics.tools/player/vn/D%20V%20H/2001",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674045021","time":"2026-12-16T03:00:52.202Z","place":5,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]},
      {"id":"VN2_1673995558","time":"2026-12-16T01:46:45.691Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_draven19","da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Dasno#0602",
    "url": "https://op.gg/tft/summoners/vn/Dasno-0602",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"VN2_1674136335","place":6,"time":"2026-12-16T04:48:58.491Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_galio19","da_alistar19","da_pyke19","da_aurora19","da_locke19","da_bard19","da_mel19","da_swain19"]},
      {"id":"VN2_1674107926","place":4,"time":"2026-12-16T04:18:02.190Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_19_ahri","da_leona19","da_ksante19","da_yuumi19","da_garen19","da_illaoi19","da_galio19","da_lucian19"]},
      {"id":"VN2_1673962798","place":1,"time":"2026-12-15T21:30:38.711Z","patch":"19.2","compId":"edm-jax","comp":"Jax · Seraphine EDM","units":["da_kennen19","da_lillia19","da_nasus19","da_seraphine19_indie","da_jax19","da_leona19","da_vi19","da_vladimir19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "dhm#113",
    "url": "https://tactics.tools/player/vn/dhm/113",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674068348","time":"2026-12-16T03:42:54.829Z","place":6,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"VN2_1674045021","time":"2026-12-16T03:00:52.202Z","place":3,"comp":"Qiyana · Evelynn","units":["da_aurora19","da_braum19","da_ekko19","da_evelynn19","da_gragas19","da_qiyana19","da_senna19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "EA7 apuX#choke",
    "url": "https://tactics.tools/player/vn/EA7%20apuX/choke",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674063039","time":"2026-12-16T03:34:31.302Z","place":8,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_ekko19","da_gragas19","da_kaisa19","da_olaf19","da_vayne19"]},
      {"id":"VN2_1674025801","time":"2026-12-16T02:53:25.559Z","place":5,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "FEEDLATAO#2508",
    "url": "https://tactics.tools/player/vn/FEEDLATAO/2508",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-657b30453a6347e7","place":1,"comp":"Jhin · Cổ Điển","compId":"classical-jhin","units":["Nasus","Galio","Thresh","K’Sante","Lucian","Vladimir","Jhin","Mel","Rakan","Nidalee"]},
      {"id":"tt-8d24253be87bef6b","place":1,"comp":"Malzahar · Baron Nashor","units":["Elise","Malzahar","Shyvana","Nunu & Willump","Baron Nashor","Sona","Jinx","Rakan","Garen"]},
      {"id":"tt-dfe24d5e220fb727","place":6,"comp":"Kayle · Mel Jazz","units":["Galio","Olaf","Bard","Kayle","Locke","Swain","Mel","Yorick","Twisted Fate"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "FRB TDD111#0111",
    "url": "https://tactics.tools/player/vn/FRB%20TDD111/0111",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-8161432c8d694d20","place":2,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["Galio","Shyvana","Lucian","Jinx","Braum","Annie","Mel","Yuumi","Smeech"]},
      {"id":"tt-26c8019aa9a8fd87","place":2,"comp":"Tristana · Hyperpop","units":["Ziggs","Kobuko","Tristana","Lulu","Seraphine","Swain","Garen","Teemo","Rell","Rakan"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "GAM Con#htt",
    "url": "https://tactics.tools/player/vn/GAM%20Con/htt",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674049285","time":"2026-12-16T03:16:11.484Z","place":4,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"VN2_1674036130","time":"2026-12-16T02:48:28.514Z","place":7,"comp":"","units":["da_galio19","da_janna19","da_ksante19","da_kennen19","da_lucian19","da_missfortune19","da_nidalee19","da_nunu19","da_wukong19","da_xayah19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "Gián Chết Trôi#172",
    "url": "https://tactics.tools/player/vn/Gi%C3%A1n%20Ch%E1%BA%BFt%20Tr%C3%B4i/172",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674036130","time":"2026-12-16T02:48:28.514Z","place":5,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_ezreal19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_swain19","da_yorick19"]},
      {"id":"VN2_1674006764","time":"2026-12-16T02:19:47.630Z","place":7,"comp":"Graves · Zac","units":["da_aurora19","da_graves19","da_pyke19","da_renekton19","da_syndra19","da_taliyah19","da_taric19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "Mesut#1802",
    "url": "https://tactics.tools/player/vn/Mesut/1802",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-c846b31e6263c0f1","place":5,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["Lillia","Malzahar","Alune","K’Sante","Nidalee","Ahri","Leona","Garen"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "MT BO#vn2",
    "url": "https://tactics.tools/player/vn/MT%20BO/vn2",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674072126","time":"2026-12-16T03:45:23.655Z","place":6,"comp":"","units":["da_kobuko19","da_lulu19","da_seraphine19_indie","da_swain19","da_teemo19","da_tristana19","da_ziggs19"]},
      {"id":"VN2_1674024157","time":"2026-12-16T02:32:57.783Z","place":6,"comp":"Jinx · Shyvana","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_rell19","da_shyvana19","da_smeech19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Muôn Đời Đế Tôn#vn2",
    "url": "https://op.gg/tft/summoners/vn/Mu%C3%B4n%20%C4%90%E1%BB%9Di%20%C4%90%E1%BA%BF%20T%C3%B4n-vn2",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"VN2_1674126337","place":1,"time":"2026-12-16T04:37:14.038Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_annie19","da_galio19","da_braum19","da_mel19","da_shyvana19","da_jinx19","da_yuumi19","da_smeech19","da_lucian19","da_drmundo19"]},
      {"id":"VN2_1674102659","place":7,"time":"2026-12-16T04:03:37.914Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_lucian19","da_mel19","da_jinx19","da_galio19","da_shyvana19","da_yuumi19","da_braum19","da_annie19"]},
      {"id":"VN2_1674085168","place":8,"time":"2026-12-16T03:30:39.868Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_galio19","da_alistar19","da_locke19","da_bard19","da_pyke19","da_swain19","da_mel19","da_aurora19"]},
      {"id":"VN2_1674063039","place":6,"time":"2026-12-16T02:55:34.223Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_kayn19","da_viego19","da_briar19","da_yone19","da_amumu19","da_yasuo19","da_camille19"]},
      {"id":"VN2_1674045021","place":8,"time":"2026-12-16T02:23:41.886Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_jax19","da_nasus19","da_seraphine19_indie","da_kennen19","da_ksante19"]},
      {"id":"VN2_1674006764","place":2,"time":"2026-12-16T01:43:28.383Z","patch":"19.2","comp":"","units":["da_yuumi19","da_galio19","da_lucian19","da_19_ahri","da_ksante19","da_drmundo19","da_garen19","da_leona19","da_smeech19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "na1kxhnahp#6677",
    "url": "https://tactics.tools/player/vn/na1kxhnahp/6677",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-51d9a349a58ebbeb","place":8,"comp":"Senna · Amumu True Damage","units":["Amumu","Qiyana","Senna","Ekko","Yasuo","Kennen","Kayn"]},
      {"id":"tt-aad09e00bd558a4c","place":1,"comp":"Kayle · Mel Jazz","units":["Galio","Bard","Yorick","Kayle","Mel","Swain","Locke","Olaf","Smeech"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "PlayDuo Akiraz#9999",
    "url": "https://op.gg/tft/summoners/vn/PlayDuo%20Akiraz-9999",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"VN2_1674141273","place":3,"time":"2026-12-16T04:55:26.662Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_olaf19","da_kayle19","da_galio19","da_swain19","da_bard19","da_locke19","da_yorick19","da_mel19","da_ziggs19"]},
      {"id":"VN2_1674114174","place":1,"time":"2026-12-16T04:14:11.913Z","patch":"19.2","compId":"heartsteel-flex","comp":"Aphelios · Heartsteel","units":["da_illaoi19","da_kayn19","da_sett19","da_ksante19","da_alune19","da_leona19","da_yone19","da_aphelios19","da_rakan19","da_sona19"]},
      {"id":"VN2_1674087746","place":7,"time":"2026-12-16T03:44:10.381Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_olaf19","da_graves19","da_vayne19","da_yorick19","da_pyke19","da_twistedfate19","da_taric19","da_zac19"]},
      {"id":"VN2_1674076008","place":5,"time":"2026-12-16T03:12:10.760Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_bard19","da_galio19","da_swain19","da_mel19","da_alistar19","da_pyke19","da_locke19","da_aurora19","da_nunu19"]},
      {"id":"VN2_1674049030","place":3,"time":"2026-12-16T02:31:43.793Z","patch":"19.2","compId":"classical-jhin","comp":"Jhin · Thresh Cổ Điển","units":["da_nasus19","da_ksante19","da_lucian19","da_galio19","da_thresh19","da_mel19","da_vladimir19","da_jhin19","da_missfortune19"]},
      {"id":"VN2_1674007919","place":2,"time":"2026-12-16T01:49:44.836Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_yuumi19","da_braum19","da_jinx19","da_annie19","da_lucian19","da_mel19","da_shyvana19","da_galio19","da_smeech19"]},
      {"id":"VN2_1674001486","place":4,"time":"2026-12-16T01:14:46.888Z","patch":"19.2","comp":"","units":["da_nasus19","da_swain19","da_bard19","da_galio19","da_ksante19","da_vladimir19","da_smeech19","da_zeri19","da_kayn19"]},
      {"id":"VN2_1673991325","place":2,"time":"2026-12-16T00:27:59.978Z","patch":"19.2","compId":"classical-jhin","comp":"Jhin · Thresh Cổ Điển","units":["da_nasus19","da_galio19","da_ksante19","da_thresh19","da_vladimir19","da_jhin19","da_lucian19","da_missfortune19","da_rell19","da_mel19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "PlayDuo Gumball#GIP",
    "url": "https://tactics.tools/player/vn/PlayDuo%20Gumball/GIP",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674063039","time":"2026-12-16T03:34:31.302Z","place":7,"comp":"Bard · Amumu","units":["da_amumu19","da_bard19","da_galio19","da_jax19","da_ksante19","da_mel19","da_swain19"]},
      {"id":"VN2_1674001486","time":"2026-12-16T01:49:33.840Z","place":5,"comp":"Qiyana · Evelynn","units":["da_bard19","da_ekko19","da_evelynn19","da_gragas19","da_ksante19","da_kennen19","da_qiyana19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "PlayDuo HuỳnhĐức#ABD",
    "url": "https://op.gg/tft/summoners/vn/PlayDuo%20Hu%E1%BB%B3nh%C4%90%E1%BB%A9c-ABD",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"VN2_1674087534","place":7,"time":"2026-12-16T03:39:32.956Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_lucian19","da_galio19","da_yuumi19","da_ksante19","da_19_ahri","da_garen19","da_leona19"]},
      {"id":"VN2_1674045021","place":6,"time":"2026-12-16T02:23:41.886Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_lucian19","da_braum19","da_jinx19","da_galio19","da_annie19","da_shyvana19","da_mel19","da_yuumi19"]},
      {"id":"VN2_1674007919","place":8,"time":"2026-12-16T01:49:44.836Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_viego19","da_kayn19","da_amumu19","da_yasuo19","da_yone19","da_camille19","da_briar19"]},
      {"id":"VN2_1674001486","place":7,"time":"2026-12-16T01:14:46.888Z","patch":"19.2","comp":"","units":["da_sett19","da_bard19","da_swain19","da_galio19","da_olaf19","da_kayle19","da_locke19","da_karthus19"]},
      {"id":"VN2_1673991325","place":3,"time":"2026-12-16T00:27:59.978Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_yuumi19","da_garen19","da_illaoi19","da_lucian19","da_leona19","da_galio19","da_19_ahri","da_drmundo19","da_smeech19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "pna1#3101",
    "url": "https://tactics.tools/player/vn/pna1/3101",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-dd89ecbb3aa7970f","place":6,"comp":"Kayle · Mel Jazz","units":["Olaf","Bard","Swain","Kayle","Galio","Mel","Yorick","Locke"]},
      {"id":"tt-5e761b8e3d725af4","place":2,"comp":"","units":["Yasuo","Yasuo","Yasuo","Yasuo"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "REVIENS A KONOHA#Kozmo",
    "url": "https://tactics.tools/player/vn/REVIENS%20A%20KONOHA/Kozmo",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674076008","time":"2026-12-16T03:47:55.611Z","place":7,"comp":"Aphelios · Yone","units":["da_alune19","da_aphelios19","da_drmundo19","da_ezreal19","da_ksante19","da_kayn19","da_leona19","da_sett19","da_yone19"]},
      {"id":"VN2_1674025801","time":"2026-12-16T02:53:25.559Z","place":2,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_smeech19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "RF N6M#139",
    "url": "https://op.gg/tft/summoners/vn/RF%20N6M-139",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"VN2_1674136335","place":7,"time":"2026-12-16T04:48:58.491Z","patch":"19.2","compId":"bardxophone","comp":"Bard · Amumu Jazz","units":["da_bard19","da_galio19","da_ksante19","da_swain19","da_amumu19","da_jax19","da_mel19","da_twistedfate19"]},
      {"id":"VN2_1674114174","place":7,"time":"2026-12-16T04:14:11.913Z","patch":"19.2","compId":"classical-jhin","comp":"Jhin · Thresh Cổ Điển","units":["da_renataglasc19","da_thresh19","da_jhin19","da_samira19","da_swain19","da_vladimir19","da_nunu19","da_ezreal19"]},
      {"id":"VN2_1674088316","place":2,"time":"2026-12-16T03:35:18.392Z","patch":"19.2","compId":"gu-feng","comp":"Xayah · Cổ Phong","units":["da_ksante19","da_leona19","da_xayah19","da_wukong19","da_alune19","da_leesin19","da_janna19","da_drmundo19","da_missfortune19","da_rell19"]},
      {"id":"VN2_1674057866","place":8,"time":"2026-12-16T03:04:07.352Z","patch":"19.2","comp":"","units":["da_lucian19","da_tibbers19","da_jinx19","da_xayah19","da_ksante19","da_wukong19","da_missfortune19","da_rell19"]},
      {"id":"VN2_1674045021","place":4,"time":"2026-12-16T02:23:41.886Z","patch":"19.2","comp":"","units":["da_olaf19","da_sett19","da_swain19","da_yorick19","da_locke19","da_karthus19","da_mordekaiser19","da_kayle19"]},
      {"id":"VN2_1674006764","place":3,"time":"2026-12-16T01:43:28.383Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_viego19","da_kayn19","da_amumu19","da_briar19","da_yasuo19","da_camille19","da_yone19","da_aphelios19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Ri Le#2406",
    "url": "https://op.gg/tft/summoners/vn/Ri%20Le-2406",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"VN2_1674104171","place":5,"time":"2026-12-16T03:58:02.585Z","patch":"19.2","compId":"ahri-lv8","comp":"Ahri · Alune","units":["da_illaoi19","da_yuumi19","da_alune19","da_lucian19","da_leona19","da_galio19","da_ksante19","da_19_ahri","da_drmundo19"]},
      {"id":"VN2_1674071746","place":2,"time":"2026-12-16T03:21:12.297Z","patch":"19.2","compId":"ionic-spark","comp":"Jinx · Shyvana Ionic Spark","units":["da_tibbers19","da_jinx19","da_gwen19","da_shyvana19","da_xayah19","da_leesin19","da_nunu19","da_wukong19","da_rell19"]},
      {"id":"VN2_1674049285","place":1,"time":"2026-12-16T02:38:12.862Z","patch":"19.2","comp":"","units":["da_olaf19","da_swain19","da_galio19","da_kayle19","da_locke19","da_mel19","da_yorick19","da_rell19","da_rakan19","da_smeech19"]},
      {"id":"VN2_1674024157","place":4,"time":"2026-12-16T01:57:40.017Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_yorick19","da_vayne19","da_zac19","da_pyke19","da_twistedfate19","da_graves19","da_taric19","da_gnar19"]},
      {"id":"VN2_1674001486","place":3,"time":"2026-12-16T01:14:46.888Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_twistedfate19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "Sống Về Đêm#1206",
    "url": "https://tactics.tools/player/vn/S%E1%BB%91ng%20V%E1%BB%81%20%C4%90%C3%AAm/1206",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674063039","time":"2026-12-16T03:34:31.302Z","place":1,"comp":"Qiyana · Evelynn","units":["da_aurora19","da_ekko19","da_evelynn19","da_gragas19","da_graves19","da_ksante19","da_kennen19","da_pyke19","da_qiyana19"]},
      {"id":"VN2_1674045021","time":"2026-12-16T03:00:52.202Z","place":7,"comp":"","units":["da_braum19","da_draven19","da_illaoi19","da_sett19","da_twistedfate19","da_vayne19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "SSC 01LB#BB1",
    "url": "https://tactics.tools/player/vn/SSC%2001LB/BB1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674063039","time":"2026-12-16T03:34:31.302Z","place":5,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]},
      {"id":"VN2_1674025801","time":"2026-12-16T02:53:25.559Z","place":3,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "SSC Kiras#001",
    "url": "https://op.gg/tft/summoners/vn/SSC%20Kiras-001",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"VN2_1674121199","place":2,"time":"2026-12-16T04:23:53.108Z","patch":"19.2","comp":"","units":["da_renataglasc19","da_nasus19","da_leona19","da_thresh19","da_vladimir19","da_garen19","da_19_ahri","da_nunu19","da_zoe19"]},
      {"id":"VN2_1674091613","place":7,"time":"2026-12-16T03:49:10.534Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_kayn19","da_briar19","da_viego19","da_amumu19","da_camille19","da_yasuo19","da_yone19"]},
      {"id":"VN2_1674073438","place":6,"time":"2026-12-16T03:16:33.100Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_braum19","da_jinx19","da_galio19","da_mel19","da_shyvana19","da_annie19","da_lucian19","da_bard19"]},
      {"id":"VN2_1674048473","place":5,"time":"2026-12-16T02:41:33.275Z","patch":"19.2","comp":"","units":["da_annie19","da_elise19","da_tibbers19","da_jinx19","da_gwen19","da_pyke19","da_aurora19","da_shyvana19","da_mel19"]},
      {"id":"VN2_1674036130","place":8,"time":"2026-12-16T02:09:20.315Z","patch":"19.2","comp":"","units":["da_olaf19","da_renekton19","da_illaoi19","da_braum19","da_drmundo19","da_vladimir19","da_mel19","da_sona19","da_thresh19","da_rell19"]},
      {"id":"VN2_1674011267","place":7,"time":"2026-12-16T01:33:49.493Z","patch":"19.2","comp":"","units":["da_sett19","da_illaoi19","da_nasus19","da_alune19","da_rell19","da_vladimir19","da_mel19","da_sona19","da_drmundo19","da_rell19"]},
      {"id":"VN2_1673995558","place":8,"time":"2026-12-16T01:07:13.439Z","patch":"19.2","comp":"","units":["da_taric19","da_galio19","da_sett19","da_alune19","da_ksante19"]},
      {"id":"VN2_1673991325","place":6,"time":"2026-12-16T00:27:59.978Z","patch":"19.2","comp":"","units":["da_garen19","da_sett19","da_alune19","da_ksante19","da_vladimir19","da_renataglasc19","da_mel19","da_thresh19","da_sona19","da_nunu19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "SSC KnifeLemon#ducvu",
    "url": "https://tactics.tools/player/vn/SSC%20KnifeLemon/ducvu",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-69b0661a5b4e31b4","place":2,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["Nasus","Lillia","Seraphine","Kennen","Jax","K’Sante","Leona","Vladimir","Vi"]},
      {"id":"tt-b5d8190316fa914e","place":1,"comp":"Qiyana · Evelynn","units":["Qiyana","Evelynn","Gragas","Ekko","Graves","Leona","Akali","Pyke","Rell"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "Stillness1#0910",
    "url": "https://tactics.tools/player/vn/Stillness1/0910",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-4b20d2d2c3c1ecd9","place":2,"comp":"Draven · Kai’Sa","units":["Gnar","Olaf","Kai’Sa","Draven","Braum","Vayne","Zac","Yorick","Rakan"]},
      {"id":"tt-3c97afee4f3501cb","place":2,"comp":"Ahri · Nidalee","units":["Galio","Illaoi","K’Sante","Ahri","Garen","Yuumi","Lucian","Leona","Nidalee"]},
      {"id":"tt-46c80b50f77f780e","place":7,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["K’Sante","Yone","Alune","Malzahar","Ahri","Garen","Dr. Mundo","Leona"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "VKain1#krahs",
    "url": "https://op.gg/tft/summoners/vn/VKain1-krahs",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"VN2_1674096367","place":8,"time":"2026-12-16T03:52:19.243Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_olaf19","da_swain19","da_locke19","da_bard19","da_kayle19","da_yorick19","da_galio19","da_mel19"]},
      {"id":"VN2_1674073438","place":4,"time":"2026-12-16T03:16:33.100Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_annie19","da_mel19","da_lucian19","da_jinx19","da_braum19","da_shyvana19","da_yuumi19","da_galio19"]},
      {"id":"VN2_1674049285","place":5,"time":"2026-12-16T02:38:12.862Z","patch":"19.2","compId":"rb-jazz-mel-locke-duo","comp":"Locke · Aurora Jazz","units":["da_aurora19","da_bard19","da_alistar19","da_pyke19","da_mel19","da_locke19","da_swain19","da_galio19"]},
      {"id":"VN2_1674024157","place":3,"time":"2026-12-16T01:57:40.017Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_bard19","da_yorick19","da_olaf19","da_kayle19","da_locke19","da_galio19","da_swain19","da_mel19","da_rakan19"]},
      {"id":"VN2_1673995558","place":1,"time":"2026-12-16T01:07:13.439Z","patch":"19.2","compId":"academy-senna-amumu","comp":"Senna · Amumu True Damage","units":["da_ekko19","da_kennen19","da_amumu19","da_senna19","da_yasuo19","da_missfortune19","da_akali_truedamage19","da_vi19","da_jax19","da_yone19"]},
      {"id":"VN2_1673962798","place":5,"time":"2026-12-15T21:30:38.711Z","patch":"19.2","compId":"jazz-kayle","comp":"Kayle · Yorick Jazz","units":["da_olaf19","da_bard19","da_kayle19","da_swain19","da_galio19","da_locke19","da_mel19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Zuess#22222",
    "url": "https://op.gg/tft/summoners/vn/Zuess-22222",
    "source": "OP.GG",
    "consecutive": true,
    "matches": [
      {"id":"VN2_1674087534","place":8,"time":"2026-12-16T03:39:32.956Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_braum19","da_annie19","da_jinx19","da_galio19","da_mel19","da_lucian19","da_shyvana19","da_yuumi19"]},
      {"id":"VN2_1674057866","place":5,"time":"2026-12-16T03:04:07.352Z","patch":"19.2","compId":"gu-feng","comp":"Xayah · Cổ Phong","units":["da_galio19","da_xayah19","da_lucian19","da_jinx19","da_illaoi19","da_senna19","da_wukong19","da_leesin19"]},
      {"id":"VN2_1674042051","place":6,"time":"2026-12-16T02:20:26.059Z","patch":"19.2","compId":"classical-jhin","comp":"Jhin · Thresh Cổ Điển","units":["da_nasus19","da_galio19","da_thresh19","da_vladimir19","da_mel19","da_jhin19","da_ksante19","da_lucian19"]},
      {"id":"VN2_1674006764","place":4,"time":"2026-12-16T01:43:28.383Z","patch":"19.2","compId":"ionic-jazz","comp":"Jinx · Mel Jazz","units":["da_annie19","da_galio19","da_jinx19","da_lucian19","da_yuumi19","da_mel19","da_braum19","da_shyvana19","da_smeech19"]},
      {"id":"VN2_1673995558","place":5,"time":"2026-12-16T01:07:13.439Z","patch":"19.2","compId":"rock-trickshot","comp":"Vayne · 4 Xạ Thuật Sư","units":["da_olaf19","da_gnar19","da_vayne19","da_braum19","da_vi19","da_yorick19","da_twistedfate19","da_rell19","da_draven19"]}
    ]
  }
];
