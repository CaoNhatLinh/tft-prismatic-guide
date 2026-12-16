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
    "region": "JP",
    "server": "JP1",
    "player": "kuronagenaihu#IKA",
    "url": "https://tactics.tools/player/jp/kuronagenaihu/IKA",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677016","time":"2026-12-16T03:42:10.255Z","place":1,"comp":"Draven · Kai’Sa","units":["da_braum19","da_drmundo19","da_draven19","da_gragas19","da_ksante19","da_kaisa19","da_leona19","da_mel19","da_twistedfate19","da_vayne19"]},
      {"id":"JP1_618671241","time":"2026-12-16T02:21:45.480Z","place":4,"comp":"Kayle · Yorick Tốc Kích","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_yorick19","da_ziggs19"]}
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
    "region": "JP",
    "server": "JP1",
    "player": "sobachin#3150",
    "url": "https://tactics.tools/player/jp/sobachin/3150",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677016","time":"2026-12-16T03:42:10.255Z","place":8,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_viego19","da_yone19"]},
      {"id":"JP1_618673827","time":"2026-12-16T03:08:39.146Z","place":3,"comp":"Kayle · Yorick Tốc Kích","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_yorick19","da_zeri19","da_ziggs19"]},
      {"id":"JP1_618670594","time":"2026-12-16T02:31:25.129Z","place":4,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_viego19","da_yone19"]}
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
    "region": "JP",
    "server": "JP1",
    "player": "tatty#2213",
    "url": "https://tactics.tools/player/jp/tatty/2213",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677228","time":"2026-12-16T03:51:53.185Z","place":5,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_lillia19","da_seraphine19_indie","da_zeri19"]},
      {"id":"JP1_618670326","time":"2026-12-16T02:17:09.063Z","place":4,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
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
    "matches": [
      {"id":"JP1_618676310","place":1,"time":"2026-12-16T02:55:04.296Z","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_braum19","da_draven19","da_vayne19","da_graves19","da_samira19","da_zac19","da_pyke19","da_twistedfate19"]},
      {"id":"JP1_618670885","place":1,"time":"2026-12-16T02:09:33.510Z","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_graves19","da_vayne19","da_zac19","da_pyke19","da_samira19","da_twistedfate19","da_gnar19","da_yorick19"]},
      {"id":"JP1_618670224","place":6,"time":"2026-12-16T01:34:25.576Z","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_pyke19","da_samira19","da_zac19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"JP1_618667357","place":4,"time":"2026-12-16T00:56:26.024Z","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_zac19","da_braum19","da_vayne19","da_pyke19","da_samira19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"JP1_618664935","place":8,"time":"2026-12-16T00:25:12.831Z","comp":"Graves · Zac","units":["da_taric19","da_braum19","da_graves19","da_olaf19","da_zac19","da_qiyana19","da_pyke19","da_aurora19"]}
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
    "region": "JP",
    "server": "JP1",
    "player": "マクD#1910",
    "url": "https://tactics.tools/player/jp/%E3%83%9E%E3%82%AFD/1910",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618676310","time":"2026-12-16T03:28:22.935Z","place":7,"comp":"Mordekaiser · Pentakill","units":["da_garen19","da_gnar19","da_karthus19","da_kayle19","da_mordekaiser19","da_olaf19","da_viego19","da_yorick19"]},
      {"id":"JP1_618672655","time":"2026-12-16T02:49:10.029Z","place":1,"comp":"Graves · Zac","units":["da_braum19","da_graves19","da_illaoi19","da_rakan19","da_renekton19","da_syndra19","da_taliyah19","da_taric19","da_yuumi19","da_zac19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "りくるす#Recls",
    "url": "https://tactics.tools/player/jp/%E3%82%8A%E3%81%8F%E3%82%8B%E3%81%99/Recls",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677016","time":"2026-12-16T03:42:10.255Z","place":7,"comp":"","units":["da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_nidalee19","da_yuumi19"]},
      {"id":"JP1_618672804","time":"2026-12-16T03:01:16.918Z","place":1,"comp":"Xayah · Cổ Phong","units":["da_janna19","da_jinx19","da_leesin19","da_lucian19","da_missfortune19","da_rakan19","da_rell19","da_wukong19","da_xayah19"]},
      {"id":"JP1_618671241","time":"2026-12-16T02:21:45.480Z","place":5,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "JP",
    "server": "JP1",
    "player": "仮面棋士#4444",
    "url": "https://tactics.tools/player/jp/%E4%BB%AE%E9%9D%A2%E6%A3%8B%E5%A3%AB/4444",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618677016","time":"2026-12-16T03:42:10.255Z","place":6,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"JP1_618672804","time":"2026-12-16T03:01:16.918Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yone19","da_yorick19","da_zac19"]},
      {"id":"JP1_618671241","time":"2026-12-16T02:21:45.480Z","place":3,"comp":"","units":["da_alistar19","da_bard19","da_galio19","da_ksante19","da_leona19","da_nunu19","da_nunu19","da_pyke19","da_rell19","da_zeri19"]}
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
    "region": "JP",
    "server": "JP1",
    "player": "獣の奏者#かなちゃん",
    "url": "https://tactics.tools/player/jp/%E7%8D%A3%E3%81%AE%E5%A5%8F%E8%80%85/%E3%81%8B%E3%81%AA%E3%81%A1%E3%82%83%E3%82%93",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"JP1_618676310","time":"2026-12-16T03:28:22.935Z","place":6,"comp":"Jinx · Shyvana","units":["da_annie19","da_elise19","da_gwen19","da_jinx19","da_missfortune19","da_shyvana19","da_tibbers19","da_xayah19","da_yunara19"]},
      {"id":"JP1_618672655","time":"2026-12-16T02:49:10.029Z","place":5,"comp":"Jinx · Shyvana","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_shyvana19","da_yone19","da_yuumi19"]}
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
    "region": "KR",
    "server": "KR",
    "player": "devote#KR1",
    "url": "https://tactics.tools/player/kr/devote/KR1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506184241","time":"2026-12-16T03:38:27.935Z","place":3,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"KR_8506167071","time":"2026-12-16T03:01:33.757Z","place":6,"comp":"","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]},
      {"id":"KR_8506100635","time":"2026-12-16T01:42:13.077Z","place":3,"comp":"","units":["da_annie19","da_aurora19","da_aurora19","da_ekko19","da_elise19","da_gwen19","da_lux19","da_shyvana19","da_tibbers19"]},
      {"id":"KR_8506096066","time":"2026-12-16T01:02:22.855Z","place":2,"comp":"Aphelios · Yone","units":["da_alune19","da_aphelios19","da_drmundo19","da_ezreal19","da_ksante19","da_kayn19","da_leona19","da_sett19","da_yone19"]}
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
    "region": "KR",
    "server": "KR",
    "player": "jjames#prac",
    "url": "https://tactics.tools/player/kr/jjames/prac",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506132923","time":"2026-12-16T02:48:47.466Z","place":7,"comp":"","units":["da_bard19","da_drmundo19","da_galio19","da_gragas19","da_jax19","da_leona19","da_nunu19","da_vi19","da_zeri19"]},
      {"id":"KR_8506075791","time":"2026-12-16T00:52:44.173Z","place":4,"comp":"Graves · Zac","units":["da_graves19","da_nunu19","da_pyke19","da_renekton19","da_taliyah19","da_taric19","da_yuumi19","da_zac19","da_zoe19"]}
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
    "region": "KR",
    "player": "Kanata#TFT",
    "url": "https://tactics.tools/player/kr/Kanata/TFT",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-9776cb77d33f4539","place":1,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["Malzahar","K’Sante","Alune","Viego","Leona","Ahri","Garen","Rakan","Nidalee"]},
      {"id":"tt-5f077b4fd39f8dd5","place":3,"comp":"Locke · Aurora R&B Jazz","compId":"rb-jazz-mel-locke-duo","units":["Swain","Bard","Galio","Locke","Aurora","Alistar","Pyke","Mel","Aurora"]},
      {"id":"tt-e62f9d5fba2d718e","place":4,"comp":"Locke · Aurora R&B Jazz","compId":"rb-jazz-mel-locke-duo","units":["Locke","Galio","Mel","Bard","Alistar","Graves","Aurora","Swain","Aurora"]},
      {"id":"tt-f817c0c7b5c53e99","place":1,"comp":"Qiyana · Evelynn","units":["Qiyana","K’Sante","Evelynn","Kennen","Gragas","Ekko","Aurora","Graves","Pyke"]},
      {"id":"tt-143ca9d5a3be97ca","place":5,"comp":"Locke · Aurora R&B Jazz","compId":"rb-jazz-mel-locke-duo","units":["Galio","Mel","Aurora","Pyke","Swain","Alistar","Bard","Locke"]},
      {"id":"tt-8b8ec7697ee1feaf","place":4,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["Taric","Olaf","Vayne","Graves","Zac","Pyke","Yorick","Twisted Fate","Gnar"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "server": "KR",
    "player": "KAST#KR1",
    "url": "https://tactics.tools/player/kr/KAST/KR1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506180057","time":"2026-12-16T03:25:58.600Z","place":4,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_rell19","da_sett19","da_yuumi19"]},
      {"id":"KR_8506132923","time":"2026-12-16T02:48:47.466Z","place":1,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_gnar19","da_gragas19","da_kaisa19","da_mel19","da_olaf19","da_twistedfate19","da_yorick19"]},
      {"id":"KR_8506094669","time":"2026-12-16T01:37:47.319Z","place":7,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]},
      {"id":"KR_8506096066","time":"2026-12-16T01:02:22.855Z","place":6,"comp":"Bard · Amumu","units":["da_amumu19","da_bard19","da_galio19","da_jax19","da_ksante19","da_mel19","da_swain19"]}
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
    "region": "KR",
    "player": "궁디이잉#KR1",
    "url": "https://tactics.tools/player/kr/%EA%B6%81%EB%94%94%EC%9D%B4%EC%9E%89/KR1",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-6b5d1ea6f11162a1","place":5,"comp":"Qiyana · Evelynn","units":["Qiyana","Sett","Yunara","Gragas","Ekko","Evelynn","Kennen","Bard","Galio"]},
      {"id":"tt-4a59ea897a704893","place":2,"comp":"Qiyana · Evelynn","units":["Gragas","Kennen","Qiyana","Evelynn","Lux","Ekko","K’Sante","Twisted Fate"]},
      {"id":"tt-8686d2d6eb652942","place":8,"comp":"Qiyana · Evelynn","units":["Ezreal","Kennen","Ekko","Qiyana","Evelynn","Gragas","Yasuo"]},
      {"id":"tt-d843340f1a9ec4e5","place":3,"comp":"Bard · Mel Jazz","units":["Bard","Galio","Seraphine","Swain","Mel","K’Sante","Jax","Lucian","Yuumi"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "그리드#12345",
    "url": "https://tactics.tools/player/kr/%EA%B7%B8%EB%A6%AC%EB%93%9C/12345",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-49b2ce666483b0cf","place":1,"comp":"","units":["Sett","Xayah","Jinx","Shyvana","Lee Sin","Wukong","Janna","Rakan","Lux","Sona"]},
      {"id":"tt-8e58e9c8490f9660","place":4,"comp":"","units":["Taric","Zac","Pyke","Yorick","Graves","Zeri","Locke","Swain"]},
      {"id":"tt-9a8391156b659d22","place":3,"comp":"Jhin · Cổ Điển","compId":"classical-jhin","units":["Lucian","Jhin","Thresh","Malzahar","Galio","Vladimir","Karthus","Smeech","Viego","Sona"]},
      {"id":"tt-a2497b28c359787c","place":2,"comp":"Kayle · Mel Jazz","units":["Bard","Kayle","Olaf","Swain","Galio","Yorick","Locke","Mel","Zeri","Nunu & Willump"]}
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
    "region": "KR",
    "server": "KR",
    "player": "슥슥이#1711",
    "url": "https://tactics.tools/player/kr/%EC%8A%A5%EC%8A%A5%EC%9D%B4/1711",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506184241","time":"2026-12-16T03:38:27.935Z","place":6,"comp":"Draven · Kai’Sa","units":["da_amumu19","da_braum19","da_draven19","da_gnar19","da_gragas19","da_kaisa19","da_twistedfate19"]},
      {"id":"KR_8506111563","time":"2026-12-16T01:53:04.868Z","place":2,"comp":"Draven · Kai’Sa","units":["da_amumu19","da_braum19","da_draven19","da_gnar19","da_gragas19","da_illaoi19","da_kaisa19","da_vayne19"]}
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
    "region": "KR",
    "server": "KR",
    "player": "하루카#KR1",
    "url": "https://tactics.tools/player/kr/%ED%95%98%EB%A3%A8%EC%B9%B4/KR1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506177698","time":"2026-12-16T03:46:16.770Z","place":1,"comp":"Qiyana · Evelynn","units":["da_aurora19","da_ekko19","da_evelynn19","da_gragas19","da_graves19","da_ksante19","da_kennen19","da_qiyana19"]},
      {"id":"KR_8506159486","time":"2026-12-16T03:12:35.818Z","place":5,"comp":"Bard · Amumu","units":["da_amumu19","da_bard19","da_galio19","da_jax19","da_ksante19","da_mel19","da_swain19"]},
      {"id":"KR_8506139389","time":"2026-12-16T02:32:26.123Z","place":2,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_nidalee19","da_rell19","da_viego19","da_yone19"]},
      {"id":"KR_8506111563","time":"2026-12-16T01:53:04.868Z","place":1,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie","da_vi19","da_ziggs19"]},
      {"id":"KR_8506089782","time":"2026-12-16T01:21:27.082Z","place":8,"comp":"Qiyana · Evelynn","units":["da_ekko19","da_evelynn19","da_gragas19","da_graves19","da_ksante19","da_kennen19","da_qiyana19"]}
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
    "region": "KR",
    "server": "KR",
    "player": "호빵맨지환이#KR1",
    "url": "https://tactics.tools/player/kr/%ED%98%B8%EB%B9%B5%EB%A7%A8%EC%A7%80%ED%99%98%EC%9D%B4/KR1",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"KR_8506139389","time":"2026-12-16T02:32:26.123Z","place":4,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_smeech19","da_yuumi19"]},
      {"id":"KR_8506111563","time":"2026-12-16T01:53:04.868Z","place":5,"comp":"Qiyana · Evelynn","units":["da_aurora19","da_ekko19","da_evelynn19","da_gragas19","da_ksante19","da_kennen19","da_neeko19","da_qiyana19"]},
      {"id":"KR_8506101099","time":"2026-12-16T01:08:45.996Z","place":2,"comp":"Mordekaiser · Pentakill","units":["da_karthus19","da_kayle19","da_locke19","da_mordekaiser19","da_nunu19","da_olaf19","da_swain19","da_viego19","da_yorick19"]}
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
      {"id":"OC1_717583895","time":"2026-12-15T23:48:42.175Z","place":6,"comp":"","units":["da_ahri19","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]},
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
      {"id":"OC1_717596632","time":"2026-12-16T03:33:35.337Z","place":1,"comp":"","units":["da_ahri19","da_drmundo19","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]},
      {"id":"OC1_717594324","time":"2026-12-16T02:56:01.530Z","place":3,"comp":"","units":["da_ahri19","da_drmundo19","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_smeech19","da_yuumi19"]},
      {"id":"OC1_717593133","time":"2026-12-16T02:28:43.000Z","place":7,"comp":"","units":["da_ahri19","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]},
      {"id":"OC1_717588113","time":"2026-12-16T00:28:02.581Z","place":5,"comp":"","units":["da_ahri19","da_drmundo19","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_yuumi19"]}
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
    "player": "Xue#OC",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/oce/Xue-OC",
    "matches": [
      {"id":"OC1_717596632","time":"2026-12-16T02:56:18.217Z","place":3,"comp":"Kayle · Pentakill","units":["da_karthus19","da_kayle19","da_locke19","da_mordekaiser19","da_nidalee19","da_olaf19","da_rakan19","da_swain19","da_viego19","da_yorick19"]},
      {"id":"OC1_717594140","time":"2026-12-16T02:03:48.155Z","place":1,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_lucian19","da_mel19","da_olaf19","da_rakan19","da_swain19","da_yorick19"]},
      {"id":"OC1_717588503","time":"2026-12-16T00:41:36.039Z","place":7,"comp":"Seraphine · K/DA","units":["da_akalikda19","da_evelynn19","da_gragas19","da_lillia19","da_neeko19","da_seraphine19_indie"]},
      {"id":"OC1_717588113","time":"2026-12-15T23:50:17.051Z","place":2,"comp":"Locke · Aurora Jazz R&B","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]},
      {"id":"OC1_717583895","time":"2026-12-15T23:11:17.236Z","place":4,"comp":"","units":["da_ahri19","da_alune19","da_drmundo19","da_ksante19","da_leona19","da_malzahar19","da_nidalee19","da_renekton19","da_yone19"]}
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
    "region": "SG",
    "server": "SG2",
    "player": "AXM Pai#AXM",
    "url": "https://tactics.tools/player/sea/AXM%20Pai/AXM",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190045457","time":"2026-12-16T03:06:23.347Z","place":4,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"SG2_190039477","time":"2026-12-16T02:08:48.756Z","place":2,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_rell19","da_sona19","da_swain19","da_yorick19"]}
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
    "region": "SG",
    "server": "SG2",
    "player": "deeznutss#1995",
    "url": "https://tactics.tools/player/sea/deeznutss/1995",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048090","time":"2026-12-16T03:28:05.654Z","place":2,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_seraphine19_indie","da_vi19"]},
      {"id":"SG2_190044557","time":"2026-12-16T02:57:47.957Z","place":8,"comp":"Draven · Kai’Sa","units":["da_amumu19","da_braum19","da_draven19","da_gragas19","da_kaisa19","da_twistedfate19","da_vayne19"]},
      {"id":"SG2_190038659","time":"2026-12-16T02:18:47.644Z","place":2,"comp":"Draven · Kai’Sa","units":["da_amumu19","da_braum19","da_drmundo19","da_draven19","da_gragas19","da_kaisa19","da_leona19","da_twistedfate19","da_vayne19"]}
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
    "region": "SG",
    "server": "SG2",
    "player": "DevV#AuP",
    "url": "https://tactics.tools/player/sea/DevV/AuP",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190049264","time":"2026-12-16T03:49:27.743Z","place":7,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_olaf19","da_twistedfate19","da_vayne19","da_vi19","da_yorick19"]},
      {"id":"SG2_190042926","time":"2026-12-16T03:12:42.218Z","place":5,"comp":"","units":["da_draven19","da_locke19","da_mel19","da_pyke19","da_shyvana19","da_swain19","da_vayne19","da_ziggs19"]},
      {"id":"SG2_190044114","time":"2026-12-16T02:36:25.971Z","place":5,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_senna19","da_thresh19","da_vladimir19"]}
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
    "region": "SG",
    "server": "SG2",
    "player": "kannok#2000",
    "url": "https://tactics.tools/player/sea/kannok/2000",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190049264","time":"2026-12-16T03:49:27.743Z","place":8,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"SG2_190042926","time":"2026-12-16T03:12:42.218Z","place":4,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_nasus19","da_samira19","da_thresh19","da_vladimir19"]},
      {"id":"SG2_190042173","time":"2026-12-16T02:28:51.786Z","place":1,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_rakan19","da_smeech19","da_yuumi19"]},
      {"id":"SG2_190041008","time":"2026-12-16T01:55:59.037Z","place":7,"comp":"Qiyana · Evelynn","units":["da_amumu19","da_ekko19","da_evelynn19","da_gragas19","da_kennen19","da_qiyana19","da_senna19"]}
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
    "region": "SG",
    "player": "MagicElephant#SG2",
    "url": "https://tactics.tools/player/sg/MagicElephant/SG2",
    "source": "Tactics.tools",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&rank=GRANDMASTER%2CMASTER&permit_filter_adjustment=false&server=SG2",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190048175","place":2,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["Annie","Jinx","Lucian","Shyvana","Mel","Braum","Galio","Yuumi","Smeech","Briar"],"time":"2026-12-16T03:35:43.822Z"},
      {"id":"SG2_190044557","place":3,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["Annie","Braum","Galio","Mel","Lucian","Jinx","Yuumi","Shyvana","Smeech"],"time":"2026-12-16T02:57:47.957Z"}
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
    "region": "SG",
    "server": "SG2",
    "player": "Moustsuko#Ninja",
    "url": "https://tactics.tools/player/sea/Moustsuko/Ninja",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"SG2_190048361","time":"2026-12-16T03:38:50.749Z","place":2,"comp":"","units":["da_braum19","da_draven19","da_ekko19","da_illaoi19","da_nunu19","da_rell19","da_twistedfate19","da_yuumi19"]},
      {"id":"SG2_190045457","time":"2026-12-16T03:06:23.347Z","place":6,"comp":"","units":["da_kobuko19","da_lulu19","da_renataglasc19","da_swain19","da_teemo19","da_tristana19","da_ziggs19"]}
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
    "region": "SG",
    "player": "sojuuu#9999",
    "url": "https://tactics.tools/player/sg/sojuuu/9999",
    "source": "Tactics.tools",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&rank=GRANDMASTER%2CMASTER&permit_filter_adjustment=false&server=SG2",
    "consecutive": true,
    "matches": [
      {"id":"SG2_190048175","place":1,"comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["K’Sante","Alune","Leona","Twisted Fate","Aphelios","Rell","Nunu & Willump","Dr. Mundo","Sett","Yone"],"time":"2026-12-16T03:35:43.822Z"},
      {"id":"SG2_190042512","place":2,"comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["Sett","K’Sante","Alune","Yone","Aphelios","Leona","Nunu & Willump","Dr. Mundo","Rakan"],"time":"2026-12-16T02:45:59.625Z"},
      {"id":"SG2_190041008","place":4,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["Mel","Bard","Kayle","Mordekaiser","Swain","Galio","Yorick","Locke"],"time":"2026-12-16T01:55:59.037Z"},
      {"id":"tt-75164b74b8882809","place":3,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["Olaf","Galio","Swain","Locke","Kayle","Mel","Yorick","Bard","Nidalee"]},
      {"id":"tt-f99154484bd5506b","place":1,"comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["Xayah","Ngộ Không","Lee Sin","Janna","Miss Fortune","Dr. Mundo","Leona","K’Sante","Sona","Rell"]}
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
    "region": "TW",
    "server": "TW2",
    "player": "ding#JTHG",
    "url": "https://tactics.tools/player/tw/ding/JTHG",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472227319","time":"2026-12-16T03:34:36.244Z","place":8,"comp":"Aphelios · Yone","units":["da_alune19","da_aphelios19","da_ksante19","da_kayn19","da_leona19","da_sett19","da_shyvana19","da_yone19"]},
      {"id":"TW2_472227003","time":"2026-12-16T02:53:40.548Z","place":3,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_nunu19","da_shyvana19","da_yuumi19"]},
      {"id":"TW2_472215027","time":"2026-12-16T02:02:35.333Z","place":1,"comp":"Mordekaiser · Pentakill","units":["da_braum19","da_karthus19","da_kayle19","da_locke19","da_mordekaiser19","da_nidalee19","da_olaf19","da_pyke19","da_viego19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "FallHalp#3663",
    "url": "https://tactics.tools/player/tw/FallHalp/3663",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472224374","time":"2026-12-16T03:24:32.578Z","place":6,"comp":"","units":["da_ezreal19","da_galio19","da_illaoi19","da_jhin19","da_lucian19","da_nidalee19","da_renataglasc19","da_yuumi19"]},
      {"id":"TW2_472227003","time":"2026-12-16T02:53:40.548Z","place":5,"comp":"Kayle · Yorick Tốc Kích","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_yorick19","da_ziggs19"]},
      {"id":"TW2_472210552","time":"2026-12-16T02:20:36.804Z","place":5,"comp":"Kayle · Yorick Tốc Kích","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_swain19","da_yorick19","da_ziggs19"]}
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
    "region": "TW",
    "server": "TW2",
    "player": "OolongTea#卡比獸",
    "url": "https://tactics.tools/player/tw/OolongTea/%E5%8D%A1%E6%AF%94%E7%8D%B8",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472228099","time":"2026-12-16T03:08:59.709Z","place":2,"comp":"Draven · Kai’Sa","units":["da_amumu19","da_braum19","da_draven19","da_gragas19","da_kaisa19","da_rell19","da_twistedfate19","da_vayne19"]},
      {"id":"TW2_472215027","time":"2026-12-16T02:02:35.333Z","place":8,"comp":"","units":["da_jax19","da_ksante19","da_kennen19","da_lillia19","da_nasus19","da_renataglasc19"]}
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
    "region": "TW",
    "server": "TW2",
    "player": "Zopa#9898",
    "url": "https://tactics.tools/player/tw/Zopa/9898",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472224374","time":"2026-12-16T03:24:32.578Z","place":1,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"TW2_472227003","time":"2026-12-16T02:53:40.548Z","place":7,"comp":"Xayah · Cổ Phong","units":["da_drmundo19","da_janna19","da_jinx19","da_ksante19","da_leona19","da_sett19","da_wukong19","da_xayah19"]},
      {"id":"TW2_472215027","time":"2026-12-16T02:02:35.333Z","place":4,"comp":"Draven · Kai’Sa","units":["da_braum19","da_draven19","da_gnar19","da_gragas19","da_illaoi19","da_kaisa19","da_vayne19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "server": "TW2",
    "player": "乂阿達乂#0607",
    "url": "https://tactics.tools/player/tw/%E4%B9%82%E9%98%BF%E9%81%94%E4%B9%82/0607",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472227319","time":"2026-12-16T03:34:36.244Z","place":6,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_baronnashor19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_rell19"]},
      {"id":"TW2_472227003","time":"2026-12-16T02:53:40.548Z","place":1,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_vi19","da_yorick19","da_zac19"]},
      {"id":"TW2_472210552","time":"2026-12-16T02:20:36.804Z","place":7,"comp":"Graves · Zac","units":["da_graves19","da_pyke19","da_renekton19","da_taliyah19","da_taric19","da_yuumi19","da_zac19","da_zoe19"]}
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
      {"id":"TW2_472205886","place":4,"time":"2026-12-16T01:06:49.608Z","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_alune19","da_leona19","da_garen19","da_ahri19","da_ksante19","da_rell19","da_nidalee19","da_drmundo19","da_sona19"]}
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
    "region": "TW",
    "server": "TW2",
    "player": "小joe#104",
    "url": "https://tactics.tools/player/tw/%E5%B0%8Fjoe/104",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472228099","time":"2026-12-16T03:08:59.709Z","place":8,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_ekko19","da_garen19","da_gragas19","da_ksante19","da_leona19","da_yone19"]},
      {"id":"TW2_472215027","time":"2026-12-16T02:02:35.333Z","place":2,"comp":"","units":["da_ashe19","da_garen19","da_graves19","da_rell19","da_syndra19","da_taliyah19","da_taric19","da_yuumi19","da_zac19","da_zeri19"]}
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
    "region": "TW",
    "player": "拿起武器#1022",
    "url": "https://op.gg/tft/summoners/tw/%E6%8B%BF%E8%B5%B7%E6%AD%A6%E5%99%A8-1022",
    "source": "MetaTFT Explorer",
    "evidence": "https://api-hc.metatft.com/tft-explorer-api/recent_matches?formatnoarray=true&compact=true&queue=1100&patch=19.2&days=1&permit_filter_adjustment=false&server=TW2&rank=GRANDMASTER",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472225256","time":"2026-12-16T03:15:52.181Z","place":4,"comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_rakan19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"TW2_472212036","time":"2026-12-16T01:57:15.507Z","place":4,"comp":"Draven · Kai’Sa Illbeats","units":["da_braum19","da_draven19","da_illaoi19","da_kaisa19","da_olaf19","da_swain19","da_twistedfate19","da_vayne19"]},
      {"id":"TW2_472209357","time":"2026-12-16T01:16:30.217Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","units":["da_gnar19","da_graves19","da_olaf19","da_pyke19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]}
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
    "region": "TW",
    "server": "TW2",
    "player": "肥寶九五血量換夢想要拚#123",
    "url": "https://tactics.tools/player/tw/%E8%82%A5%E5%AF%B6%E4%B9%9D%E4%BA%94%E8%A1%80%E9%87%8F%E6%8F%9B%E5%A4%A2%E6%83%B3%E8%A6%81%E6%8B%9A/123",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472227319","time":"2026-12-16T03:34:36.244Z","place":7,"comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_garen19","da_ksante19","da_leona19","da_malzahar19","da_viego19","da_yone19"]},
      {"id":"TW2_472220231","time":"2026-12-16T02:52:01.789Z","place":3,"comp":"","units":["da_19_ahri","da_galio19","da_garen19","da_illaoi19","da_ksante19","da_leona19","da_lucian19","da_nidalee19","da_rakan19","da_yuumi19"]},
      {"id":"TW2_472212036","time":"2026-12-16T01:57:15.507Z","place":2,"comp":"Xayah · Cổ Phong","units":["da_alune19","da_drmundo19","da_janna19","da_ksante19","da_leesin19","da_leona19","da_missfortune19","da_wukong19","da_xayah19"]}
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
    "region": "TW",
    "server": "TW2",
    "player": "邊渡友次子#0303",
    "url": "https://tactics.tools/player/tw/%E9%82%8A%E6%B8%A1%E5%8F%8B%E6%AC%A1%E5%AD%90/0303",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"TW2_472225130","time":"2026-12-16T03:05:08.241Z","place":3,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_graves19","da_olaf19","da_pyke19","da_rell19","da_taric19","da_twistedfate19","da_vayne19","da_yorick19","da_zac19"]},
      {"id":"TW2_472212036","time":"2026-12-16T01:57:15.507Z","place":6,"comp":"","units":["da_19_ahri","da_jax19","da_ksante19","da_kennen19","da_leona19","da_lillia19","da_nasus19","da_renataglasc19"]}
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
    "region": "VN",
    "server": "VN2",
    "player": "Muôn Đời Đế Tôn#vn2",
    "url": "https://tactics.tools/player/vn/Mu%C3%B4n%20%C4%90%E1%BB%9Di%20%C4%90%E1%BA%BF%20T%C3%B4n/vn2",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674063039","time":"2026-12-16T03:34:31.302Z","place":6,"comp":"Viego · Briar","units":["da_amumu19","da_briar19","da_camille19","da_kayn19","da_viego19","da_yasuo19","da_yone19"]},
      {"id":"VN2_1674045021","time":"2026-12-16T03:00:52.202Z","place":8,"comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_ksante19","da_kennen19","da_lillia19","da_nasus19","da_seraphine19_indie"]},
      {"id":"VN2_1674006764","time":"2026-12-16T02:19:47.630Z","place":2,"comp":"","units":["da_19_ahri","da_drmundo19","da_galio19","da_garen19","da_ksante19","da_leona19","da_lucian19","da_smeech19","da_yuumi19"]}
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
    "region": "VN",
    "server": "VN2",
    "player": "PlayDuo Akiraz#9999",
    "url": "https://tactics.tools/player/vn/PlayDuo%20Akiraz/9999",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674076008","time":"2026-12-16T03:47:55.611Z","place":5,"comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_nunu19","da_pyke19","da_swain19"]},
      {"id":"VN2_1674001486","time":"2026-12-16T01:49:33.840Z","place":4,"comp":"Zeri · Vladimir","units":["da_bard19","da_galio19","da_ksante19","da_kayn19","da_nasus19","da_smeech19","da_swain19","da_vladimir19","da_zeri19"]},
      {"id":"VN2_1673991325","time":"2026-12-16T01:10:57.931Z","place":2,"comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_jhin19","da_ksante19","da_lucian19","da_mel19","da_missfortune19","da_nasus19","da_rell19","da_thresh19","da_vladimir19"]}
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
    "region": "VN",
    "server": "VN2",
    "player": "PlayDuo HuỳnhĐức#ABD",
    "url": "https://tactics.tools/player/vn/PlayDuo%20Hu%E1%BB%B3nh%C4%90%E1%BB%A9c/ABD",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674045021","time":"2026-12-16T03:00:52.202Z","place":6,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19"]},
      {"id":"VN2_1674001486","time":"2026-12-16T01:49:33.840Z","place":7,"comp":"","units":["da_bard19","da_galio19","da_karthus19","da_kayle19","da_locke19","da_olaf19","da_sett19","da_swain19"]},
      {"id":"VN2_1673991325","time":"2026-12-16T01:10:57.931Z","place":3,"comp":"","units":["da_19_ahri","da_drmundo19","da_galio19","da_garen19","da_illaoi19","da_leona19","da_lucian19","da_smeech19","da_yuumi19"]}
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
    "region": "VN",
    "server": "VN2",
    "player": "RF N6M#139",
    "url": "https://tactics.tools/player/vn/RF%20N6M/139",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674057866","time":"2026-12-16T03:40:03.650Z","place":8,"comp":"","units":["da_jinx19","da_ksante19","da_lucian19","da_missfortune19","da_rell19","da_tibbers19","da_wukong19","da_xayah19"]},
      {"id":"VN2_1674045021","time":"2026-12-16T03:00:52.202Z","place":4,"comp":"Mordekaiser · Pentakill","units":["da_karthus19","da_kayle19","da_locke19","da_mordekaiser19","da_olaf19","da_sett19","da_swain19","da_yorick19"]},
      {"id":"VN2_1674006764","time":"2026-12-16T02:19:47.630Z","place":3,"comp":"Aphelios · Yone","units":["da_amumu19","da_aphelios19","da_briar19","da_camille19","da_kayn19","da_viego19","da_yasuo19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "Ri Le#2406",
    "url": "https://tactics.tools/player/vn/Ri%20Le/2406",
    "source": "Tactics.tools",
    "matches": [
      {"id":"tt-e3ed8608f1dab9c1","place":1,"comp":"Kayle · Mel Jazz","units":["Olaf","Swain","Galio","Kayle","Locke","Mel","Yorick","Rell","Rakan","Smeech"]},
      {"id":"tt-5904f85237db5277","place":4,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["Olaf","Yorick","Vayne","Zac","Pyke","Twisted Fate","Graves","Taric","Gnar"]},
      {"id":"tt-fef509ec59053895","place":3,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["Olaf","Taric","Vayne","Zac","Pyke","Yorick","Graves","Twisted Fate"]}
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
    "region": "VN",
    "server": "VN2",
    "player": "SSC Kiras#001",
    "url": "https://tactics.tools/player/vn/SSC%20Kiras/001",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674036130","time":"2026-12-16T02:48:28.514Z","place":8,"comp":"","units":["da_braum19","da_drmundo19","da_illaoi19","da_mel19","da_olaf19","da_rell19","da_renekton19","da_sona19","da_thresh19","da_vladimir19"]},
      {"id":"VN2_1673995558","time":"2026-12-16T01:46:45.691Z","place":8,"comp":"","units":["da_alune19","da_galio19","da_ksante19","da_sett19","da_taric19"]},
      {"id":"VN2_1673991325","time":"2026-12-16T01:10:57.931Z","place":6,"comp":"","units":["da_alune19","da_garen19","da_ksante19","da_mel19","da_nunu19","da_renataglasc19","da_sett19","da_sona19","da_thresh19","da_vladimir19"]}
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
    "region": "VN",
    "server": "VN2",
    "player": "VKain1#krahs",
    "url": "https://tactics.tools/player/vn/VKain1/krahs",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674049285","time":"2026-12-16T03:16:11.484Z","place":5,"comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_aurora19","da_bard19","da_galio19","da_locke19","da_mel19","da_pyke19","da_swain19"]},
      {"id":"VN2_1674024157","time":"2026-12-16T02:32:57.783Z","place":3,"comp":"Kayle · Mel Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_mel19","da_olaf19","da_rakan19","da_swain19","da_yorick19"]},
      {"id":"VN2_1673995558","time":"2026-12-16T01:46:45.691Z","place":1,"comp":"Senna · Amumu","units":["da_akali_truedamage19","da_amumu19","da_ekko19","da_jax19","da_kennen19","da_missfortune19","da_senna19","da_vi19","da_yasuo19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "server": "VN2",
    "player": "Zuess#22222",
    "url": "https://tactics.tools/player/vn/Zuess/22222",
    "source": "MetaTFT Explorer",
    "consecutive": false,
    "matches": [
      {"id":"VN2_1674057866","time":"2026-12-16T03:40:03.650Z","place":5,"comp":"Xayah · Cổ Phong","units":["da_galio19","da_illaoi19","da_jinx19","da_leesin19","da_lucian19","da_senna19","da_wukong19","da_xayah19"]},
      {"id":"VN2_1674006764","time":"2026-12-16T02:19:47.630Z","place":4,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_jinx19","da_lucian19","da_mel19","da_shyvana19","da_smeech19","da_yuumi19"]},
      {"id":"VN2_1673995558","time":"2026-12-16T01:46:45.691Z","place":5,"comp":"","units":["da_braum19","da_draven19","da_gnar19","da_olaf19","da_rell19","da_twistedfate19","da_vayne19","da_vi19","da_yorick19"]}
    ]
  }
];
