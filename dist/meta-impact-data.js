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
    "region": "KR",
    "player": "그리드#12345",
    "url": "https://tactics.tools/player/kr/%EA%B7%B8%EB%A6%AC%EB%93%9C/12345",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-49b2ce666483b0cf",
        "place": 1,
        "comp": "",
        "units": [
          "Sett",
          "Xayah",
          "Jinx",
          "Shyvana",
          "Lee Sin",
          "Wukong",
          "Janna",
          "Rakan",
          "Lux",
          "Sona"
        ]
      },
      {
        "id": "tt-8e58e9c8490f9660",
        "place": 4,
        "comp": "",
        "units": [
          "Taric",
          "Zac",
          "Pyke",
          "Yorick",
          "Graves",
          "Zeri",
          "Locke",
          "Swain"
        ]
      },
      {
        "id": "tt-9a8391156b659d22",
        "place": 3,
        "comp": "Jhin · Cổ Điển",
        "compId": "classical-jhin",
        "units": [
          "Lucian",
          "Jhin",
          "Thresh",
          "Malzahar",
          "Galio",
          "Vladimir",
          "Karthus",
          "Smeech",
          "Viego",
          "Sona"
        ]
      },
      {
        "id": "tt-a2497b28c359787c",
        "place": 2,
        "comp": "Kayle · Mel Jazz",
        "units": [
          "Bard",
          "Kayle",
          "Olaf",
          "Swain",
          "Galio",
          "Yorick",
          "Locke",
          "Mel",
          "Zeri",
          "Nunu & Willump"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "삼  디#KR2",
    "url": "https://tactics.tools/player/kr/%EC%82%BC%20%20%EB%94%94/KR2",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-a8ee725259df6b8b",
        "place": 3,
        "comp": "Renata · Jax",
        "units": [
          "Lillia",
          "Kennen",
          "Renata Glasc",
          "Nasus",
          "K’Sante",
          "Jax",
          "Ahri"
        ]
      },
      {
        "id": "tt-8fb86a1b2e5ed539",
        "place": 1,
        "comp": "Mordekaiser · 7 Pentakill",
        "units": [
          "Olaf",
          "Viego",
          "Karthus",
          "Yorick",
          "Mordekaiser",
          "Yone",
          "Rell",
          "Mel",
          "Nidalee",
          "Rakan"
        ]
      },
      {
        "id": "tt-f9aabc78f533af43",
        "place": 6,
        "comp": "Viego · Briar",
        "units": [
          "Viego",
          "Kayn",
          "Briar",
          "Yorick",
          "Amumu",
          "Olaf",
          "Yone",
          "Garen"
        ]
      },
      {
        "id": "tt-9ae0186cb9b946aa",
        "place": 1,
        "comp": "",
        "units": [
          "Jax",
          "Lillia",
          "Ashe",
          "Taric",
          "Gragas",
          "Ahri",
          "Syndra",
          "Zac",
          "Graves"
        ]
      },
      {
        "id": "tt-8c371bd6866d732c",
        "place": 5,
        "comp": "Ahri · Alune",
        "compId": "ahri-lv8",
        "units": [
          "K’Sante",
          "Garen",
          "Malzahar",
          "Leona",
          "Alune",
          "Ahri",
          "Nidalee",
          "Dr. Mundo",
          "Viego"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "Ssangyeop#1234",
    "url": "https://tactics.tools/player/kr/Ssangyeop/1234",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-bd806f6d064060b2",
        "place": 3,
        "comp": "Evelynn · Kai’Sa",
        "compId": "not-solo-evelynn",
        "units": [
          "Gragas",
          "Evelynn",
          "Samira",
          "Ekko",
          "Leona",
          "Kai’Sa",
          "K’Sante"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "띵 땡#KR1",
    "url": "https://tactics.tools/player/kr/%EB%9D%B5%20%EB%95%A1/KR1",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-2b45ee3bb0389d37",
        "place": 8,
        "comp": "",
        "units": [
          "Draven",
          "Nasus",
          "Galio",
          "K’Sante",
          "Bard",
          "Smeech",
          "Vladimir",
          "Mel",
          "Rell"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "KR",
    "player": "NAVI Jip pok#navi",
    "url": "https://tactics.tools/player/kr/NAVI%20Jip%20pok/navi",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-a3d3a6aae35fca8d",
        "place": 5,
        "comp": "Vayne · Graves Dũng Sĩ",
        "compId": "academy-vayne-graves",
        "units": [
          "Olaf",
          "Taric",
          "Zac",
          "Pyke",
          "Twisted Fate",
          "Vayne",
          "Graves",
          "Yorick"
        ]
      },
      {
        "id": "tt-ba8ed3b6a60b20b6",
        "place": 1,
        "comp": "Ahri · Alune",
        "compId": "ahri-lv8",
        "units": [
          "K’Sante",
          "Malzahar",
          "Viego",
          "Alune",
          "Yone",
          "Garen",
          "Leona",
          "Ahri",
          "Nidalee",
          "Rell"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "player": "作 息#1202",
    "url": "https://tactics.tools/player/tw/%E4%BD%9C%20%E6%81%AF/1202",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-310af82e4232b545",
        "place": 1,
        "comp": "Draven · Kai’Sa",
        "units": [
          "Braum",
          "Kai’Sa",
          "Draven",
          "Illaoi",
          "Swain",
          "Gragas",
          "Twisted Fate",
          "Gnar",
          "Mel"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "TW",
    "player": "桃子葛格#5793",
    "url": "https://tactics.tools/player/tw/%E6%A1%83%E5%AD%90%E8%91%9B%E6%A0%BC/5793",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-1500e69e486a2897",
        "place": 6,
        "comp": "Locke · Aurora R&B Jazz",
        "compId": "rb-jazz-mel-locke-duo",
        "units": [
          "Swain",
          "Galio",
          "Locke",
          "Bard",
          "Alistar",
          "Pyke",
          "Aurora",
          "Mel",
          "Graves"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "FRB TDD111#0111",
    "url": "https://tactics.tools/player/vn/FRB%20TDD111/0111",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-8161432c8d694d20",
        "place": 2,
        "comp": "Jinx · Mel Jazz",
        "compId": "ionic-jazz",
        "units": [
          "Galio",
          "Shyvana",
          "Lucian",
          "Jinx",
          "Braum",
          "Annie",
          "Mel",
          "Yuumi",
          "Smeech"
        ]
      },
      {
        "id": "tt-26c8019aa9a8fd87",
        "place": 2,
        "comp": "Tristana · Hyperpop",
        "units": [
          "Ziggs",
          "Kobuko",
          "Tristana",
          "Lulu",
          "Seraphine",
          "Swain",
          "Garen",
          "Teemo",
          "Rell",
          "Rakan"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "Ri Le#2406",
    "url": "https://tactics.tools/player/vn/Ri%20Le/2406",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-e3ed8608f1dab9c1",
        "place": 1,
        "comp": "Kayle · Mel Jazz",
        "units": [
          "Olaf",
          "Swain",
          "Galio",
          "Kayle",
          "Locke",
          "Mel",
          "Yorick",
          "Rell",
          "Rakan",
          "Smeech"
        ]
      },
      {
        "id": "tt-5904f85237db5277",
        "place": 4,
        "comp": "Vayne · Graves Dũng Sĩ",
        "compId": "academy-vayne-graves",
        "units": [
          "Olaf",
          "Yorick",
          "Vayne",
          "Zac",
          "Pyke",
          "Twisted Fate",
          "Graves",
          "Taric",
          "Gnar"
        ]
      },
      {
        "id": "tt-fef509ec59053895",
        "place": 3,
        "comp": "Vayne · Graves Dũng Sĩ",
        "compId": "academy-vayne-graves",
        "units": [
          "Olaf",
          "Taric",
          "Vayne",
          "Zac",
          "Pyke",
          "Yorick",
          "Graves",
          "Twisted Fate"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "FEEDLATAO#2508",
    "url": "https://tactics.tools/player/vn/FEEDLATAO/2508",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-657b30453a6347e7",
        "place": 1,
        "comp": "Jhin · Cổ Điển",
        "compId": "classical-jhin",
        "units": [
          "Nasus",
          "Galio",
          "Thresh",
          "K’Sante",
          "Lucian",
          "Vladimir",
          "Jhin",
          "Mel",
          "Rakan",
          "Nidalee"
        ]
      },
      {
        "id": "tt-8d24253be87bef6b",
        "place": 1,
        "comp": "Malzahar · Baron Nashor",
        "units": [
          "Elise",
          "Malzahar",
          "Shyvana",
          "Nunu & Willump",
          "Baron Nashor",
          "Sona",
          "Jinx",
          "Rakan",
          "Garen"
        ]
      },
      {
        "id": "tt-dfe24d5e220fb727",
        "place": 6,
        "comp": "Kayle · Mel Jazz",
        "units": [
          "Galio",
          "Olaf",
          "Bard",
          "Kayle",
          "Locke",
          "Swain",
          "Mel",
          "Yorick",
          "Twisted Fate"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "na1kxhnahp#6677",
    "url": "https://tactics.tools/player/vn/na1kxhnahp/6677",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-51d9a349a58ebbeb",
        "place": 8,
        "comp": "Senna · Amumu True Damage",
        "units": [
          "Amumu",
          "Qiyana",
          "Senna",
          "Ekko",
          "Yasuo",
          "Kennen",
          "Kayn"
        ]
      },
      {
        "id": "tt-aad09e00bd558a4c",
        "place": 1,
        "comp": "Kayle · Mel Jazz",
        "units": [
          "Galio",
          "Bard",
          "Yorick",
          "Kayle",
          "Mel",
          "Swain",
          "Locke",
          "Olaf",
          "Smeech"
        ]
      }
    ]
  },
  {
    "patch": "19.2",
    "region": "VN",
    "player": "pna1#3101",
    "url": "https://tactics.tools/player/vn/pna1/3101",
    "source": "Tactics.tools",
    "matches": [
      {
        "id": "tt-dd89ecbb3aa7970f",
        "place": 6,
        "comp": "Kayle · Mel Jazz",
        "units": [
          "Olaf",
          "Bard",
          "Swain",
          "Kayle",
          "Galio",
          "Mel",
          "Yorick",
          "Locke"
        ]
      },
      {
        "id": "tt-5e761b8e3d725af4",
        "place": 2,
        "comp": "",
        "units": [
          "Yasuo",
          "Yasuo",
          "Yasuo",
          "Yasuo"
        ]
      }
    ]
  },
  {
    "patch": "Trước 19.2",
    "region": "BR",
    "player": "maggot#knot",
    "url": "https://topmeta.gg/match-history/br/maggot-knot/",
    "source": "TopMETA",
    "matches": [
      {
        "id": "BR1_3314443556",
        "time": "2026-12-14T22:20:29.178Z",
        "place": 4,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_pyke19",
          "da_kayle19",
          "da_mel19",
          "da_locke19",
          "da_yorick19",
          "da_swain19",
          "da_bard19",
          "da_galio19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314427810",
        "time": "2026-12-14T21:43:48.351Z",
        "place": 1,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_kayle19",
          "da_mel19",
          "da_locke19",
          "da_yorick19",
          "da_vayne19",
          "da_swain19",
          "da_bard19",
          "da_galio19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314402469",
        "time": "2026-12-14T20:20:27.867Z",
        "place": 5,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_zac19",
          "da_yorick19",
          "da_graves19",
          "da_olaf19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3313987271",
        "time": "2026-12-13T17:47:59.781Z",
        "place": 2,
        "comp": "",
        "units": [
          "da_smeech19",
          "da_vladimir19",
          "da_thresh19",
          "da_mel19",
          "da_jhin19",
          "da_ksante19",
          "da_galio19",
          "da_nasus19",
          "da_lucian19"
        ]
      },
      {
        "id": "BR1_3313970209",
        "time": "2026-12-13T17:03:00.283Z",
        "place": 4,
        "comp": "",
        "units": [
          "da_taliyah19",
          "da_zac19",
          "da_graves19",
          "da_yuumi19",
          "da_alune19",
          "da_braum19",
          "da_illaoi19",
          "da_renekton19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3313948520",
        "time": "2026-12-13T16:14:22.258Z",
        "place": 1,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_yorick19",
          "da_vayne19",
          "da_graves19",
          "da_zac19",
          "da_locke19",
          "da_taric19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3313769073",
        "time": "2026-12-13T00:59:56.873Z",
        "place": 7,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_graves19",
          "da_vayne19",
          "da_zac19",
          "da_yorick19",
          "da_olaf19",
          "da_gnar19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3313747745",
        "time": "2026-12-13T00:22:23.886Z",
        "place": 3,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_twistedfate19",
          "da_pyke19",
          "da_vayne19",
          "da_zac19",
          "da_yorick19",
          "da_graves19",
          "da_draven19",
          "da_gnar19",
          "da_olaf19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3313732890",
        "time": "2026-12-12T23:53:07.796Z",
        "place": 8,
        "comp": "",
        "units": [
          "da_vladimir19",
          "da_thresh19",
          "da_jhin19",
          "da_mel19",
          "da_xayah19",
          "da_ksante19",
          "da_galio19",
          "da_nasus19",
          "da_lucian19"
        ]
      },
      {
        "id": "BR1_3313649404",
        "time": "2026-12-12T20:21:41.659Z",
        "place": 2,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_yorick19",
          "da_vayne19",
          "da_zac19",
          "da_graves19",
          "da_draven19",
          "da_olaf19",
          "da_gnar19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3313630423",
        "time": "2026-12-12T19:37:52.176Z",
        "place": 2,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_zac19",
          "da_vayne19",
          "da_yorick19",
          "da_graves19",
          "da_qiyana19",
          "da_gnar19",
          "da_olaf19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3313616620",
        "time": "2026-12-12T19:02:14.586Z",
        "place": 4,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_twistedfate19",
          "da_pyke19",
          "da_zac19",
          "da_vayne19",
          "da_graves19",
          "da_yorick19",
          "da_taric19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3313605031",
        "time": "2026-12-12T18:26:04.036Z",
        "place": 3,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_yorick19",
          "da_vayne19",
          "da_zac19",
          "da_graves19",
          "da_olaf19",
          "da_taric19",
          "da_gnar19"
        ]
      },
      {
        "id": "BR1_3313589625",
        "time": "2026-12-12T17:55:08.453Z",
        "place": 5,
        "comp": "",
        "units": [
          "da_smeech19",
          "da_vladimir19",
          "da_thresh19",
          "da_jhin19",
          "da_mel19",
          "da_galio19",
          "da_ksante19",
          "da_nasus19",
          "da_lucian19"
        ]
      },
      {
        "id": "BR1_3313581135",
        "time": "2026-12-12T17:20:52.671Z",
        "place": 8,
        "comp": "",
        "units": [
          "da_vladimir19",
          "da_mel19",
          "da_thresh19",
          "da_jhin19",
          "da_ksante19",
          "da_galio19",
          "da_nasus19",
          "da_lucian19"
        ]
      },
      {
        "id": "BR1_3313569264",
        "time": "2026-12-12T16:42:55.485Z",
        "place": 5,
        "comp": "",
        "units": [
          "da_vladimir19",
          "da_thresh19",
          "da_mel19",
          "da_jhin19",
          "da_ksante19",
          "da_galio19",
          "da_nasus19",
          "da_lucian19"
        ]
      },
      {
        "id": "BR1_3313555400",
        "time": "2026-12-12T16:04:01.081Z",
        "place": 3,
        "comp": "",
        "units": [
          "da_vladimir19",
          "da_thresh19",
          "da_mel19",
          "da_jhin19",
          "da_ksante19",
          "da_galio19",
          "da_lucian19",
          "da_nasus19"
        ]
      },
      {
        "id": "BR1_3313545545",
        "time": "2026-12-12T15:26:38.021Z",
        "place": 1,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_zac19",
          "da_graves19",
          "da_yorick19",
          "da_olaf19",
          "da_gnar19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3313524774",
        "time": "2026-12-12T14:18:05.511Z",
        "place": 1,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_graves19",
          "da_zac19",
          "da_yorick19",
          "da_kaisa19",
          "da_gnar19",
          "da_olaf19",
          "da_taric19"
        ]
      }
    ]
  },
  {
    "patch": "Trước 19.2",
    "region": "BR",
    "player": "Strikes#br1",
    "url": "https://topmeta.gg/match-history/br/Strikes-br1/",
    "source": "TopMETA",
    "matches": [
      {
        "id": "BR1_3314705561",
        "time": "2026-12-15T18:30:59.642Z",
        "place": 7,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_graves19",
          "da_vayne19",
          "da_zac19",
          "da_yorick19",
          "da_olaf19",
          "da_taric19",
          "da_gnar19"
        ]
      },
      {
        "id": "BR1_3314700233",
        "time": "2026-12-15T18:02:03.640Z",
        "place": 8,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_graves19",
          "da_vayne19",
          "da_zac19",
          "da_yorick19",
          "da_olaf19",
          "da_gnar19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3314685987",
        "time": "2026-12-15T17:29:32.714Z",
        "place": 4,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_zac19",
          "da_graves19",
          "da_yorick19",
          "da_taric19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "BR1_3314678690",
        "time": "2026-12-15T16:51:44.027Z",
        "place": 3,
        "comp": "",
        "units": [
          "da_pyke19",
          "da_kayle19",
          "da_vayne19",
          "da_yorick19",
          "da_locke19",
          "da_swain19",
          "da_olaf19",
          "da_varus19"
        ]
      },
      {
        "id": "BR1_3314671613",
        "time": "2026-12-15T16:11:54.820Z",
        "place": 3,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_zac19",
          "da_vayne19",
          "da_graves19",
          "da_yorick19",
          "da_camille19",
          "da_taric19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314662796",
        "time": "2026-12-15T15:40:37.823Z",
        "place": 8,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_zac19",
          "da_yorick19",
          "da_graves19",
          "da_olaf19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3314659372",
        "time": "2026-12-15T15:06:39.745Z",
        "place": 5,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_graves19",
          "da_zac19",
          "da_vayne19",
          "da_braum19",
          "da_olaf19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3314654157",
        "time": "2026-12-15T14:30:25.145Z",
        "place": 7,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_zac19",
          "da_graves19",
          "da_yorick19",
          "da_olaf19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3314642673",
        "time": "2026-12-15T13:46:13.580Z",
        "place": 1,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_zac19",
          "da_graves19",
          "da_yorick19",
          "da_taric19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "BR1_3314610477",
        "time": "2026-12-15T05:36:18.401Z",
        "place": 7,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_zac19",
          "da_vayne19",
          "da_yorick19",
          "da_graves19",
          "da_olaf19",
          "da_gnar19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3314604810",
        "time": "2026-12-15T05:03:40.969Z",
        "place": 7,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_graves19",
          "da_zac19",
          "da_vayne19",
          "da_yorick19",
          "da_olaf19",
          "da_taric19",
          "da_gnar19"
        ]
      },
      {
        "id": "BR1_3314604036",
        "time": "2026-12-15T04:26:55.702Z",
        "place": 6,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_graves19",
          "da_zac19",
          "da_vayne19",
          "da_yorick19",
          "da_taric19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314576849",
        "time": "2026-12-15T03:06:23.227Z",
        "place": 1,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_zac19",
          "da_yorick19",
          "da_graves19",
          "da_olaf19",
          "da_taric19",
          "da_gnar19"
        ]
      },
      {
        "id": "BR1_3314566279",
        "time": "2026-12-15T02:28:23.440Z",
        "place": 4,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_yorick19",
          "da_zac19",
          "da_vayne19",
          "da_graves19",
          "da_taric19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314549385",
        "time": "2026-12-15T01:54:56.063Z",
        "place": 3,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_zac19",
          "da_vayne19",
          "da_yorick19",
          "da_graves19",
          "da_gnar19",
          "da_olaf19",
          "da_taric19"
        ]
      },
      {
        "id": "BR1_3314529249",
        "time": "2026-12-15T01:12:16.300Z",
        "place": 5,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_missfortune19",
          "da_vayne19",
          "da_zac19",
          "da_yorick19",
          "da_graves19",
          "da_samira19",
          "da_olaf19",
          "da_taric19"
        ]
      }
    ]
  },
  {
    "patch": "Trước 19.2",
    "region": "BR",
    "player": "tibalandd#br1",
    "url": "https://topmeta.gg/match-history/br/tibalandd-br1/",
    "source": "TopMETA",
    "matches": [
      {
        "id": "BR1_3314505697",
        "time": "2026-12-15T00:33:04.701Z",
        "place": 1,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_zeri19",
          "da_yorick19",
          "da_kayle19",
          "da_locke19",
          "da_mel19",
          "da_swain19",
          "da_bard19",
          "da_galio19",
          "da_jax19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314487277",
        "time": "2026-12-14T23:52:04.880Z",
        "place": 1,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_zeri19",
          "da_yorick19",
          "da_kayle19",
          "da_mel19",
          "da_locke19",
          "da_swain19",
          "da_bard19",
          "da_galio19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314469170",
        "time": "2026-12-14T23:16:08.799Z",
        "place": 5,
        "comp": "",
        "units": [
          "da_yasuo19",
          "da_yone19",
          "da_viego19",
          "da_amumu19",
          "da_briar19",
          "da_syndra19",
          "da_camille19",
          "da_kayn19"
        ]
      },
      {
        "id": "BR1_3314453083",
        "time": "2026-12-14T22:39:25.591Z",
        "place": 3,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_mel19",
          "da_kayle19",
          "da_yorick19",
          "da_locke19",
          "da_swain19",
          "da_bard19",
          "da_galio19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314433997",
        "time": "2026-12-14T22:03:05.682Z",
        "place": 6,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_kayle19",
          "da_yorick19",
          "da_mel19",
          "da_locke19",
          "da_swain19",
          "da_galio19",
          "da_bard19",
          "da_olaf19",
          "da_yunara19"
        ]
      },
      {
        "id": "BR1_3314425323",
        "time": "2026-12-14T21:27:10.267Z",
        "place": 4,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_kayle19",
          "da_mel19",
          "da_yorick19",
          "da_locke19",
          "da_galio19",
          "da_bard19",
          "da_swain19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314412326",
        "time": "2026-12-14T20:52:20.917Z",
        "place": 4,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_kayle19",
          "da_mel19",
          "da_locke19",
          "da_yorick19",
          "da_galio19",
          "da_bard19",
          "da_swain19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314243022",
        "time": "2026-12-14T02:36:21.602Z",
        "place": 7,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_yorick19",
          "da_kayle19",
          "da_locke19",
          "da_mel19",
          "da_galio19",
          "da_swain19",
          "da_bard19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314217530",
        "time": "2026-12-14T01:47:50.626Z",
        "place": 2,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_zeri19",
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_mel19",
          "da_galio19",
          "da_swain19",
          "da_bard19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314195962",
        "time": "2026-12-14T01:10:04.234Z",
        "place": 3,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_zeri19",
          "da_kayle19",
          "da_yorick19",
          "da_locke19",
          "da_mel19",
          "da_galio19",
          "da_swain19",
          "da_bard19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314184146",
        "time": "2026-12-14T00:36:28.661Z",
        "place": 4,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_mel19",
          "da_bard19",
          "da_swain19",
          "da_galio19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314161412",
        "time": "2026-12-13T23:56:46.339Z",
        "place": 6,
        "comp": "",
        "units": [
          "da_zeri19",
          "da_leona19",
          "da_locke19",
          "da_ksante19",
          "da_jax19",
          "da_nasus19",
          "da_kennen19",
          "da_lillia19"
        ]
      },
      {
        "id": "BR1_3314141446",
        "time": "2026-12-13T23:22:24.186Z",
        "place": 5,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_kayle19",
          "da_mel19",
          "da_locke19",
          "da_yorick19",
          "da_swain19",
          "da_bard19",
          "da_galio19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314129181",
        "time": "2026-12-13T22:50:48.554Z",
        "place": 6,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_mel19",
          "da_kayle19",
          "da_yorick19",
          "da_locke19",
          "da_galio19",
          "da_bard19",
          "da_swain19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3314108781",
        "time": "2026-12-13T22:22:32.689Z",
        "place": 8,
        "comp": "",
        "units": [
          "da_leona19",
          "da_jax19",
          "da_seraphine19_indie",
          "da_nasus19",
          "da_lillia19",
          "da_kennen19"
        ]
      },
      {
        "id": "BR1_3314087981",
        "time": "2026-12-13T21:39:31.652Z",
        "place": 4,
        "comp": "",
        "units": [
          "da_vi19",
          "da_leona19",
          "da_ksante19",
          "da_nasus19",
          "da_seraphine19_indie",
          "da_jax19",
          "da_lillia19",
          "da_kennen19"
        ]
      },
      {
        "id": "BR1_3314075385",
        "time": "2026-12-13T21:02:36.746Z",
        "place": 2,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_zeri19",
          "da_kayle19",
          "da_locke19",
          "da_mel19",
          "da_yorick19",
          "da_swain19",
          "da_galio19",
          "da_bard19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3313603860",
        "time": "2026-12-12T18:35:23.572Z",
        "place": 1,
        "comp": "",
        "units": [
          "da_vi19",
          "da_zeri19",
          "da_leona19",
          "da_ksante19",
          "da_jax19",
          "da_nasus19",
          "da_seraphine19_indie",
          "da_kennen19",
          "da_lillia19"
        ]
      },
      {
        "id": "BR1_3313592860",
        "time": "2026-12-12T18:04:28.906Z",
        "place": 7,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_kayle19",
          "da_locke19",
          "da_mel19",
          "da_yorick19",
          "da_bard19",
          "da_swain19",
          "da_galio19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3313284306",
        "time": "2026-12-11T21:16:48.697Z",
        "place": 4,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_mel19",
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_bard19",
          "da_galio19",
          "da_swain19",
          "da_olaf19"
        ]
      }
    ]
  },
  {
    "patch": "Trước 19.2",
    "region": "EUNE",
    "player": "TheBeastKid#EUNE",
    "url": "https://topmeta.gg/match-history/eune/TheBeastKid-EUNE/",
    "source": "TopMETA",
    "matches": [
      {
        "id": "EUN1_4040667355",
        "time": "2026-12-15T16:05:08.944Z",
        "place": 1,
        "comp": "Akali · True Damage",
        "units": [
          "da_smeech19",
          "da_nunu19",
          "da_vi19",
          "da_akali_truedamage19",
          "da_yasuo19",
          "da_ekko19",
          "da_bard19",
          "da_galio19",
          "da_jax19"
        ]
      },
      {
        "id": "EUN1_4040653165",
        "time": "2026-12-15T15:17:47.568Z",
        "place": 6,
        "comp": "",
        "units": [
          "da_smeech19",
          "da_vi19",
          "da_nunu19",
          "da_yasuo19",
          "da_ekko19",
          "da_galio19",
          "da_bard19",
          "da_jax19",
          "da_kennen19"
        ]
      },
      {
        "id": "EUN1_4040631875",
        "time": "2026-12-15T14:35:56.091Z",
        "place": 5,
        "comp": "Akali · True Damage",
        "units": [
          "da_smeech19",
          "da_vi19",
          "da_nunu19",
          "da_akali_truedamage19",
          "da_yasuo19",
          "da_ekko19",
          "da_galio19",
          "da_bard19",
          "da_jax19"
        ]
      },
      {
        "id": "EUN1_4040620965",
        "time": "2026-12-15T13:58:01.174Z",
        "place": 1,
        "comp": "Akali · True Damage",
        "units": [
          "da_smeech19",
          "da_rakan19",
          "da_nunu19",
          "da_vi19",
          "da_akali_truedamage19",
          "da_yasuo19",
          "da_ekko19",
          "da_bard19",
          "da_galio19",
          "da_jax19"
        ]
      },
      {
        "id": "EUN1_4040618425",
        "time": "2026-12-15T13:26:29.972Z",
        "place": 7,
        "comp": "",
        "units": [
          "da_smeech19",
          "da_vi19",
          "da_janna19",
          "da_yasuo19",
          "da_xayah19",
          "da_wukong19",
          "da_ekko19",
          "da_senna19",
          "da_jax19"
        ]
      },
      {
        "id": "EUN1_4040612120",
        "time": "2026-12-15T12:51:02.250Z",
        "place": 6,
        "comp": "",
        "units": [
          "da_smeech19",
          "da_vi19",
          "da_nunu19",
          "da_yasuo19",
          "da_bard19",
          "da_galio19",
          "da_ekko19",
          "da_jax19",
          "da_kennen19"
        ]
      },
      {
        "id": "EUN1_4040598763",
        "time": "2026-12-15T12:16:19.218Z",
        "place": 4,
        "comp": "",
        "units": [
          "da_smeech19",
          "da_vi19",
          "da_nunu19",
          "da_yasuo19",
          "da_bard19",
          "da_ekko19",
          "da_galio19",
          "da_jax19",
          "da_kennen19"
        ]
      },
      {
        "id": "EUN1_4040593463",
        "time": "2026-12-15T11:38:14.715Z",
        "place": 3,
        "comp": "",
        "units": [
          "da_smeech19",
          "da_nunu19",
          "da_jinx19",
          "da_mel19",
          "da_yuumi19",
          "da_shyvana19",
          "da_braum19",
          "da_annie19",
          "da_lucian19"
        ]
      },
      {
        "id": "EUN1_4040584688",
        "time": "2026-12-15T10:59:14.416Z",
        "place": 1,
        "comp": "Akali · True Damage",
        "units": [
          "da_smeech19",
          "da_nunu19",
          "da_akali_truedamage19",
          "da_vi19",
          "da_yasuo19",
          "da_yone19",
          "da_ekko19",
          "da_galio19",
          "da_bard19",
          "da_jax19"
        ]
      },
      {
        "id": "EUN1_4040583112",
        "time": "2026-12-15T10:24:35.311Z",
        "place": 6,
        "comp": "",
        "units": [
          "da_vi19",
          "da_rell19",
          "da_yasuo19",
          "da_leona19",
          "da_mel19",
          "da_ksante19",
          "da_ekko19",
          "da_jax19",
          "da_kennen19"
        ]
      },
      {
        "id": "EUN1_4040569053",
        "time": "2026-12-15T09:52:28.075Z",
        "place": 7,
        "comp": "",
        "units": [
          "da_yasuo19",
          "da_ekko19",
          "da_bard19",
          "da_galio19",
          "da_braum19",
          "da_illaoi19",
          "da_jax19",
          "da_kennen19",
          "da_kayn19"
        ]
      },
      {
        "id": "EUN1_4040564070",
        "time": "2026-12-15T09:15:45.164Z",
        "place": 5,
        "comp": "",
        "units": [
          "da_smeech19",
          "da_nunu19",
          "da_vi19",
          "da_yasuo19",
          "da_ekko19",
          "da_galio19",
          "da_bard19",
          "da_jax19",
          "da_kennen19"
        ]
      },
      {
        "id": "EUN1_4040561402",
        "time": "2026-12-15T08:04:00.355Z",
        "place": 1,
        "comp": "Akali · True Damage",
        "units": [
          "da_smeech19",
          "da_sona19",
          "da_vi19",
          "da_nunu19",
          "da_akali_truedamage19",
          "da_yasuo19",
          "da_ekko19",
          "da_galio19",
          "da_bard19",
          "da_jax19",
          "da_kennen19"
        ]
      },
      {
        "id": "EUN1_4040555725",
        "time": "2026-12-15T07:17:02.354Z",
        "place": 6,
        "comp": "Akali · True Damage",
        "units": [
          "da_smeech19",
          "da_vi19",
          "da_nunu19",
          "da_akali_truedamage19",
          "da_yasuo19",
          "da_ekko19",
          "da_bard19",
          "da_galio19",
          "da_jax19"
        ]
      },
      {
        "id": "EUN1_4040559137",
        "time": "2026-12-15T06:19:39.518Z",
        "place": 7,
        "comp": "",
        "units": [
          "da_jinx19",
          "da_aurora19",
          "da_shyvana19",
          "da_graves19",
          "da_tibbers19",
          "da_annie19",
          "da_yunara19",
          "da_elise19",
          "da_elise19"
        ]
      },
      {
        "id": "EUN1_4040551502",
        "time": "2026-12-15T05:23:03.949Z",
        "place": 5,
        "comp": "",
        "units": [
          "da_smeech19",
          "da_vi19",
          "da_nunu19",
          "da_yasuo19",
          "da_ekko19",
          "da_bard19",
          "da_galio19",
          "da_jax19",
          "da_kennen19"
        ]
      },
      {
        "id": "EUN1_4040548727",
        "time": "2026-12-15T04:33:11.985Z",
        "place": 4,
        "comp": "Akali · True Damage",
        "units": [
          "da_smeech19",
          "da_nunu19",
          "da_akali_truedamage19",
          "da_vi19",
          "da_yasuo19",
          "da_bard19",
          "da_galio19",
          "da_ekko19",
          "da_jax19"
        ]
      },
      {
        "id": "EUN1_4040543062",
        "time": "2026-12-15T03:44:40.902Z",
        "place": 3,
        "comp": "",
        "units": [
          "da_yasuo19",
          "da_alistar19",
          "da_aurora19",
          "da_yone19",
          "da_graves19",
          "da_yorick19",
          "da_ekko19",
          "da_qiyana19"
        ]
      },
      {
        "id": "EUN1_4040290416",
        "time": "2026-12-14T16:23:07.317Z",
        "place": 8,
        "comp": "",
        "units": [
          "da_vi19",
          "da_yasuo19",
          "da_aurora19",
          "da_locke19",
          "da_graves19",
          "da_evelynn19",
          "da_qiyana19",
          "da_jax19"
        ]
      },
      {
        "id": "EUN1_4040275107",
        "time": "2026-12-14T15:33:29.068Z",
        "place": 1,
        "comp": "Akali · True Damage",
        "units": [
          "da_smeech19",
          "da_rakan19",
          "da_nunu19",
          "da_vi19",
          "da_akali_truedamage19",
          "da_yasuo19",
          "da_ekko19",
          "da_galio19",
          "da_bard19",
          "da_jax19"
        ]
      }
    ]
  },
  {
    "patch": "Trước 19.2",
    "region": "NA",
    "player": "L9 Soles#6767",
    "url": "https://topmeta.gg/match-history/na/L9%20Soles-6767/",
    "source": "TopMETA",
    "matches": [
      {
        "id": "NA1_5696348661",
        "time": "2026-12-11T03:43:42.465Z",
        "place": 5,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_aurora19",
          "da_alistar19",
          "da_mel19",
          "da_locke19",
          "da_galio19",
          "da_bard19",
          "da_swain19"
        ]
      },
      {
        "id": "NA1_5696321420",
        "time": "2026-12-11T03:06:19.499Z",
        "place": 4,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_alistar19",
          "da_aurora19",
          "da_locke19",
          "da_aurora19",
          "da_galio19",
          "da_swain19",
          "da_bard19"
        ]
      },
      {
        "id": "NA1_5696286425",
        "time": "2026-12-11T02:25:46.925Z",
        "place": 3,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_nunu19",
          "da_alistar19",
          "da_locke19",
          "da_mel19",
          "da_aurora19",
          "da_swain19",
          "da_bard19",
          "da_galio19"
        ]
      },
      {
        "id": "NA1_5696267926",
        "time": "2026-12-11T01:53:41.623Z",
        "place": 5,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_alistar19",
          "da_locke19",
          "da_aurora19",
          "da_aurora19",
          "da_swain19",
          "da_bard19",
          "da_galio19"
        ]
      },
      {
        "id": "NA1_5696244919",
        "time": "2026-12-11T01:18:11.618Z",
        "place": 5,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_rakan19",
          "da_pyke19",
          "da_graves19",
          "da_alistar19",
          "da_locke19",
          "da_aurora19",
          "da_bard19",
          "da_swain19",
          "da_galio19"
        ]
      },
      {
        "id": "NA1_5696208304",
        "time": "2026-12-11T00:35:31.188Z",
        "place": 2,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_aurora19",
          "da_graves19",
          "da_alistar19",
          "da_locke19",
          "da_aurora19",
          "da_galio19",
          "da_swain19",
          "da_bard19"
        ]
      },
      {
        "id": "NA1_5696179645",
        "time": "2026-12-10T23:58:16.518Z",
        "place": 4,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_nunu19",
          "da_locke19",
          "da_aurora19",
          "da_alistar19",
          "da_mel19",
          "da_bard19",
          "da_galio19",
          "da_swain19"
        ]
      },
      {
        "id": "NA1_5696160508",
        "time": "2026-12-10T23:25:34.406Z",
        "place": 4,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_locke19",
          "da_alistar19",
          "da_locke19",
          "da_aurora19",
          "da_galio19",
          "da_bard19",
          "da_swain19"
        ]
      },
      {
        "id": "NA1_5695984698",
        "time": "2026-12-10T15:53:05.835Z",
        "place": 2,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_alistar19",
          "da_locke19",
          "da_aurora19",
          "da_bard19",
          "da_swain19",
          "da_galio19"
        ]
      },
      {
        "id": "NA1_5695984981",
        "time": "2026-12-10T15:09:19.531Z",
        "place": 5,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_pyke19",
          "da_vi19",
          "da_vayne19",
          "da_zac19",
          "da_graves19",
          "da_yorick19",
          "da_olaf19",
          "da_gnar19",
          "da_taric19"
        ]
      },
      {
        "id": "NA1_5695979886",
        "time": "2026-12-10T14:38:08.418Z",
        "place": 7,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_alistar19",
          "da_mel19",
          "da_locke19",
          "da_aurora19",
          "da_galio19",
          "da_swain19",
          "da_bard19"
        ]
      },
      {
        "id": "NA1_5695966390",
        "time": "2026-12-10T14:03:21.971Z",
        "place": 6,
        "comp": "Locke · Aurora Jazz R&B",
        "units": [
          "da_pyke19",
          "da_alistar19",
          "da_mel19",
          "da_locke19",
          "da_alistar19",
          "da_aurora19",
          "da_bard19",
          "da_galio19",
          "da_swain19"
        ]
      }
    ]
  },
  {
    "patch": "Trước 19.2",
    "region": "BR",
    "player": "nojiris#BR1",
    "url": "https://topmeta.gg/match-history/br/nojiris-BR1/",
    "source": "TopMETA",
    "matches": [
      {
        "id": "BR1_3312467307",
        "time": "2026-12-09T09:38:30.744Z",
        "place": 1,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_jax19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3312296635",
        "time": "2026-12-08T22:33:13.062Z",
        "place": 2,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_vladimir19",
          "da_zeri19",
          "da_kayle19",
          "da_yorick19",
          "da_viego19",
          "da_karthus19",
          "da_annie19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3312284738",
        "time": "2026-12-08T22:02:01.619Z",
        "place": 7,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_yorick19",
          "da_kayle19",
          "da_locke19",
          "da_viego19",
          "da_karthus19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3312276368",
        "time": "2026-12-08T21:32:06.354Z",
        "place": 7,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_locke19",
          "da_kayle19",
          "da_yorick19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3312208756",
        "time": "2026-12-08T18:15:39.155Z",
        "place": 1,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "BR1_3312135161",
        "time": "2026-12-08T11:55:39.207Z",
        "place": 5,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3312127844",
        "time": "2026-12-08T11:21:47.160Z",
        "place": 4,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_kayle19",
          "da_yorick19",
          "da_locke19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3312058310",
        "time": "2026-12-08T02:12:50.028Z",
        "place": 5,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "BR1_3312034943",
        "time": "2026-12-08T01:34:55.951Z",
        "place": 3,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_zeri19",
          "da_mordekaiser19",
          "da_kayle19",
          "da_yorick19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3311612786",
        "time": "2026-12-06T22:27:47.281Z",
        "place": 1,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_kayle19",
          "da_yorick19",
          "da_locke19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3311388563",
        "time": "2026-12-06T10:47:15.376Z",
        "place": 2,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_zeri19",
          "da_yorick19",
          "da_kayle19",
          "da_locke19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3311186761",
        "time": "2026-12-05T22:00:02.890Z",
        "place": 3,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_zeri19",
          "da_yorick19",
          "da_kayle19",
          "da_locke19",
          "da_swain19",
          "da_viego19",
          "da_karthus19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3310816978",
        "time": "2026-12-04T22:42:08.499Z",
        "place": 2,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_jax19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3310667406",
        "time": "2026-12-04T10:08:53.178Z",
        "place": 4,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_kayle19",
          "da_yorick19",
          "da_locke19",
          "da_viego19",
          "da_karthus19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3310666354",
        "time": "2026-12-04T09:23:10.104Z",
        "place": 3,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_zeri19",
          "da_kayle19",
          "da_yorick19",
          "da_locke19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "BR1_3310345843",
        "time": "2026-12-03T12:12:22.838Z",
        "place": 1,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_zeri19",
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3310348103",
        "time": "2026-12-03T11:30:39.393Z",
        "place": 2,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_zeri19",
          "da_kayle19",
          "da_locke19",
          "da_yorick19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_olaf19"
        ]
      },
      {
        "id": "BR1_3310284379",
        "time": "2026-12-03T02:35:11.019Z",
        "place": 1,
        "comp": "Mordekaiser · Kayle Pentakill",
        "compId": "pentakill",
        "units": [
          "da_mordekaiser19",
          "da_zeri19",
          "da_kayle19",
          "da_yorick19",
          "da_locke19",
          "da_viego19",
          "da_swain19",
          "da_karthus19",
          "da_gnar19",
          "da_olaf19"
        ]
      }
    ]
  },
  {
    "patch": "Trước 19.2",
    "region": "TR",
    "player": "DenZ#ggwp",
    "url": "https://topmeta.gg/match-history/tr/DenZ-ggwp/",
    "source": "TopMETA",
    "matches": [
      {
        "id": "TR1_1766167473",
        "time": "2026-12-14T23:03:45.911Z",
        "place": 4,
        "comp": "",
        "units": [
          "da_alune19",
          "da_19_ahri",
          "da_garen19",
          "da_yone19",
          "da_leona19",
          "da_ksante19",
          "da_malzahar19",
          "da_viego19"
        ]
      },
      {
        "id": "TR1_1765978035",
        "time": "2026-12-14T03:41:16.698Z",
        "place": 1,
        "comp": "Vayne · 4 Xạ Thuật Sư Dũng Sĩ",
        "compId": "academy-vayne-juggernauts",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_zac19",
          "da_vayne19",
          "da_yorick19",
          "da_yorick19",
          "da_braum19",
          "da_draven19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "TR1_1765971282",
        "time": "2026-12-14T01:35:30.750Z",
        "place": 1,
        "comp": "",
        "units": [
          "da_vi19",
          "da_drmundo19",
          "da_leona19",
          "da_ksante19",
          "da_nasus19",
          "da_jax19",
          "da_seraphine19_indie",
          "da_kennen19",
          "da_lillia19"
        ]
      },
      {
        "id": "TR1_1765948880",
        "time": "2026-12-13T22:53:18.470Z",
        "place": 3,
        "comp": "",
        "units": [
          "da_rakan19",
          "da_pyke19",
          "da_twistedfate19",
          "da_zac19",
          "da_vayne19",
          "da_yorick19",
          "da_braum19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "TR1_1765770534",
        "time": "2026-12-13T13:09:42.376Z",
        "place": 6,
        "comp": "",
        "units": [
          "da_leona19",
          "da_19_ahri",
          "da_garen19",
          "da_yone19",
          "da_alune19",
          "da_malzahar19",
          "da_viego19",
          "da_ksante19"
        ]
      },
      {
        "id": "TR1_1765705992",
        "time": "2026-12-13T07:28:52.413Z",
        "place": 2,
        "comp": "Vayne · 4 Xạ Thuật Sư Dũng Sĩ",
        "compId": "academy-vayne-juggernauts",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_zac19",
          "da_yorick19",
          "da_vayne19",
          "da_draven19",
          "da_braum19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "TR1_1765694056",
        "time": "2026-12-13T01:49:17.903Z",
        "place": 3,
        "comp": "Vayne · 4 Xạ Thuật Sư Dũng Sĩ",
        "compId": "academy-vayne-juggernauts",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_yorick19",
          "da_vayne19",
          "da_zac19",
          "da_braum19",
          "da_draven19",
          "da_gnar19",
          "da_olaf19"
        ]
      },
      {
        "id": "TR1_1765665008",
        "time": "2026-12-12T23:13:42.542Z",
        "place": 3,
        "comp": "Vayne · 4 Xạ Thuật Sư Dũng Sĩ",
        "compId": "academy-vayne-juggernauts",
        "units": [
          "da_rakan19",
          "da_pyke19",
          "da_twistedfate19",
          "da_yorick19",
          "da_vayne19",
          "da_zac19",
          "da_braum19",
          "da_draven19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "TR1_1765632551",
        "time": "2026-12-12T21:45:04.749Z",
        "place": 5,
        "comp": "",
        "units": [
          "da_pyke19",
          "da_yorick19",
          "da_zac19",
          "da_vayne19",
          "da_braum19",
          "da_draven19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "TR1_1765613871",
        "time": "2026-12-12T21:01:02.588Z",
        "place": 1,
        "comp": "",
        "units": [
          "da_vi19",
          "da_leona19",
          "da_ksante19",
          "da_bard19",
          "da_jax19",
          "da_seraphine19_indie",
          "da_nasus19",
          "da_lillia19",
          "da_kennen19"
        ]
      },
      {
        "id": "TR1_1765406640",
        "time": "2026-12-12T02:49:38.544Z",
        "place": 3,
        "comp": "Vayne · 4 Xạ Thuật Sư Dũng Sĩ",
        "compId": "academy-vayne-juggernauts",
        "units": [
          "da_pyke19",
          "da_yorick19",
          "da_zac19",
          "da_vayne19",
          "da_braum19",
          "da_kaisa19",
          "da_draven19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "TR1_1765398867",
        "time": "2026-12-12T01:07:14.568Z",
        "place": 6,
        "comp": "Vayne · 4 Xạ Thuật Sư Dũng Sĩ",
        "compId": "academy-vayne-juggernauts",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_zac19",
          "da_yorick19",
          "da_vayne19",
          "da_yuumi19",
          "da_braum19",
          "da_draven19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "TR1_1765394820",
        "time": "2026-12-12T00:33:19.421Z",
        "place": 6,
        "comp": "",
        "units": [
          "da_pyke19",
          "da_alistar19",
          "da_aurora19",
          "da_locke19",
          "da_mel19",
          "da_swain19",
          "da_bard19",
          "da_galio19"
        ]
      },
      {
        "id": "TR1_1765339485",
        "time": "2026-12-11T21:05:26.734Z",
        "place": 1,
        "comp": "Vayne · 4 Xạ Thuật Sư Dũng Sĩ",
        "compId": "academy-vayne-juggernauts",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_yorick19",
          "da_zac19",
          "da_yuumi19",
          "da_braum19",
          "da_draven19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "TR1_1765157117",
        "time": "2026-12-11T04:43:41.204Z",
        "place": 3,
        "comp": "",
        "units": [
          "da_drmundo19",
          "da_19_ahri",
          "da_alune19",
          "da_yone19",
          "da_leona19",
          "da_garen19",
          "da_malzahar19",
          "da_viego19",
          "da_ksante19"
        ]
      },
      {
        "id": "TR1_1765147877",
        "time": "2026-12-11T02:03:02.483Z",
        "place": 1,
        "comp": "",
        "units": [
          "da_drmundo19",
          "da_alune19",
          "da_19_ahri",
          "da_leona19",
          "da_garen19",
          "da_yone19",
          "da_malzahar19",
          "da_ksante19",
          "da_viego19",
          "da_bard19"
        ]
      },
      {
        "id": "TR1_1765114689",
        "time": "2026-12-10T22:09:44.759Z",
        "place": 1,
        "comp": "Vayne · 4 Xạ Thuật Sư Dũng Sĩ",
        "compId": "academy-vayne-juggernauts",
        "units": [
          "da_pyke19",
          "da_twistedfate19",
          "da_vayne19",
          "da_zac19",
          "da_yorick19",
          "da_yuumi19",
          "da_draven19",
          "da_braum19",
          "da_olaf19",
          "da_gnar19"
        ]
      },
      {
        "id": "TR1_1764683411",
        "time": "2026-12-09T00:04:45.865Z",
        "place": 5,
        "comp": "",
        "units": [
          "da_pyke19",
          "da_akali_truedamage19",
          "da_aphelios19",
          "da_yasuo19",
          "da_yorick19",
          "da_yone19",
          "da_alune19",
          "da_ekko19",
          "da_qiyana19"
        ]
      }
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
      {
        "id": "TW2_472225256",
        "time": "2026-12-16T03:15:52.181Z",
        "place": 4,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_gnar19",
          "da_graves19",
          "da_olaf19",
          "da_pyke19",
          "da_rakan19",
          "da_taric19",
          "da_twistedfate19",
          "da_vayne19",
          "da_yorick19",
          "da_zac19"
        ]
      },
      {
        "id": "TW2_472212036",
        "time": "2026-12-16T01:57:15.507Z",
        "place": 4,
        "comp": "Draven · Kai’Sa Illbeats",
        "units": [
          "da_braum19",
          "da_draven19",
          "da_illaoi19",
          "da_kaisa19",
          "da_olaf19",
          "da_swain19",
          "da_twistedfate19",
          "da_vayne19"
        ]
      },
      {
        "id": "TW2_472209357",
        "time": "2026-12-16T01:16:30.217Z",
        "place": 2,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_gnar19",
          "da_graves19",
          "da_olaf19",
          "da_pyke19",
          "da_taric19",
          "da_twistedfate19",
          "da_vayne19",
          "da_yorick19",
          "da_zac19"
        ]
      }
    ]
  },
  {
    "patch": "Trước 19.2",
    "verifiedPatch": "19.1c",
    "region": "LAS",
    "player": "JustLuckyy#LUSHO",
    "source": "OP.GG",
    "url": "https://op.gg/tft/summoners/las/JustLuckyy-LUSHO",
    "matches": [
      {
        "id": "LA2_1644101368",
        "time": "2026-12-13T12:39:42.920Z",
        "place": 2,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_vladimir19",
          "da_lucian19",
          "da_galio19",
          "da_thresh19",
          "da_jhin19",
          "da_ksante19",
          "da_mel19",
          "da_smeech19"
        ]
      },
      {
        "id": "LA2_1644098817",
        "time": "2026-12-13T11:40:05.766Z",
        "place": 5,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_thresh19",
          "da_galio19",
          "da_mel19",
          "da_vladimir19",
          "da_jhin19",
          "da_ksante19",
          "da_lucian19"
        ]
      },
      {
        "id": "LA2_1644098530",
        "time": "2026-12-13T10:43:14.948Z",
        "place": 3,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_ksante19",
          "da_thresh19",
          "da_galio19",
          "da_lucian19",
          "da_missfortune19",
          "da_jhin19",
          "da_vladimir19",
          "da_mel19"
        ]
      },
      {
        "id": "LA2_1644096029",
        "time": "2026-12-13T08:47:40.571Z",
        "place": 1,
        "comp": "",
        "units": [
          "da_lillia19",
          "da_seraphine19_indie",
          "da_jax19",
          "da_ksante19",
          "da_nasus19",
          "da_leona19",
          "da_mel19",
          "da_leona19",
          "da_vi19",
          "da_zeri19"
        ]
      },
      {
        "id": "LA2_1644091446",
        "time": "2026-12-13T07:52:40.186Z",
        "place": 2,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_lucian19",
          "da_ksante19",
          "da_thresh19",
          "da_vladimir19",
          "da_galio19",
          "da_jhin19",
          "da_nasus19",
          "da_mel19",
          "da_smeech19"
        ]
      },
      {
        "id": "LA2_1644083060",
        "time": "2026-12-13T06:36:02.093Z",
        "place": 4,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_galio19",
          "da_nasus19",
          "da_lucian19",
          "da_ksante19",
          "da_thresh19",
          "da_jhin19",
          "da_mel19",
          "da_vladimir19"
        ]
      },
      {
        "id": "LA2_1644035362",
        "time": "2026-12-13T03:43:47.754Z",
        "place": 1,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_ksante19",
          "da_jhin19",
          "da_galio19",
          "da_vladimir19",
          "da_thresh19",
          "da_lucian19",
          "da_mel19",
          "da_smeech19"
        ]
      },
      {
        "id": "LA2_1644003860",
        "time": "2026-12-13T02:18:03.042Z",
        "place": 1,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_thresh19",
          "da_vladimir19",
          "da_ksante19",
          "da_galio19",
          "da_jhin19",
          "da_lucian19",
          "da_smeech19",
          "da_mel19"
        ]
      },
      {
        "id": "LA2_1643986019",
        "time": "2026-12-13T01:19:28.787Z",
        "place": 8,
        "comp": "",
        "units": [
          "da_sett19",
          "da_galio19",
          "da_rell19",
          "da_bard19",
          "da_leona19",
          "da_gragas19",
          "da_mel19",
          "da_drmundo19",
          "da_vladimir19"
        ]
      },
      {
        "id": "LA2_1643975196",
        "time": "2026-12-13T00:43:19.839Z",
        "place": 1,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_mel19",
          "da_thresh19",
          "da_lucian19",
          "da_galio19",
          "da_vladimir19",
          "da_jhin19",
          "da_ksante19"
        ]
      },
      {
        "id": "LA2_1643953070",
        "time": "2026-12-12T23:06:24.522Z",
        "place": 4,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_galio19",
          "da_thresh19",
          "da_ksante19",
          "da_lucian19",
          "da_vladimir19",
          "da_jhin19",
          "da_mel19",
          "da_yone19"
        ]
      },
      {
        "id": "LA2_1643937659",
        "time": "2026-12-12T22:12:20.586Z",
        "place": 2,
        "comp": "Kayle · Yorick Jazz",
        "units": [
          "da_olaf19",
          "da_bard19",
          "da_locke19",
          "da_yorick19",
          "da_kayle19",
          "da_swain19",
          "da_galio19",
          "da_mel19"
        ]
      },
      {
        "id": "LA2_1643924841",
        "time": "2026-12-12T21:26:42.906Z",
        "place": 2,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_thresh19",
          "da_nasus19",
          "da_galio19",
          "da_ksante19",
          "da_vladimir19",
          "da_jhin19",
          "da_lucian19",
          "da_mel19",
          "da_smeech19",
          "da_thresh19"
        ]
      },
      {
        "id": "LA2_1643915128",
        "time": "2026-12-12T20:43:33.749Z",
        "place": 7,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_ksante19",
          "da_lucian19",
          "da_jhin19",
          "da_thresh19",
          "da_vladimir19",
          "da_nasus19",
          "da_mel19",
          "da_galio19"
        ]
      },
      {
        "id": "LA2_1643901854",
        "time": "2026-12-12T19:55:09.991Z",
        "place": 5,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_olaf19",
          "da_graves19",
          "da_vayne19",
          "da_zac19",
          "da_pyke19",
          "da_taric19",
          "da_yorick19",
          "da_twistedfate19"
        ]
      },
      {
        "id": "LA2_1643821650",
        "time": "2026-12-12T07:04:19.469Z",
        "place": 1,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_ksante19",
          "da_galio19",
          "da_jhin19",
          "da_vladimir19",
          "da_thresh19",
          "da_lucian19",
          "da_smeech19",
          "da_sona19",
          "da_rell19"
        ]
      },
      {
        "id": "LA2_1643817428",
        "time": "2026-12-12T06:17:26.111Z",
        "place": 2,
        "comp": "Vayne · Graves Dũng Sĩ",
        "units": [
          "da_taric19",
          "da_gnar19",
          "da_graves19",
          "da_zac19",
          "da_olaf19",
          "da_vayne19",
          "da_pyke19",
          "da_yorick19",
          "da_twistedfate19"
        ]
      },
      {
        "id": "LA2_1643811250",
        "time": "2026-12-12T05:40:12.348Z",
        "place": 2,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_ksante19",
          "da_thresh19",
          "da_lucian19",
          "da_galio19",
          "da_jhin19",
          "da_vladimir19",
          "da_mel19",
          "da_smeech19"
        ]
      },
      {
        "id": "LA2_1643777885",
        "time": "2026-12-12T04:00:09.675Z",
        "place": 2,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_thresh19",
          "da_galio19",
          "da_vladimir19",
          "da_jhin19",
          "da_lucian19",
          "da_ksante19",
          "da_mel19",
          "da_smeech19"
        ]
      },
      {
        "id": "LA2_1643765536",
        "time": "2026-12-12T03:21:57.122Z",
        "place": 5,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_ksante19",
          "da_nasus19",
          "da_thresh19",
          "da_galio19",
          "da_vladimir19",
          "da_lucian19",
          "da_jhin19",
          "da_mel19",
          "da_xayah19"
        ]
      },
      {
        "id": "LA2_1643752436",
        "time": "2026-12-12T02:46:08.407Z",
        "place": 7,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_galio19",
          "da_nasus19",
          "da_thresh19",
          "da_lucian19",
          "da_vladimir19",
          "da_mel19",
          "da_jhin19",
          "da_rell19"
        ]
      },
      {
        "id": "LA2_1643733486",
        "time": "2026-12-12T01:55:28.508Z",
        "place": 1,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_ksante19",
          "da_lucian19",
          "da_thresh19",
          "da_nasus19",
          "da_vladimir19",
          "da_mel19",
          "da_jhin19",
          "da_galio19",
          "da_smeech19",
          "da_rell19"
        ]
      },
      {
        "id": "LA2_1643717723",
        "time": "2026-12-12T01:10:46.597Z",
        "place": 1,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_ksante19",
          "da_thresh19",
          "da_mel19",
          "da_vladimir19",
          "da_lucian19",
          "da_galio19",
          "da_jhin19",
          "da_smeech19",
          "da_renataglasc19"
        ]
      },
      {
        "id": "LA2_1643709485",
        "time": "2026-12-12T00:37:09.515Z",
        "place": 5,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_jhin19",
          "da_thresh19",
          "da_vladimir19",
          "da_lucian19",
          "da_mel19",
          "da_ksante19",
          "da_galio19",
          "da_missfortune19"
        ]
      },
      {
        "id": "LA2_1643696593",
        "time": "2026-12-11T23:41:04.517Z",
        "place": 5,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_galio19",
          "da_ksante19",
          "da_jhin19",
          "da_thresh19",
          "da_vladimir19",
          "da_lucian19",
          "da_mel19",
          "da_bard19"
        ]
      },
      {
        "id": "LA2_1643595036",
        "time": "2026-12-11T13:17:38.376Z",
        "place": 1,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_ksante19",
          "da_nasus19",
          "da_thresh19",
          "da_lucian19",
          "da_vladimir19",
          "da_jhin19",
          "da_galio19",
          "da_mel19",
          "da_renataglasc19",
          "da_garen19"
        ]
      },
      {
        "id": "LA2_1643590166",
        "time": "2026-12-11T12:29:02.007Z",
        "place": 5,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_galio19",
          "da_thresh19",
          "da_jhin19",
          "da_ksante19",
          "da_vladimir19",
          "da_lucian19",
          "da_smeech19",
          "da_mel19"
        ]
      },
      {
        "id": "LA2_1643589298",
        "time": "2026-12-11T11:34:57.461Z",
        "place": 3,
        "comp": "Qiyana · Evelynn Ngoại Đạo",
        "units": [
          "da_qiyana19",
          "da_evelynn19",
          "da_ekko19",
          "da_gragas19",
          "da_graves19",
          "da_aurora19",
          "da_ksante19",
          "da_akali_truedamage19"
        ]
      },
      {
        "id": "LA2_1643588324",
        "time": "2026-12-11T10:59:02.532Z",
        "place": 2,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_nasus19",
          "da_jhin19",
          "da_ksante19",
          "da_thresh19",
          "da_vladimir19",
          "da_lucian19",
          "da_galio19",
          "da_mel19",
          "da_smeech19",
          "da_sona19"
        ]
      },
      {
        "id": "LA2_1643584398",
        "time": "2026-12-11T10:04:12.703Z",
        "place": 3,
        "comp": "Jhin · Cổ Điển Jazz",
        "units": [
          "da_ksante19",
          "da_galio19",
          "da_nasus19",
          "da_lucian19",
          "da_thresh19",
          "da_vladimir19",
          "da_mel19",
          "da_jhin19",
          "da_smeech19"
        ]
      }
    ]
  }
];
