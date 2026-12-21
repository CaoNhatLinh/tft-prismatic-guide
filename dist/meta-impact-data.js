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
  {id:"edm-jax",direction:"nerf",reason:"Jax 3★ đã giảm sát thương tia EDM ở 19.2, rồi mất thêm sát thương đòn cường hóa từ 480% xuống 450% SMPT ở 19.2b. Vào bài khi có nhiều bản Jax và Nasus giữ được hàng trước.",changes:["da_jax19","da_seraphine19_indie"]},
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
  {id:"academy-ashe-lulu",direction:"mixed",reason:"Lulu áp dụng hiệu ứng riêng ở mức 45% mỗi mũi Ashe sau khi sửa lỗi. Sang 19.2b, lá chắn Annie 3★ giảm từ 525% xuống 475% SMPT, nên cần nâng hàng trước sớm hơn để Ashe có thời gian bắn.",changes:["da_annie19","da_ashe19","da_lulu19","da_ziggs19"]},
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
    "verifiedPatch": "19.2",
    "region": "BR",
    "player": "Feliz#TFT",
    "url": "https://op.gg/tft/summoners/br/Feliz-TFT",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"III","points":9,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:09.791Z"},
    "matches": [
      {"id":"BR1_3314993753","place":5,"time":"2026-12-16T14:26:50.250Z","patch":"19.2","comp":"","units":["da_yunara19","da_elise19","da_xayah19","da_lux19","da_jinx19","da_wukong19","da_janna19","da_shyvana19","da_leesin19","da_sona19"]},
      {"id":"BR1_3314989575","place":6,"time":"2026-12-16T13:53:45.315Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_yuumi19","da_leona19","da_illaoi19","da_garen19","da_ksante19","da_galio19","da_19_ahri","da_lucian19"]},
      {"id":"BR1_3314980881","place":2,"time":"2026-12-16T13:16:00.055Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_gnar19","da_illaoi19","da_draven19","da_kaisa19","da_vayne19","da_swain19","da_braum19","da_olaf19"]},
      {"id":"BR1_3314805163","place":3,"time":"2026-12-15T23:08:31.877Z","patch":"19.2","comp":"","units":["da_olaf19","da_karthus19","da_annie19","da_taric19","da_ekko19","da_zac19","da_yorick19","da_alistar19"]},
      {"id":"BR1_3314771197","place":3,"time":"2026-12-15T21:49:29.307Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_tristana19","da_lulu19","da_swain19","da_missfortune19","da_teemo19"]},
      {"id":"BR1_3314756186","place":3,"time":"2026-12-15T21:05:25.149Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_kennen19","da_amumu19","da_ekko19","da_xayah19","da_yasuo19","da_akali_truedamage19","da_kayn19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "BR",
    "player": "FORA Latinha#br1",
    "url": "https://op.gg/tft/summoners/br/FORA%20Latinha-br1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"III","points":1,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:06.953Z"},
    "matches": [
      {"id":"BR1_3315203929","place":2,"time":"2026-12-17T01:15:38.920Z","patch":"19.2","comp":"","units":["da_taric19","da_braum19","da_zac19","da_yuumi19","da_missfortune19","da_taliyah19","da_xayah19","da_wukong19","da_vi19"]},
      {"id":"BR1_3315153195","place":7,"time":"2026-12-16T23:23:09.473Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_thresh19","da_lucian19","da_nasus19","da_ksante19","da_galio19","da_vladimir19","da_jhin19","da_mel19"]},
      {"id":"BR1_3314897647","place":3,"time":"2026-12-16T02:14:15.809Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_malzahar19","da_19_ahri","da_alune19","da_leona19","da_nidalee19","da_garen19","da_yone19","da_drmundo19"]},
      {"id":"BR1_3314878757","place":7,"time":"2026-12-16T01:40:36.927Z","patch":"19.2","comp":"","units":["da_braum19","da_shyvana19","da_zac19","da_19_ahri","da_ksante19","da_yuumi19","da_leona19","da_garen19"]},
      {"id":"BR1_3314808432","place":1,"time":"2026-12-15T23:16:43.903Z","patch":"19.2","comp":"Pyke · Rock","units":["da_varus19","da_olaf19","da_camille19","da_swain19","da_vayne19","da_pyke19","da_nunu19","da_locke19","da_sona19","da_yorick19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "BR",
    "player": "Plasma#049",
    "url": "https://op.gg/tft/summoners/br/Plasma-049",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":73,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:03.787Z"},
    "matches": [
      {"id":"BR1_3314876738","place":2,"time":"2026-12-16T01:35:54.939Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_kayle19","da_bard19","da_swain19","da_mel19","da_locke19","da_olaf19","da_galio19","da_yorick19","da_smeech19"]},
      {"id":"BR1_3314866489","place":8,"time":"2026-12-16T01:08:47.477Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_locke19","da_pyke19","da_swain19","da_alistar19","da_galio19","da_mel19","da_bard19","da_aurora19"]},
      {"id":"BR1_3314850172","place":4,"time":"2026-12-16T00:33:16.630Z","patch":"19.2","comp":"Malzahar · Amumu Phi Thường","compId":"malzahar-reroll-3","units":["da_malzahar19","da_ekko19","da_braum19","da_alune19","da_amumu19","da_leona19","da_neeko19"]},
      {"id":"BR1_3314829258","place":7,"time":"2026-12-15T23:59:35.632Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_galio19","da_lucian19","da_jinx19","da_yuumi19","da_shyvana19","da_braum19","da_annie19","da_mel19","da_smeech19","da_sona19"]}
    ]
  },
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
    "verifiedPatch": "19.2",
    "region": "EUNE",
    "player": "Mordekaiser#TFT",
    "url": "https://op.gg/tft/summoners/eune/Mordekaiser-TFT",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":35,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"EUN1_4041303947","place":6,"time":"2026-12-17T02:22:56.821Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_viego19","da_olaf19","da_kayle19","da_swain19","da_karthus19","da_locke19","da_mordekaiser19","da_yorick19"]},
      {"id":"EUN1_4040940868","place":4,"time":"2026-12-16T04:52:42.415Z","patch":"19.2","comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_draven19","da_gnar19","da_olaf19","da_braum19","da_kaisa19","da_yorick19","da_gragas19","da_vayne19","da_swain19"]},
      {"id":"EUN1_4040942396","place":1,"time":"2026-12-16T04:06:26.322Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_mel19","da_kayle19","da_bard19","da_yorick19","da_galio19","da_locke19","da_swain19","da_zeri19"]},
      {"id":"EUN1_4040930957","place":4,"time":"2026-12-16T03:30:48.928Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_swain19","da_galio19","da_kayle19","da_bard19","da_locke19","da_yorick19","da_mel19","da_zeri19"]},
      {"id":"EUN1_4040930709","place":1,"time":"2026-12-16T02:45:39.608Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_swain19","da_locke19","da_kayle19","da_mel19","da_bard19","da_galio19","da_yorick19","da_drmundo19","da_smeech19"]},
      {"id":"EUN1_4040897032","place":1,"time":"2026-12-15T23:36:21.578Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_swain19","da_yorick19","da_kayle19","da_galio19","da_olaf19","da_rell19","da_locke19","da_smeech19","da_zeri19","da_mel19"]},
      {"id":"EUN1_4040883013","place":1,"time":"2026-12-15T22:55:46.725Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_gnar19","da_yorick19","da_vayne19","da_pyke19","da_zac19","da_graves19","da_twistedfate19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "EUNE",
    "player": "TTV fiskskagg#EUNE",
    "url": "https://op.gg/tft/summoners/eune/TTV%20fiskskagg-EUNE",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"III","points":57,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"EUN1_4041287833","place":5,"time":"2026-12-17T00:20:54.067Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_evelynn19","da_kennen19","da_gragas19","da_ksante19","da_ekko19","da_graves19"]},
      {"id":"EUN1_4041285244","place":4,"time":"2026-12-16T23:48:08.578Z","patch":"19.2","comp":"","units":["da_kennen19","da_ksante19","da_ekko19","da_gragas19","da_evelynn19","da_qiyana19","da_graves19","da_pyke19","da_yorick19"]},
      {"id":"EUN1_4041268568","place":3,"time":"2026-12-16T23:05:42.745Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_illaoi19","da_braum19","da_olaf19","da_kaisa19","da_vayne19","da_swain19","da_samira19"]},
      {"id":"EUN1_4041249819","place":2,"time":"2026-12-16T22:24:56.953Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_gragas19","da_evelynn19","da_ekko19","da_qiyana19","da_ksante19","da_kennen19","da_graves19","da_pyke19","da_aurora19"]},
      {"id":"EUN1_4040945700","place":7,"time":"2026-12-16T06:42:51.509Z","patch":"19.2","comp":"","units":["da_ksante19","da_alune19","da_malzahar19","da_leona19","da_nidalee19","da_garen19","da_19_ahri","da_yone19"]},
      {"id":"EUN1_4040942878","place":1,"time":"2026-12-16T06:06:00.551Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_garen19","da_teemo19","da_nidalee19"]},
      {"id":"EUN1_4040942010","place":7,"time":"2026-12-16T05:29:56.723Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_viego19","da_yone19","da_malzahar19","da_alune19","da_ksante19","da_19_ahri","da_garen19","da_leona19"]},
      {"id":"EUN1_4040937980","place":6,"time":"2026-12-16T04:58:50.525Z","patch":"19.2","comp":"","units":["da_bard19","da_swain19","da_olaf19","da_kayle19","da_galio19","da_twistedfate19","da_locke19","da_mel19"]},
      {"id":"EUN1_4040944138","place":2,"time":"2026-12-16T04:20:02.494Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_ksante19","da_leona19","da_alune19","da_garen19","da_19_ahri","da_nidalee19","da_yone19","da_viego19"]},
      {"id":"EUN1_4040938630","place":2,"time":"2026-12-16T03:36:55.759Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_viego19","da_ksante19","da_garen19","da_malzahar19","da_alune19","da_yone19","da_leona19","da_19_ahri","da_nidalee19","da_drmundo19"]},
      {"id":"EUN1_4040909467","place":3,"time":"2026-12-16T00:04:03.469Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_swain19","da_kayle19","da_galio19","da_locke19","da_yorick19","da_bard19","da_smeech19","da_twistedfate19"]},
      {"id":"EUN1_4040895751","place":3,"time":"2026-12-15T23:24:25.782Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_galio19","da_kayle19","da_swain19","da_yorick19","da_locke19","da_olaf19","da_twistedfate19","da_smeech19"]},
      {"id":"EUN1_4040878645","place":4,"time":"2026-12-15T22:39:00.685Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_ksante19","da_lucian19","da_galio19","da_vladimir19","da_mel19","da_jhin19"]},
      {"id":"EUN1_4040870078","place":7,"time":"2026-12-15T22:06:37.536Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_galio19","da_pyke19","da_aurora19","da_mel19","da_swain19","da_locke19","da_bard19"]},
      {"id":"EUN1_4040845401","place":7,"time":"2026-12-15T21:29:41.630Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_kayle19","da_olaf19","da_bard19","da_yorick19","da_locke19","da_swain19","da_mel19"]}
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
    "verifiedPatch": "19.2",
    "region": "EUW",
    "player": "RC Soz#EUW",
    "url": "https://op.gg/tft/summoners/euw/RC%20Soz-EUW",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":521,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"EUW1_8078361043","place":2,"time":"2026-12-16T15:12:02.292Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_jinx19","da_galio19","da_mel19","da_yuumi19","da_lucian19","da_shyvana19","da_rakan19"]},
      {"id":"EUW1_8078339929","place":5,"time":"2026-12-16T14:41:07.892Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_malzahar19","da_alune19","da_yone19","da_viego19","da_garen19","da_leona19","da_19_ahri"]},
      {"id":"EUW1_8078313752","place":3,"time":"2026-12-16T13:59:24.360Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_shyvana19","da_jinx19","da_lucian19","da_yuumi19","da_galio19","da_braum19","da_mel19","da_smeech19"]},
      {"id":"EUW1_8078284730","place":4,"time":"2026-12-16T13:18:39.947Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_kayle19","da_galio19","da_mel19","da_swain19","da_yorick19","da_bard19","da_locke19","da_rell19"]},
      {"id":"EUW1_8078226511","place":1,"time":"2026-12-16T11:28:16.415Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_kennen19","da_ekko19","da_yasuo19","da_amumu19","da_akali_truedamage19","da_vi19","da_xayah19"]},
      {"id":"EUW1_8078206745","place":6,"time":"2026-12-16T10:55:39.484Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_garen19","da_leona19","da_ksante19","da_viego19","da_yone19","da_19_ahri","da_malzahar19","da_alune19","da_rell19","da_aphelios19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "EUW",
    "player": "Sologesang#EUW",
    "url": "https://op.gg/tft/summoners/euw/Sologesang-EUW",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"MASTER","division":"I","points":141,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"EUW1_8078415324","place":7,"time":"2026-12-16T16:18:33.048Z","patch":"19.2","comp":"","units":["da_olaf19","da_kayle19","da_bard19","da_swain19","da_galio19","da_mel19","da_locke19","da_yorick19"]},
      {"id":"EUW1_8078385065","place":1,"time":"2026-12-16T15:36:50.046Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_zac19","da_graves19","da_pyke19","da_vayne19","da_yorick19","da_twistedfate19","da_rell19","da_olaf19","da_vi19"]},
      {"id":"EUW1_8078361691","place":7,"time":"2026-12-16T15:05:13.151Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_karthus19","da_annie19","da_olaf19","da_seraphine19_indie","da_yorick19","da_yorick19","da_zac19"]},
      {"id":"EUW1_8078331369","place":8,"time":"2026-12-16T14:38:28.727Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_seraphine19_indie","da_lillia19","da_nasus19","da_ksante19","da_leona19","da_kennen19"]},
      {"id":"EUW1_8078311466","place":1,"time":"2026-12-16T13:51:24.131Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_aurora19","da_gragas19","da_ekko19","da_ksante19","da_graves19"]},
      {"id":"EUW1_8078277242","place":5,"time":"2026-12-16T13:19:12.742Z","patch":"19.2","comp":"Graves · Zac","units":["da_taric19","da_olaf19","da_kayle19","da_pyke19","da_zac19","da_locke19","da_yorick19","da_graves19"]},
      {"id":"EUW1_8078263083","place":8,"time":"2026-12-16T12:49:26.902Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_swain19","da_olaf19","da_galio19","da_kayle19","da_bard19","da_mel19","da_zeri19","da_yorick19"]},
      {"id":"EUW1_8078238245","place":7,"time":"2026-12-16T12:18:27.021Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gragas19","da_taric19","da_vayne19","da_zac19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"EUW1_8078229469","place":3,"time":"2026-12-16T11:36:41.534Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_gnar19","da_olaf19","da_braum19","da_vayne19","da_yorick19","da_zac19","da_draven19","da_twistedfate19","da_swain19","da_nunu19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "EUW",
    "player": "XAN Luciole#1929",
    "url": "https://op.gg/tft/summoners/euw/XAN%20Luciole-1929",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":420,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"EUW1_8079035967","place":4,"time":"2026-12-17T02:13:25.690Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_lucian19","da_galio19","da_thresh19","da_vladimir19","da_ksante19","da_jhin19","da_rakan19","da_renataglasc19"]},
      {"id":"EUW1_8079022864","place":2,"time":"2026-12-17T01:31:10.932Z","patch":"19.2","comp":"","units":["da_varus19","da_lucian19","da_olaf19","da_swain19","da_braum19","da_galio19","da_ezreal19","da_yuumi19","da_smeech19"]},
      {"id":"EUW1_8079006983","place":8,"time":"2026-12-17T01:02:53.585Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_annie19","da_ashe19","da_lulu19","da_taric19","da_syndra19"]},
      {"id":"EUW1_8078988050","place":6,"time":"2026-12-17T00:25:05.491Z","patch":"19.2","comp":"","units":["da_annie19","da_tibbers19","da_ksante19","da_shyvana19","da_swain19","da_aurora19","da_gwen19"]},
      {"id":"EUW1_8078375408","place":4,"time":"2026-12-16T15:32:49.515Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_graves19","da_taric19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_twistedfate19"]},
      {"id":"EUW1_8078349253","place":5,"time":"2026-12-16T14:58:10.926Z","patch":"19.2","comp":"","units":["da_renekton19","da_zoe19","da_karthus19","da_swain19","da_annie19","da_zac19","da_vladimir19","da_mel19"]},
      {"id":"EUW1_8078324047","place":6,"time":"2026-12-16T14:25:33.160Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_galio19","da_jinx19","da_braum19","da_yone19","da_aphelios19","da_shyvana19","da_mel19"]},
      {"id":"EUW1_8078290297","place":2,"time":"2026-12-16T13:43:02.385Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_mel19","da_jinx19","da_lucian19","da_shyvana19","da_braum19","da_yuumi19","da_galio19","da_bard19"]},
      {"id":"EUW1_8078277972","place":7,"time":"2026-12-16T13:12:00.773Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_alune19","da_leona19","da_garen19","da_yone19","da_drmundo19","da_19_ahri","da_ksante19"]},
      {"id":"EUW1_8078246267","place":2,"time":"2026-12-16T12:26:58.934Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_tristana19","da_lulu19","da_seraphine19_indie","da_swain19","da_teemo19","da_garen19"]},
      {"id":"EUW1_8078222325","place":5,"time":"2026-12-16T11:48:53.860Z","patch":"19.2","comp":"","units":["da_zoe19","da_swain19","da_renekton19","da_annie19","da_zac19","da_karthus19","da_vladimir19","da_mel19"]},
      {"id":"EUW1_8078220488","place":7,"time":"2026-12-16T11:19:31.026Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_lucian19","da_mel19","da_galio19","da_braum19","da_jinx19","da_yuumi19","da_shyvana19"]},
      {"id":"EUW1_8078202478","place":5,"time":"2026-12-16T10:42:40.519Z","patch":"19.2","comp":"","units":["da_mel19","da_galio19","da_ksante19","da_leona19","da_19_ahri","da_swain19","da_garen19","da_drmundo19","da_nidalee19"]},
      {"id":"EUW1_8078171170","place":3,"time":"2026-12-16T09:53:42.270Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_teemo19","da_garen19"]},
      {"id":"EUW1_8078098705","place":1,"time":"2026-12-16T03:20:38.696Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_gnar19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_rakan19"]},
      {"id":"EUW1_8078089837","place":5,"time":"2026-12-16T02:48:08.908Z","patch":"19.2","comp":"","units":["da_nasus19","da_ksante19","da_bard19","da_swain19","da_galio19","da_vladimir19","da_smeech19","da_drmundo19","da_zeri19"]},
      {"id":"EUW1_8078067697","place":3,"time":"2026-12-16T01:42:42.029Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_lucian19","da_jinx19","da_yuumi19","da_galio19","da_shyvana19","da_mel19","da_smeech19"]},
      {"id":"EUW1_8078044261","place":3,"time":"2026-12-16T01:05:53.018Z","patch":"19.2","comp":"","units":["da_olaf19","da_annie19","da_kayle19","da_zac19","da_yorick19","da_vi19","da_karthus19","da_mordekaiser19","da_jax19"]},
      {"id":"EUW1_8078030670","place":2,"time":"2026-12-16T00:22:44.927Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_alune19","da_ksante19","da_nidalee19","da_garen19","da_19_ahri","da_yone19","da_leona19","da_malzahar19","da_camille19"]},
      {"id":"EUW1_8077999527","place":1,"time":"2026-12-15T23:37:28.667Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_seraphine19_indie","da_nasus19","da_leona19","da_ksante19","da_lillia19","da_vi19","da_mel19"]},
      {"id":"EUW1_8077960049","place":4,"time":"2026-12-15T23:04:28.938Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_galio19","da_bard19","da_kayle19","da_swain19","da_yorick19","da_locke19","da_mel19"]},
      {"id":"EUW1_8077928571","place":6,"time":"2026-12-15T22:28:10.233Z","patch":"19.2","comp":"","units":["da_draven19","da_illaoi19","da_braum19","da_gnar19","da_kaisa19","da_vayne19","da_swain19","da_olaf19"]},
      {"id":"EUW1_8077873348","place":7,"time":"2026-12-15T21:55:33.683Z","patch":"19.2","comp":"","units":["da_illaoi19","da_ksante19","da_lucian19","da_alune19","da_galio19","da_yuumi19","da_yone19","da_leona19","da_rell19"]},
      {"id":"EUW1_8077823963","place":1,"time":"2026-12-15T21:15:15.314Z","patch":"19.2","comp":"","units":["da_lillia19","da_neeko19","da_seraphine19_indie","da_gragas19","da_evelynn19","da_ekko19","da_leona19","da_akalikda19"]}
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
    "rank": {"tier":"GRANDMASTER","points":618,"observed":null,"source":"lols.gg","url":"https://lols.gg/ja/tft/leaderboards/jp/"},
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
    "rank": {"tier":"GRANDMASTER","division":"I","points":101,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:24:46.394Z"},
    "matches": [
      {"id":"JP1_618831693","place":4,"time":"2026-12-17T02:30:49.496Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_ziggs19","da_galio19","da_swain19","da_locke19","da_bard19","da_kayle19","da_olaf19","da_yorick19","da_sona19","da_smeech19"]},
      {"id":"JP1_618830350","place":1,"time":"2026-12-17T01:47:33.955Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_olaf19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_twistedfate19","da_kaisa19"]},
      {"id":"JP1_618829237","place":8,"time":"2026-12-17T01:19:09.774Z","patch":"19.2","comp":"","units":["da_taric19","da_braum19","da_draven19","da_illaoi19","da_kaisa19","da_draven19","da_taric19"]},
      {"id":"JP1_618827293","place":7,"time":"2026-12-17T00:43:09.478Z","patch":"19.2","comp":"","units":["da_karthus19","da_olaf19","da_viego19","da_kayle19","da_mordekaiser19","da_garen19","da_yorick19","da_yorick19","da_mel19"]},
      {"id":"JP1_618826191","place":8,"time":"2026-12-17T00:08:39.555Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_vayne19","da_olaf19","da_zac19","da_pyke19","da_graves19","da_taric19","da_yorick19","da_twistedfate19"]},
      {"id":"JP1_618792048","place":2,"time":"2026-12-16T15:41:34.168Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_kayn19","da_viego19","da_amumu19","da_briar19","da_yasuo19","da_yone19","da_garen19","da_syndra19","da_renataglasc19"]},
      {"id":"JP1_618784243","place":7,"time":"2026-12-16T15:05:32.517Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_kaisa19","da_zac19","da_vayne19","da_gragas19","da_braum19","da_draven19","da_twistedfate19","da_yorick19"]},
      {"id":"JP1_618772081","place":4,"time":"2026-12-16T14:15:22.790Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_lucian19","da_jinx19","da_shyvana19","da_braum19","da_galio19","da_yuumi19","da_mel19","da_smeech19"]},
      {"id":"JP1_618759229","place":2,"time":"2026-12-16T13:29:04.027Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_lillia19","da_nasus19","da_seraphine19_indie","da_tibbers19","da_leona19","da_vi19","da_ksante19","da_rell19"]},
      {"id":"JP1_618749370","place":7,"time":"2026-12-16T12:54:30.551Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_graves19","da_olaf19","da_vayne19","da_zac19","da_pyke19","da_taric19","da_yorick19","da_samira19"]},
      {"id":"JP1_618739609","place":5,"time":"2026-12-16T12:15:44.280Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_jhin19","da_mel19","da_missfortune19","da_samira19","da_lucian19","da_thresh19","da_vladimir19","da_galio19","da_twistedfate19"]},
      {"id":"JP1_618711404","place":2,"time":"2026-12-16T09:19:41.809Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_ksante19","da_xayah19","da_wukong19","da_drmundo19","da_leona19","da_janna19","da_missfortune19","da_leesin19","da_alune19","da_rell19"]},
      {"id":"JP1_618705823","place":1,"time":"2026-12-16T08:39:09.292Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_braum19","da_draven19","da_olaf19","da_kaisa19","da_gragas19","da_vayne19","da_zac19","da_pyke19","da_twistedfate19"]},
      {"id":"JP1_618703066","place":2,"time":"2026-12-16T07:59:27.191Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_gnar19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"JP1_618696962","place":4,"time":"2026-12-16T07:23:08.495Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_galio19","da_lucian19","da_mel19","da_jinx19","da_braum19","da_yuumi19","da_shyvana19"]},
      {"id":"JP1_618680898","time":"2026-12-16T04:24:09.032Z","place":2,"comp":"Evelynn · Akali K/DA","units":["da_neeko19","da_gragas19","da_evelynn19","da_lillia19","da_ekko19","da_leona19","da_akalikda19","da_aurora19","da_qiyana19"]},
      {"id":"JP1_618678695","place":6,"time":"2026-12-16T03:49:59.741Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_braum19","da_vayne19","da_pyke19","da_samira19","da_zac19","da_graves19"]},
      {"id":"JP1_618676310","place":1,"time":"2026-12-16T02:55:04.296Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_braum19","da_draven19","da_vayne19","da_graves19","da_samira19","da_zac19","da_pyke19","da_twistedfate19"]},
      {"id":"JP1_618670885","place":1,"time":"2026-12-16T02:09:33.510Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_graves19","da_vayne19","da_zac19","da_pyke19","da_samira19","da_twistedfate19","da_gnar19","da_yorick19"]},
      {"id":"JP1_618670224","place":6,"time":"2026-12-16T01:34:25.576Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_pyke19","da_samira19","da_zac19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"JP1_618667357","place":4,"time":"2026-12-16T00:56:26.024Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_zac19","da_braum19","da_vayne19","da_pyke19","da_samira19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"JP1_618664935","place":8,"time":"2026-12-16T00:25:12.831Z","patch":"19.2","comp":"Graves · Zac","units":["da_taric19","da_braum19","da_graves19","da_olaf19","da_zac19","da_qiyana19","da_pyke19","da_aurora19"]}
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
    "rank": {"tier":"CHALLENGER","points":605,"observed":null,"source":"lols.gg","url":"https://lols.gg/ja/tft/leaderboards/jp/"},
    "matches": [
      {"id":"JP1_618683942","time":"2026-12-16T05:03:28.153Z","place":6,"comp":"Vladimir · Cổ Điển Jazz","units":["da_nasus19","da_thresh19","da_mel19","da_ksante19","da_lucian19","da_galio19","da_vladimir19","da_jhin19","da_bard19"]},
      {"id":"JP1_618680898","time":"2026-12-16T04:24:09.032Z","place":4,"comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_yone19","da_ksante19","da_kayn19","da_alune19","da_leona19","da_ezreal19","da_aphelios19","da_drmundo19"]},
      {"id":"JP1_618678533","time":"2026-12-16T03:42:35.513Z","place":4,"comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_galio19","da_xayah19","da_jinx19","da_wukong19","da_lucian19","da_nunu19","da_janna19","da_leesin19","da_missfortune19"]},
      {"id":"JP1_618677016","time":"2026-12-16T03:05:23.107Z","place":7,"comp":"","units":["da_galio19","da_illaoi19","da_leona19","da_lucian19","da_yuumi19","da_nidalee19","da_garen19","da_ksante19"]},
      {"id":"JP1_618672804","time":"2026-12-16T02:22:32.801Z","place":1,"comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_lucian19","da_xayah19","da_wukong19","da_jinx19","da_leesin19","da_janna19","da_rell19","da_missfortune19","da_rakan19"]},
      {"id":"JP1_618671241","time":"2026-12-16T01:46:42.444Z","place":5,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_jinx19","da_braum19","da_annie19","da_yuumi19","da_lucian19","da_mel19","da_galio19","da_shyvana19"]},
      {"id":"JP1_618665846","time":"2026-12-16T00:53:19.835Z","place":6,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_ziggs19","da_kayle19","da_bard19","da_galio19","da_swain19","da_olaf19","da_yorick19","da_locke19"]},
      {"id":"JP1_618666245","time":"2026-12-16T00:17:43.579Z","place":4,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_shyvana19","da_jinx19","da_lucian19","da_galio19","da_yuumi19","da_braum19","da_annie19","da_smeech19","da_twistedfate19"]},
      {"id":"JP1_618662817","time":"2026-12-15T23:41:03.577Z","place":7,"comp":"Ahri · Mel Jazz","compId":"kda-flex-duo","units":["da_mel19","da_ahri19","da_swain19","da_garen19","da_drmundo19","da_leona19","da_lillia19","da_nunu19"]},
      {"id":"JP1_618662343","time":"2026-12-15T22:59:48.660Z","place":2,"comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_braum19","da_galio19","da_jinx19","da_yuumi19","da_mel19","da_shyvana19","da_annie19","da_smeech19"]}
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
    "rank": {"tier":"MASTER","points":274,"observed":null,"source":"lols.gg","url":"https://lols.gg/ja/tft/leaderboards/jp/"},
    "matches": [
      {"id":"JP1_618684276","time":"2026-12-16T04:54:04.969Z","place":6,"comp":"Ahri · Mel Jazz","compId":"kda-flex-duo","units":["da_leona19","da_swain19","da_ksante19","da_bard19","da_ahri19","da_galio19","da_mel19","da_nidalee19"]},
      {"id":"JP1_618680898","time":"2026-12-16T04:24:09.032Z","place":7,"comp":"Jinx · Shyvana","units":["da_elise19","da_lucian19","da_braum19","da_jinx19","da_galio19","da_yuumi19","da_nunu19","da_shyvana19"]},
      {"id":"JP1_618678533","time":"2026-12-16T03:42:35.513Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_vayne19","da_zac19","da_pyke19","da_taric19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"JP1_618677016","time":"2026-12-16T03:05:23.107Z","place":6,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_taric19","da_vayne19","da_zac19","da_yorick19","da_pyke19","da_graves19","da_twistedfate19"]},
      {"id":"JP1_618672804","time":"2026-12-16T02:22:32.801Z","place":2,"comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_graves19","da_yorick19","da_zac19","da_pyke19","da_twistedfate19","da_yone19"]},
      {"id":"JP1_618671241","time":"2026-12-16T01:46:42.444Z","place":3,"comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_galio19","da_pyke19","da_alistar19","da_bard19","da_leona19","da_zeri19","da_rell19","da_nunu19","da_ksante19","da_nunu19"]},
      {"id":"JP1_618667488","time":"2026-12-16T01:04:18.718Z","place":4,"comp":"Ahri · Mel Jazz","compId":"kda-flex-duo","units":["da_ksante19","da_bard19","da_galio19","da_mel19","da_swain19","da_locke19","da_leona19","da_ahri19","da_garen19","da_smeech19"]},
      {"id":"JP1_618666442","time":"2026-12-16T00:31:55.061Z","place":5,"comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_gnar19","da_olaf19","da_qiyana19","da_gragas19","da_samira19","da_evelynn19","da_vayne19","da_yorick19"]},
      {"id":"JP1_618663947","time":"2026-12-15T23:55:09.829Z","place":6,"comp":"","units":["da_olaf19","da_annie19","da_lucian19","da_vayne19","da_xayah19","da_galio19","da_swain19","da_wukong19","da_locke19","da_twistedfate19"]},
      {"id":"JP1_618664054","time":"2026-12-15T23:16:35.150Z","place":5,"comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_illaoi19","da_draven19","da_kaisa19","da_galio19","da_nunu19","da_swain19","da_vayne19","da_twistedfate19"]},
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
    "rank": {"tier":"CHALLENGER","division":"I","points":730,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:24:59.239Z"},
    "matches": [
      {"id":"KR_8507678918","place":6,"time":"2026-12-17T02:31:11.614Z","patch":"19.2","comp":"","units":["da_olaf19","da_braum19","da_draven19","da_vayne19","da_zac19","da_yorick19","da_gnar19","da_kaisa19"]},
      {"id":"KR_8507664905","place":5,"time":"2026-12-17T01:57:03.718Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_lillia19","da_kennen19","da_seraphine19_indie","da_nasus19","da_leona19","da_ksante19","da_vi19","da_zeri19"]},
      {"id":"KR_8507654484","place":3,"time":"2026-12-17T01:20:39.785Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_gnar19","da_olaf19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"KR_8507640614","place":5,"time":"2026-12-17T00:48:40.784Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_gragas19","da_evelynn19","da_ekko19","da_kennen19","da_ksante19","da_graves19","da_aurora19"]},
      {"id":"KR_8507629365","place":4,"time":"2026-12-17T00:11:28.069Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_kayle19","da_swain19","da_mel19","da_bard19","da_galio19","da_olaf19","da_yorick19","da_locke19","da_smeech19"]},
      {"id":"KR_8507627047","place":3,"time":"2026-12-16T23:33:40.474Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_bard19","da_locke19","da_alistar19","da_pyke19","da_galio19","da_aurora19","da_mel19","da_garen19"]},
      {"id":"KR_8506831105","place":4,"time":"2026-12-16T11:40:52.857Z","patch":"19.2","comp":"","units":["da_draven19","da_kaisa19","da_illaoi19","da_braum19","da_olaf19","da_vayne19","da_twistedfate19"]},
      {"id":"KR_8506695301","place":3,"time":"2026-12-16T10:28:15.826Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_gragas19","da_ekko19","da_aurora19","da_ksante19","da_graves19"]},
      {"id":"KR_8506637506","place":4,"time":"2026-12-16T09:52:56.984Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_jax19","da_nasus19","da_seraphine19_indie","da_kennen19","da_leona19","da_ksante19","da_vi19","da_zeri19"]},
      {"id":"KR_8506580660","place":3,"time":"2026-12-16T09:13:54.819Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_kennen19","da_qiyana19","da_evelynn19","da_gragas19","da_ekko19","da_ksante19","da_graves19","da_aurora19"]},
      {"id":"KR_8506379340","place":2,"time":"2026-12-16T06:34:46.227Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_swain19","da_yorick19","da_kayle19","da_mel19","da_locke19","da_bard19","da_olaf19","da_rakan19"]},
      {"id":"KR_8506333852","place":7,"time":"2026-12-16T06:04:27.193Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_illaoi19","da_swain19","da_olaf19","da_kaisa19","da_braum19","da_twistedfate19"]},
      {"id":"KR_8506297921","place":7,"time":"2026-12-16T05:33:16.398Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_gragas19","da_qiyana19","da_evelynn19","da_kennen19","da_ekko19","da_ksante19","da_aurora19"]},
      {"id":"KR_8506272280","place":2,"time":"2026-12-16T04:51:28.643Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_nasus19","da_ksante19","da_seraphine19_indie","da_lillia19","da_leona19","da_kennen19","da_vi19","da_zeri19"]},
      {"id":"KR_8506228502","place":3,"time":"2026-12-16T04:12:27.025Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_swain19","da_alistar19","da_galio19","da_pyke19","da_locke19","da_aurora19","da_mel19"]},
      {"id":"KR_8506208479","place":8,"time":"2026-12-16T03:42:13.947Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_jinx19","da_galio19","da_shyvana19","da_yuumi19","da_braum19","da_annie19","da_mel19"]},
      {"id":"KR_8506184241","place":1,"time":"2026-12-16T03:01:15.030Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_ksante19","da_alune19","da_viego19","da_leona19","da_19_ahri","da_garen19","da_rakan19","da_nidalee19"]},
      {"id":"KR_8506167071","place":3,"time":"2026-12-16T02:25:35.228Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_bard19","da_galio19","da_locke19","da_aurora19","da_alistar19","da_pyke19","da_mel19","da_aurora19"]},
      {"id":"KR_8506125436","place":4,"time":"2026-12-16T01:45:54.638Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_locke19","da_galio19","da_mel19","da_bard19","da_alistar19","da_graves19","da_aurora19","da_swain19","da_aurora19"]},
      {"id":"KR_8506094669","place":1,"time":"2026-12-16T00:59:18.912Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_ksante19","da_evelynn19","da_kennen19","da_gragas19","da_ekko19","da_aurora19","da_graves19","da_pyke19"]},
      {"id":"KR_8506096066","place":5,"time":"2026-12-16T00:25:20.974Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_mel19","da_aurora19","da_pyke19","da_swain19","da_alistar19","da_bard19","da_locke19"]},
      {"id":"KR_8506071386","place":4,"time":"2026-12-15T23:38:52.303Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_vayne19","da_graves19","da_zac19","da_pyke19","da_yorick19","da_twistedfate19","da_gnar19"]}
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
    "rank": {"tier":"CHALLENGER","points":492,"observed":"2026-12-16T05:43:21.861Z","source":"www.tftsearch.com","url":"https://www.tftsearch.com/en/leaderboard?server=kr"},
    "matches": [
      {"id":"KR_8506257600","place":2,"time":"2026-12-16T04:45:42.119Z","patch":"19.2","compId":"academy-samira-qiyana","comp":"Qiyana · Evelynn Ngoại Đạo","units":["da_qiyana19","da_gragas19","da_evelynn19","da_kennen19","da_ekko19","da_ksante19","da_graves19","da_kaisa19","da_aurora19"]},
      {"id":"KR_8506222640","place":4,"time":"2026-12-16T04:03:49.770Z","patch":"19.2","comp":"Graves · Zac","units":["da_olaf19","da_kayle19","da_taric19","da_yorick19","da_zac19","da_pyke19","da_locke19","da_graves19","da_xayah19"]},
      {"id":"KR_8506183852","place":1,"time":"2026-12-16T03:23:52.882Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa Xạ Thuật Sư","units":["da_braum19","da_kaisa19","da_draven19","da_swain19","da_vayne19","da_olaf19","da_twistedfate19","da_illaoi19"]},
      {"id":"KR_8506180057","place":4,"time":"2026-12-16T02:50:37.412Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_19_ahri","da_lucian19","da_leona19","da_garen19","da_yuumi19","da_illaoi19","da_rell19","da_ksante19","da_sett19"]},
      {"id":"KR_8506132923","place":1,"time":"2026-12-16T02:13:32.188Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa Xạ Thuật Sư","units":["da_olaf19","da_gragas19","da_yorick19","da_kaisa19","da_draven19","da_braum19","da_gnar19","da_twistedfate19","da_mel19"]},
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
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "TFT Chovy#KR1",
    "url": "https://op.gg/tft/summoners/kr/TFT%20Chovy-KR1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"III","points":75,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:40.226Z"},
    "matches": [
      {"id":"KR_8507642884","place":1,"time":"2026-12-17T01:05:50.367Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_amumu19","da_akali_truedamage19","da_senna19","da_yasuo19","da_ekko19","da_yone19","da_missfortune19","da_twistedfate19","da_vi19"]},
      {"id":"KR_8507628386","place":8,"time":"2026-12-17T00:10:52.804Z","patch":"19.2","comp":"","units":["da_yuumi19","da_lucian19","da_illaoi19","da_galio19","da_ksante19","da_leona19","da_19_ahri","da_garen19"]},
      {"id":"KR_8507603224","place":7,"time":"2026-12-16T22:37:59.669Z","patch":"19.2","comp":"","units":["da_illaoi19","da_olaf19","da_draven19","da_swain19","da_braum19","da_vayne19","da_kaisa19"]},
      {"id":"KR_8507596121","place":3,"time":"2026-12-16T21:49:00.598Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_lillia19","da_seraphine19_indie","da_ksante19","da_nasus19","da_leona19","da_twistedfate19","da_drmundo19"]},
      {"id":"KR_8507550807","place":7,"time":"2026-12-16T20:18:41.766Z","patch":"19.2","comp":"","units":["da_ksante19","da_viego19","da_malzahar19","da_alune19","da_drmundo19","da_leona19","da_yone19","da_rell19"]},
      {"id":"KR_8507531941","place":2,"time":"2026-12-16T19:40:37.656Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_taric19","da_vayne19","da_pyke19","da_zac19","da_yorick19","da_graves19","da_twistedfate19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "강선종#KR1",
    "url": "https://op.gg/tft/summoners/kr/%EA%B0%95%EC%84%A0%EC%A2%85-KR1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","points":872,"observed":"2026-12-16T05:43:13.198Z","source":"www.tftsearch.com","url":"https://www.tftsearch.com/en/leaderboard?server=kr"},
    "matches": [
      {"id":"KR_8506183852","place":2,"time":"2026-12-16T03:23:52.882Z","patch":"19.2","compId":"bardxophone","comp":"Bard · Amumu Jazz","units":["da_bard19","da_jax19","da_swain19","da_ksante19","da_amumu19","da_galio19","da_mel19","da_lucian19"]},
      {"id":"KR_8506180057","place":5,"time":"2026-12-16T02:50:37.412Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa Xạ Thuật Sư","units":["da_gnar19","da_olaf19","da_kaisa19","da_draven19","da_gragas19","da_braum19","da_vayne19","da_yorick19"]},
      {"id":"KR_8506132923","place":3,"time":"2026-12-16T02:13:32.188Z","patch":"19.2","compId":"bardxophone","comp":"Bard · Amumu Jazz","units":["da_amumu19","da_jax19","da_ksante19","da_bard19","da_galio19","da_swain19","da_mel19","da_ziggs19"]},
      {"id":"KR_8506113889","place":1,"time":"2026-12-16T01:34:44.191Z","patch":"19.2","comp":"","units":["da_ekko19","da_senna19","da_qiyana19","da_akali_truedamage19","da_braum19","da_yasuo19","da_missfortune19","da_twistedfate19","da_samira19","da_pyke19"]},
      {"id":"KR_8506100635","place":7,"time":"2026-12-16T01:05:28.809Z","patch":"19.2","comp":"","units":["da_gnar19","da_draven19","da_olaf19","da_kaisa19","da_vayne19","da_braum19","da_zac19","da_yorick19"]},
      {"id":"KR_8506101099","place":6,"time":"2026-12-16T00:35:44.723Z","patch":"19.2","compId":"ionic-spark","comp":"Jinx · Shyvana Ionic Spark","units":["da_shyvana19","da_lux19","da_elise19","da_annie19","da_jinx19","da_tibbers19","da_ksante19","da_gwen19"]},
      {"id":"KR_8506085308","place":4,"time":"2026-12-15T23:57:15.489Z","patch":"19.2","compId":"edm-jax","comp":"Jax · Seraphine EDM","units":["da_kennen19","da_jax19","da_seraphine19_indie","da_ksante19","da_nasus19","da_lillia19","da_tibbers19","da_vi19","da_bard19"]},
      {"id":"KR_8506050997","place":3,"time":"2026-12-15T23:17:14.334Z","patch":"19.2","comp":"","units":["da_ziggs19","da_ashe19","da_annie19","da_lulu19","da_syndra19","da_taric19","da_zac19","da_nidalee19","da_vi19"]}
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
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "너와 나만의 시간#KR1",
    "url": "https://op.gg/tft/summoners/kr/%EB%84%88%EC%99%80%20%EB%82%98%EB%A7%8C%EC%9D%98%20%EC%8B%9C%EA%B0%84-KR1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"III","points":20,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:34.321Z"},
    "matches": [
      {"id":"KR_8507613525","place":3,"time":"2026-12-16T23:24:23.059Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_viego19","da_alune19","da_leona19","da_ksante19","da_garen19","da_yone19","da_19_ahri","da_rakan19"]},
      {"id":"KR_8506643528","place":5,"time":"2026-12-16T09:55:30.078Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_mel19","da_alistar19","da_bard19","da_locke19","da_galio19","da_aurora19","da_swain19","da_camille19"]},
      {"id":"KR_8506580969","place":2,"time":"2026-12-16T09:19:46.124Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_garen19","da_viego19","da_ksante19","da_malzahar19","da_alune19","da_yone19","da_leona19","da_19_ahri","da_nidalee19"]}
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
    "verifiedPatch": "19.2",
    "region": "KR",
    "player": "원주 조영환#ZED99",
    "url": "https://op.gg/tft/summoners/kr/%EC%9B%90%EC%A3%BC%20%EC%A1%B0%EC%98%81%ED%99%98-ZED99",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"II","points":15,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:37.068Z"},
    "matches": [
      {"id":"KR_8507658836","place":8,"time":"2026-12-17T01:44:27.617Z","patch":"19.2","comp":"Bard · Amumu Jazz","compId":"bardxophone","units":["da_galio19","da_amumu19","da_ksante19","da_jax19","da_bard19","da_swain19","da_mel19"]},
      {"id":"KR_8507644286","place":8,"time":"2026-12-17T00:35:57.897Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_yorick19","da_swain19","da_kayle19","da_galio19","da_mel19","da_bard19","da_locke19","da_kayn19"]},
      {"id":"KR_8507619734","place":2,"time":"2026-12-16T23:57:54.780Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_jinx19","da_tibbers19","da_nunu19","da_shyvana19","da_leona19","da_gwen19","da_missfortune19","da_drmundo19"]},
      {"id":"KR_8506514216","place":6,"time":"2026-12-16T08:15:06.703Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_annie19","da_lulu19","da_ashe19","da_syndra19","da_taric19","da_ziggs19","da_zac19"]},
      {"id":"KR_8506457724","place":5,"time":"2026-12-16T07:41:57.355Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_galio19","da_swain19","da_kayle19","da_locke19","da_yorick19","da_ziggs19"]},
      {"id":"KR_8506407655","place":2,"time":"2026-12-16T07:02:21.479Z","patch":"19.2","comp":"Bard · Amumu Jazz","compId":"bardxophone","units":["da_bard19","da_amumu19","da_ksante19","da_galio19","da_swain19","da_mel19","da_jax19","da_vi19"]},
      {"id":"KR_8506366942","place":7,"time":"2026-12-16T06:33:13.094Z","patch":"19.2","comp":"","units":["da_malzahar19","da_ksante19","da_garen19","da_alune19","da_19_ahri","da_yone19","da_leona19","da_viego19"]},
      {"id":"KR_8506324901","place":4,"time":"2026-12-16T05:56:41.717Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_lillia19","da_seraphine19_indie","da_nasus19","da_ksante19","da_leona19","da_vi19"]},
      {"id":"KR_8506290854","place":5,"time":"2026-12-16T05:24:30.054Z","patch":"19.2","comp":"Graves · Zac","units":["da_taric19","da_kayle19","da_zac19","da_pyke19","da_yorick19","da_locke19","da_graves19","da_olaf19"]},
      {"id":"KR_8506274191","place":5,"time":"2026-12-16T04:52:30.577Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_jinx19","da_galio19","da_lucian19","da_mel19","da_shyvana19","da_yuumi19","da_braum19"]},
      {"id":"KR_8506247074","place":5,"time":"2026-12-16T04:17:28.326Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_galio19","da_jhin19","da_mel19","da_vladimir19","da_ksante19","da_lucian19","da_rakan19"]},
      {"id":"KR_8506217064","place":7,"time":"2026-12-16T03:38:57.625Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"KR_8506180500","place":6,"time":"2026-12-16T03:07:27.185Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_thresh19","da_ksante19","da_lucian19","da_mel19","da_jhin19","da_vladimir19","da_missfortune19"]},
      {"id":"KR_8506167190","place":3,"time":"2026-12-16T02:31:00.284Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_taric19","da_yorick19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_twistedfate19"]},
      {"id":"KR_8506122715","place":3,"time":"2026-12-16T01:53:17.984Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_olaf19","da_swain19","da_kayle19","da_yorick19","da_locke19","da_bard19","da_mel19","da_rell19","da_zeri19"]},
      {"id":"KR_8506099940","place":5,"time":"2026-12-16T01:21:13.594Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_braum19","da_lucian19","da_jinx19","da_annie19","da_galio19","da_mel19","da_yuumi19","da_shyvana19","da_alistar19"]},
      {"id":"KR_8506092406","place":3,"time":"2026-12-16T00:42:06.391Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_shyvana19","da_braum19","da_jinx19","da_lucian19","da_mel19","da_yuumi19","da_galio19","da_annie19","da_rell19","da_smeech19"]},
      {"id":"KR_8506085374","place":2,"time":"2026-12-16T00:01:46.216Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_nasus19","da_jax19","da_kennen19","da_lillia19","da_seraphine19_indie","da_leona19","da_ksante19","da_mel19"]}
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
    "verifiedPatch": "19.2",
    "region": "LAS",
    "player": "Galli#5512",
    "url": "https://op.gg/tft/summoners/las/Galli-5512",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"III","points":85,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:19.742Z"},
    "matches": [
      {"id":"LA2_1645027064","place":4,"time":"2026-12-17T02:17:28.603Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_annie19","da_lulu19","da_ashe19","da_taric19","da_syndra19","da_bard19","da_garen19"]},
      {"id":"LA2_1645012489","place":5,"time":"2026-12-17T01:40:12.162Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_kennen19","da_lillia19","da_seraphine19_indie","da_nasus19","da_ksante19","da_tibbers19","da_twistedfate19"]},
      {"id":"LA2_1645006004","place":8,"time":"2026-12-17T01:13:25.271Z","patch":"19.2","comp":"","units":["da_neeko19","da_lillia19","da_gragas19","da_seraphine19_indie","da_evelynn19","da_leona19","da_ekko19"]},
      {"id":"LA2_1644994366","place":7,"time":"2026-12-17T00:42:22.634Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_ksante19","da_kayn19","da_sett19","da_alune19","da_aphelios19","da_nunu19","da_leona19","da_yone19","da_drmundo19"]},
      {"id":"LA2_1644982554","place":5,"time":"2026-12-17T00:03:44.673Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_swain19","da_ziggs19","da_karthus19","da_galio19","da_kayle19","da_yorick19","da_mordekaiser19","da_olaf19"]},
      {"id":"LA2_1644970123","place":1,"time":"2026-12-16T23:08:36.993Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_kayn19","da_ksante19","da_alune19","da_leona19","da_aphelios19","da_braum19","da_yone19","da_drmundo19"]},
      {"id":"LA2_1644953879","place":1,"time":"2026-12-16T22:16:33.885Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_swain19","da_galio19","da_kayle19","da_mel19","da_olaf19","da_yorick19","da_locke19","da_zeri19","da_zeri19"]},
      {"id":"LA2_1644939142","place":2,"time":"2026-12-16T20:52:50.092Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_gnar19","da_braum19","da_vayne19","da_olaf19","da_twistedfate19","da_draven19","da_yorick19","da_zac19","da_pyke19"]},
      {"id":"LA2_1644930032","place":2,"time":"2026-12-16T20:07:14.937Z","patch":"19.2","comp":"","units":["da_sona19","da_drmundo19","da_rell19","da_nunu19","da_tibbers19","da_rell19","da_rell19","da_rell19"]},
      {"id":"LA2_1644916212","place":1,"time":"2026-12-16T18:53:18.217Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_lucian19","da_xayah19","da_wukong19","da_leesin19","da_janna19","da_ksante19","da_alune19","da_leona19","da_drmundo19"]},
      {"id":"LA2_1644909234","place":5,"time":"2026-12-16T18:18:18.707Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_galio19","da_yorick19","da_kayle19","da_swain19","da_locke19","da_smeech19","da_zeri19"]},
      {"id":"LA2_1644904105","place":1,"time":"2026-12-16T17:38:30.173Z","patch":"19.2","comp":"","units":["da_galio19","da_bard19","da_swain19","da_locke19","da_alistar19","da_pyke19","da_mel19","da_aurora19","da_samira19"]},
      {"id":"LA2_1644894409","place":6,"time":"2026-12-16T16:52:20.610Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_lucian19","da_jinx19","da_shyvana19","da_galio19","da_yuumi19","da_mel19","da_yone19"]},
      {"id":"LA2_1644892262","place":7,"time":"2026-12-16T16:18:39.422Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_bard19","da_alistar19","da_pyke19","da_galio19","da_alistar19","da_aurora19","da_locke19"]},
      {"id":"LA2_1644884830","place":8,"time":"2026-12-16T15:51:50.706Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_mel19","da_aurora19","da_alistar19","da_swain19","da_locke19","da_pyke19","da_bard19"]},
      {"id":"LA2_1644883542","place":6,"time":"2026-12-16T15:19:23.922Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_braum19","da_galio19","da_yuumi19","da_mel19","da_jinx19","da_shyvana19","da_annie19"]},
      {"id":"LA2_1644877787","place":2,"time":"2026-12-16T14:35:28.655Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_olaf19","da_swain19","da_kayle19","da_yorick19","da_mel19","da_locke19","da_galio19","da_vi19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "LAS",
    "player": "GiBenzy#1207",
    "url": "https://op.gg/tft/summoners/las/GiBenzy-1207",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"III","points":68,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:16.809Z"},
    "matches": [
      {"id":"LA2_1645019103","place":2,"time":"2026-12-17T01:55:40.905Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_kennen19","da_amumu19","da_yasuo19","da_ekko19","da_xayah19","da_akali_truedamage19","da_yone19","da_janna19"]},
      {"id":"LA2_1645006004","place":5,"time":"2026-12-17T01:13:25.271Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_taric19","da_zac19","da_pyke19","da_graves19","da_vayne19","da_yorick19","da_aurora19"]},
      {"id":"LA2_1644953879","place":2,"time":"2026-12-16T22:16:33.885Z","patch":"19.2","comp":"","units":["da_karthus19","da_olaf19","da_viego19","da_yorick19","da_garen19","da_mel19","da_mordekaiser19","da_renataglasc19","da_nidalee19"]},
      {"id":"LA2_1644803458","place":1,"time":"2026-12-16T03:03:06.110Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_mel19","da_galio19","da_lucian19","da_nasus19","da_jhin19","da_thresh19","da_vladimir19","da_rakan19","da_zeri19"]},
      {"id":"LA2_1644766975","place":1,"time":"2026-12-16T01:25:44.339Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_zeri19","da_nunu19","da_bard19","da_jax19","da_mel19","da_leona19","da_drmundo19","da_galio19","da_vi19"]},
      {"id":"LA2_1644755121","place":7,"time":"2026-12-16T00:48:38.842Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_kayle19","da_locke19","da_yorick19","da_swain19","da_galio19","da_bard19","da_mel19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "LAS",
    "player": "NotMagikarp#LAS",
    "url": "https://op.gg/tft/summoners/las/NotMagikarp-LAS",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"II","points":0,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:13.728Z"},
    "matches": [
      {"id":"LA2_1645012935","place":1,"time":"2026-12-17T01:48:14.674Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_jax19","da_leona19","da_zeri19","da_bard19","da_drmundo19","da_galio19","da_nunu19","da_vi19","da_missfortune19","da_rakan19"]},
      {"id":"LA2_1644999518","place":1,"time":"2026-12-17T01:03:38.513Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19","da_samira19"]},
      {"id":"LA2_1644989408","place":5,"time":"2026-12-17T00:27:49.087Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_jax19","da_galio19","da_bard19","da_rell19","da_leona19","da_vi19","da_vladimir19","da_drmundo19","da_zeri19"]},
      {"id":"LA2_1644979064","place":2,"time":"2026-12-16T23:45:10.545Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_gnar19","da_draven19","da_taric19","da_olaf19","da_braum19","da_zac19","da_vayne19","da_twistedfate19","da_pyke19","da_yorick19","da_vi19"]},
      {"id":"LA2_1644964289","place":2,"time":"2026-12-16T22:48:31.488Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_yorick19","da_locke19","da_galio19","da_swain19","da_kayle19","da_bard19","da_mel19","da_zeri19","da_rakan19"]},
      {"id":"LA2_1644948835","place":2,"time":"2026-12-16T21:57:50.185Z","patch":"19.2","comp":"","units":["da_neeko19","da_lillia19","da_seraphine19_indie","da_gragas19","da_evelynn19","da_akalikda19","da_leona19","da_19_ahri"]},
      {"id":"LA2_1644944168","place":4,"time":"2026-12-16T21:18:46.211Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_galio19","da_kayle19","da_yorick19","da_olaf19","da_swain19","da_mel19","da_locke19","da_rell19"]},
      {"id":"LA2_1644935619","place":6,"time":"2026-12-16T20:45:53.038Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_yorick19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_twistedfate19","da_graves19"]},
      {"id":"LA2_1644930283","place":7,"time":"2026-12-16T20:14:57.555Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_shyvana19","da_annie19","da_jinx19","da_mel19","da_braum19","da_lucian19","da_yuumi19","da_galio19"]},
      {"id":"LA2_1644904680","place":1,"time":"2026-12-16T18:00:34.250Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_jhin19","da_galio19","da_vladimir19","da_ksante19","da_lucian19","da_mel19","da_rakan19","da_rell19"]},
      {"id":"LA2_1644898735","place":5,"time":"2026-12-16T17:23:36.598Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_qiyana19","da_olaf19","da_braum19","da_vayne19","da_zac19","da_graves19","da_draven19"]},
      {"id":"LA2_1644886347","place":1,"time":"2026-12-16T15:31:06.311Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_renataglasc19","da_thresh19","da_nasus19","da_galio19","da_vladimir19","da_jhin19","da_garen19","da_rakan19"]},
      {"id":"LA2_1644731358","place":6,"time":"2026-12-15T23:32:49.236Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_ksante19","da_ezreal19","da_yone19","da_alune19","da_aphelios19","da_leona19","da_sett19"]},
      {"id":"LA2_1644728008","place":8,"time":"2026-12-15T23:05:05.173Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_galio19","da_qiyana19","da_vladimir19","da_jhin19","da_yunara19","da_jhin19"]},
      {"id":"LA2_1644712575","place":2,"time":"2026-12-15T22:09:01.150Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_braum19","da_annie19","da_jinx19","da_yuumi19","da_mel19","da_shyvana19","da_galio19","da_smeech19"]},
      {"id":"LA2_1644701147","place":3,"time":"2026-12-15T21:24:36.686Z","patch":"19.2","comp":"","units":["da_olaf19","da_varus19","da_camille19","da_vayne19","da_shyvana19","da_locke19","da_swain19","da_twistedfate19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "NA",
    "player": "Asta1#NNA1",
    "url": "https://op.gg/tft/summoners/na/Asta1-NNA1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":789,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"NA1_5700170360","place":1,"time":"2026-12-17T02:35:12.238Z","patch":"19.2","comp":"","units":["da_ezreal19","da_sett19","da_nasus19","da_lucian19","da_ksante19","da_jhin19","da_galio19","da_yuumi19"]},
      {"id":"NA1_5700155004","place":7,"time":"2026-12-17T02:08:30.034Z","patch":"19.2","comp":"","units":["da_lucian19","da_ksante19","da_leona19","da_illaoi19","da_galio19","da_garen19","da_19_ahri","da_ezreal19"]},
      {"id":"NA1_5699819545","place":1,"time":"2026-12-16T09:00:24.682Z","patch":"19.2","comp":"","units":["da_katarina19","da_senna19","da_illaoi19","da_ekko19","da_braum19","da_yasuo19","da_yone19","da_akali_truedamage19","da_kayn19"]},
      {"id":"NA1_5699817800","place":1,"time":"2026-12-16T08:18:47.917Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_lillia19","da_nasus19","da_seraphine19_indie","da_ksante19","da_leona19","da_vladimir19","da_nunu19","da_mel19"]},
      {"id":"NA1_5699785604","place":1,"time":"2026-12-16T07:39:43.768Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_nasus19","da_lucian19","da_thresh19","da_jhin19","da_vladimir19","da_swain19","da_smeech19","da_mel19"]},
      {"id":"NA1_5699769304","place":1,"time":"2026-12-16T06:57:52.658Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_illaoi19","da_olaf19","da_kaisa19","da_swain19","da_braum19","da_twistedfate19","da_gnar19"]},
      {"id":"NA1_5699749972","place":3,"time":"2026-12-16T06:15:58.399Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_renekton19","da_taric19","da_zac19","da_taliyah19","da_pyke19","da_braum19","da_graves19","da_yuumi19","da_illaoi19","da_syndra19"]},
      {"id":"NA1_5699729638","place":8,"time":"2026-12-16T05:51:15.148Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_sett19","da_galio19","da_garen19","da_alune19","da_nidalee19","da_19_ahri","da_ksante19","da_leona19","da_viego19"]},
      {"id":"NA1_5699694213","place":6,"time":"2026-12-16T04:57:27.351Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_braum19","da_illaoi19","da_kaisa19","da_swain19","da_draven19","da_vayne19","da_gnar19"]},
      {"id":"NA1_5699658171","place":1,"time":"2026-12-16T04:13:43.048Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_braum19","da_olaf19","da_illaoi19","da_draven19","da_kaisa19","da_swain19","da_vayne19","da_twistedfate19"]},
      {"id":"NA1_5699629385","place":7,"time":"2026-12-16T03:43:26.678Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_gnar19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_olaf19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "NA",
    "player": "DQA#88888",
    "url": "https://op.gg/tft/summoners/na/DQA-88888",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":562,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"NA1_5700170360","place":4,"time":"2026-12-17T02:35:12.238Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_elise19","da_jinx19","da_shyvana19","da_annie19","da_aurora19","da_xayah19","da_gwen19","da_wukong19","da_rell19"]},
      {"id":"NA1_5700141632","place":7,"time":"2026-12-17T02:02:27.738Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_jax19","da_ksante19","da_seraphine19_indie","da_nasus19","da_kennen19","da_leona19"]},
      {"id":"NA1_5700117005","place":6,"time":"2026-12-17T01:22:39.169Z","patch":"19.2","comp":"","units":["da_karthus19","da_annie19","da_olaf19","da_mel19","da_yorick19","da_zac19","da_garen19","da_nidalee19","da_rell19"]},
      {"id":"NA1_5700086966","place":1,"time":"2026-12-17T00:37:49.319Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_gnar19","da_vayne19","da_pyke19","da_zac19","da_twistedfate19","da_graves19","da_yorick19","da_rell19"]},
      {"id":"NA1_5699729638","place":3,"time":"2026-12-16T05:51:15.148Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_ziggs19","da_bard19","da_galio19","da_olaf19","da_kayle19","da_swain19","da_locke19","da_yorick19","da_zeri19"]},
      {"id":"NA1_5699714789","place":3,"time":"2026-12-16T05:12:59.680Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_alistar19","da_pyke19","da_galio19","da_locke19","da_aurora19","da_bard19","da_mel19","da_rell19","da_aurora19"]},
      {"id":"NA1_5699656889","place":2,"time":"2026-12-16T04:08:23.030Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_galio19","da_aurora19","da_alistar19","da_bard19","da_locke19","da_pyke19","da_mel19","da_graves19"]},
      {"id":"NA1_5699618153","place":1,"time":"2026-12-16T03:24:12.238Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_galio19","da_swain19","da_alistar19","da_pyke19","da_mel19","da_aurora19","da_locke19","da_aurora19"]},
      {"id":"NA1_5699578341","place":2,"time":"2026-12-16T02:38:26.909Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_nasus19","da_lillia19","da_seraphine19_indie","da_ksante19","da_leona19","da_vi19","da_nidalee19","da_rakan19"]},
      {"id":"NA1_5699544245","place":2,"time":"2026-12-16T01:57:41.931Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ekko19","da_malzahar19","da_alune19","da_nidalee19","da_19_ahri","da_garen19","da_ksante19","da_leona19","da_rakan19"]},
      {"id":"NA1_5699515380","place":4,"time":"2026-12-16T01:21:47.542Z","patch":"19.2","comp":"","units":["da_gragas19","da_neeko19","da_lillia19","da_seraphine19_indie","da_evelynn19","da_akalikda19","da_ekko19","da_19_ahri"]},
      {"id":"NA1_5699457092","place":5,"time":"2026-12-15T23:45:43.645Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_lucian19","da_ksante19","da_jhin19","da_thresh19","da_galio19","da_vladimir19","da_mel19","da_smeech19"]},
      {"id":"NA1_5699444750","place":3,"time":"2026-12-15T23:09:56.345Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_lulu19","da_ashe19","da_taric19","da_annie19","da_syndra19","da_zac19","da_braum19"]},
      {"id":"NA1_5699410349","place":1,"time":"2026-12-15T22:22:37.755Z","patch":"19.2","comp":"","units":["da_ksante19","da_bard19","da_nasus19","da_swain19","da_missfortune19","da_galio19","da_zeri19","da_vladimir19","da_smeech19","da_rakan19"]},
      {"id":"NA1_5699385511","place":3,"time":"2026-12-15T21:27:21.362Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_olaf19","da_gnar19","da_vayne19","da_braum19","da_draven19","da_zac19","da_yorick19","da_twistedfate19","da_rell19"]},
      {"id":"NA1_5699376915","place":7,"time":"2026-12-15T20:57:55.764Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_aurora19","da_alistar19","da_pyke19","da_mel19","da_swain19","da_locke19","da_galio19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "NA",
    "player": "iCeEmperoz#minH",
    "url": "https://op.gg/tft/summoners/na/iCeEmperoz-minH",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":471,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"NA1_5699919844","place":7,"time":"2026-12-16T18:00:43.218Z","patch":"19.2","comp":"","units":["da_yorick19","da_nunu19","da_olaf19","da_bard19","da_zeri19","da_leona19","da_galio19","da_ksante19","da_smeech19"]},
      {"id":"NA1_5699902676","place":8,"time":"2026-12-16T17:35:40.860Z","patch":"19.2","comp":"","units":["da_kennen19","da_senna19","da_ekko19","da_yasuo19","da_ksante19","da_akali_truedamage19","da_yone19","da_missfortune19","da_rell19"]},
      {"id":"NA1_5699896381","place":5,"time":"2026-12-16T16:59:43.952Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_ksante19","da_kayn19","da_ezreal19","da_sett19","da_alune19","da_leona19","da_drmundo19","da_yone19","da_aphelios19"]},
      {"id":"NA1_5699891898","place":1,"time":"2026-12-16T16:17:38.822Z","patch":"19.2","comp":"","units":["da_olaf19","da_viego19","da_karthus19","da_yorick19","da_mordekaiser19","da_garen19","da_rakan19","da_nidalee19","da_rell19"]},
      {"id":"NA1_5699879337","place":7,"time":"2026-12-16T15:42:02.038Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_thresh19","da_nasus19","da_lucian19","da_galio19","da_vladimir19","da_jhin19","da_mel19"]},
      {"id":"NA1_5699868633","place":4,"time":"2026-12-16T15:05:47.458Z","patch":"19.2","comp":"","units":["da_ekko19","da_jax19","da_yasuo19","da_akali_truedamage19","da_ksante19","da_vi19","da_zeri19","da_yone19","da_rell19"]},
      {"id":"NA1_5699870178","place":4,"time":"2026-12-16T14:27:39.721Z","patch":"19.2","comp":"","units":["da_olaf19","da_camille19","da_swain19","da_vayne19","da_pyke19","da_locke19","da_rell19","da_twistedfate19","da_nunu19"]},
      {"id":"NA1_5699866021","place":8,"time":"2026-12-16T13:52:43.196Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_olaf19","da_kayle19","da_galio19","da_yorick19","da_locke19","da_mel19","da_swain19"]},
      {"id":"NA1_5699852662","place":5,"time":"2026-12-16T13:09:59.879Z","patch":"19.2","comp":"","units":["da_illaoi19","da_bard19","da_galio19","da_braum19","da_xayah19","da_lucian19","da_wukong19","da_yuumi19","da_rakan19"]},
      {"id":"NA1_5699833806","place":1,"time":"2026-12-16T09:13:38.782Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_jax19","da_seraphine19_indie","da_nasus19","da_ksante19","da_leona19","da_vi19","da_renataglasc19"]},
      {"id":"NA1_5699819083","place":3,"time":"2026-12-16T08:34:45.618Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_ekko19","da_kennen19","da_senna19","da_yasuo19","da_jinx19","da_akali_truedamage19","da_amumu19","da_ksante19"]},
      {"id":"NA1_5699808862","place":5,"time":"2026-12-16T08:01:25.659Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_jhin19","da_lucian19","da_galio19","da_ksante19","da_vladimir19","da_mel19"]},
      {"id":"NA1_5699790913","place":4,"time":"2026-12-16T07:22:04.353Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_thresh19","da_lucian19","da_ksante19","da_vladimir19","da_jhin19","da_mel19","da_smeech19"]},
      {"id":"NA1_5699767148","place":1,"time":"2026-12-16T06:48:01.324Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_missfortune19","da_renataglasc19","da_jhin19","da_thresh19","da_nasus19","da_vladimir19","da_lucian19","da_galio19","da_smeech19","da_nunu19","da_mel19"]},
      {"id":"NA1_5699749972","place":8,"time":"2026-12-16T06:15:58.399Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_galio19","da_lucian19","da_jinx19","da_annie19","da_mel19","da_braum19","da_yuumi19","da_shyvana19"]},
      {"id":"NA1_5699721379","place":2,"time":"2026-12-16T05:37:35.552Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_jax19","da_leona19","da_galio19","da_smeech19","da_drmundo19","da_nunu19","da_zeri19","da_vi19","da_rakan19"]},
      {"id":"NA1_5699678968","place":4,"time":"2026-12-16T04:34:09.820Z","patch":"19.2","comp":"","units":["da_qiyana19","da_gragas19","da_evelynn19","da_aurora19","da_ekko19","da_lillia19","da_akali_truedamage19","da_leona19"]},
      {"id":"NA1_5699643864","place":1,"time":"2026-12-16T03:51:38.783Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_kaisa19","da_vayne19","da_illaoi19","da_swain19","da_braum19","da_olaf19","da_twistedfate19","da_nunu19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "NA",
    "player": "rrookieberry#0306",
    "url": "https://op.gg/tft/summoners/na/rrookieberry-0306",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":522,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"NA1_5700014434","place":6,"time":"2026-12-16T22:28:47.990Z","patch":"19.2","comp":"","units":["da_ezreal19","da_gragas19","da_evelynn19","da_qiyana19","da_braum19","da_lucian19","da_twistedfate19","da_draven19"]},
      {"id":"NA1_5700004884","place":1,"time":"2026-12-16T21:46:43.310Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_taric19","da_annie19","da_syndra19","da_ashe19","da_lulu19","da_zac19","da_taliyah19"]},
      {"id":"NA1_5699978805","place":5,"time":"2026-12-16T20:46:12.436Z","patch":"19.2","comp":"","units":["da_malzahar19","da_yone19","da_alune19","da_viego19","da_leona19","da_garen19","da_19_ahri","da_ksante19","da_syndra19"]},
      {"id":"NA1_5699749972","place":1,"time":"2026-12-16T06:15:58.399Z","patch":"19.2","comp":"","units":["da_galio19","da_leona19","da_drmundo19","da_ksante19","da_smeech19","da_sona19","da_nunu19","da_kayn19","da_19_ahri","da_rakan19"]},
      {"id":"NA1_5699606503","place":2,"time":"2026-12-16T03:16:12.417Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_aurora19","da_galio19","da_alistar19","da_pyke19","da_locke19","da_bard19","da_mel19","da_nunu19"]},
      {"id":"NA1_5699507135","place":1,"time":"2026-12-16T01:10:19.774Z","patch":"19.2","comp":"","units":["da_lillia19","da_neeko19","da_evelynn19","da_seraphine19_indie","da_gragas19","da_akalikda19","da_leona19","da_ekko19","da_drmundo19"]},
      {"id":"NA1_5699488840","place":1,"time":"2026-12-16T00:29:20.330Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_galio19","da_leona19","da_ksante19","da_smeech19","da_sona19","da_alune19","da_19_ahri","da_drmundo19","da_nunu19","da_nidalee19"]},
      {"id":"NA1_5699446467","place":4,"time":"2026-12-15T23:28:42.647Z","patch":"19.2","comp":"","units":["da_elise19","da_yunara19","da_annie19","da_tibbers19","da_shyvana19","da_aurora19","da_gwen19","da_ksante19"]},
      {"id":"NA1_5699425252","place":1,"time":"2026-12-15T22:49:47.929Z","patch":"19.2","comp":"","units":["da_renataglasc19","da_vladimir19","da_smeech19","da_19_ahri","da_sona19","da_leona19","da_nunu19","da_galio19","da_drmundo19","da_mel19"]},
      {"id":"NA1_5699410934","place":3,"time":"2026-12-15T22:12:06.677Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_seraphine19_indie","da_nasus19","da_kennen19","da_ksante19","da_lillia19","da_leona19","da_zeri19"]},
      {"id":"NA1_5699385511","place":4,"time":"2026-12-15T21:27:21.362Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_nasus19","da_seraphine19_indie","da_lillia19","da_ksante19","da_leona19","da_vi19","da_locke19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "NA",
    "player": "seIimshady#NA1",
    "url": "https://op.gg/tft/summoners/na/seIimshady-NA1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":740,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"NA1_5700057203","place":2,"time":"2026-12-16T23:51:51.561Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_gnar19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_twistedfate19","da_pyke19"]},
      {"id":"NA1_5700040941","place":5,"time":"2026-12-16T23:10:55.490Z","patch":"19.2","comp":"","units":["da_olaf19","da_galio19","da_pyke19","da_graves19","da_swain19","da_aurora19","da_locke19","da_yorick19","da_bard19"]},
      {"id":"NA1_5699974537","place":2,"time":"2026-12-16T21:00:29.407Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_yuumi19","da_lucian19","da_xayah19","da_galio19","da_rell19","da_wukong19","da_illaoi19","da_leesin19","da_leesin19"]},
      {"id":"NA1_5699964061","place":3,"time":"2026-12-16T20:17:59.642Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_gnar19","da_yorick19","da_draven19","da_braum19","da_kaisa19","da_vayne19","da_gragas19","da_twistedfate19"]},
      {"id":"NA1_5699950932","place":3,"time":"2026-12-16T19:37:18.162Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_jinx19","da_annie19","da_lucian19","da_galio19","da_braum19","da_shyvana19","da_yuumi19","da_mel19","da_rell19"]},
      {"id":"NA1_5699919844","place":3,"time":"2026-12-16T18:00:43.218Z","patch":"19.2","comp":"","units":["da_gnar19","da_olaf19","da_yorick19","da_kaisa19","da_draven19","da_braum19","da_gragas19"]},
      {"id":"NA1_5699905965","place":4,"time":"2026-12-16T17:17:12.199Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_olaf19","da_draven19","da_vayne19","da_zac19","da_pyke19","da_braum19","da_twistedfate19","da_gnar19","da_yorick19"]},
      {"id":"NA1_5699888653","place":3,"time":"2026-12-16T16:33:04.040Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_illaoi19","da_samira19","da_kaisa19","da_draven19","da_braum19","da_vayne19","da_gragas19","da_vi19"]},
      {"id":"NA1_5699873377","place":1,"time":"2026-12-16T14:59:14.009Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_gnar19","da_braum19","da_draven19","da_galio19","da_kaisa19","da_yorick19","da_twistedfate19","da_illaoi19","da_bard19"]},
      {"id":"NA1_5699862378","place":2,"time":"2026-12-16T14:12:49.646Z","patch":"19.2","comp":"","units":["da_kennen19","da_senna19","da_yasuo19","da_akali_truedamage19","da_ksante19","da_xayah19","da_amumu19","da_yorick19"]},
      {"id":"NA1_5699860265","place":2,"time":"2026-12-16T13:30:08.605Z","patch":"19.2","comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_kaisa19","da_draven19","da_gragas19","da_braum19","da_olaf19","da_twistedfate19","da_gnar19","da_yorick19","da_rell19"]},
      {"id":"NA1_5699499506","place":5,"time":"2026-12-16T01:02:54.723Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_galio19","da_bard19","da_pyke19","da_locke19","da_aurora19","da_mel19","da_swain19"]},
      {"id":"NA1_5699476483","place":4,"time":"2026-12-16T00:22:50.257Z","patch":"19.2","comp":"","units":["da_senna19","da_kennen19","da_qiyana19","da_amumu19","da_ksante19","da_yasuo19","da_akali_truedamage19","da_yone19"]},
      {"id":"NA1_5699400528","place":6,"time":"2026-12-15T22:02:00.202Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_aurora19","da_alistar19","da_bard19","da_pyke19","da_swain19","da_galio19","da_mel19","da_locke19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "NA",
    "player": "VIT setsuko#NA2",
    "url": "https://op.gg/tft/summoners/na/VIT%20setsuko-NA2",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":712,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"NA1_5700155004","place":8,"time":"2026-12-17T02:08:30.034Z","patch":"19.2","comp":"","units":["da_lillia19","da_gragas19","da_evelynn19","da_seraphine19_indie"]},
      {"id":"NA1_5700091620","place":7,"time":"2026-12-17T00:55:56.913Z","patch":"19.2","comp":"","units":["da_jax19","da_ksante19","da_swain19","da_bard19","da_rell19","da_vi19","da_lucian19","da_nunu19","da_zeri19","da_missfortune19"]},
      {"id":"NA1_5700075094","place":2,"time":"2026-12-17T00:17:58.694Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_gnar19","da_yorick19","da_zac19","da_olaf19","da_pyke19","da_vayne19","da_graves19","da_samira19"]},
      {"id":"NA1_5700054132","place":2,"time":"2026-12-16T23:40:16.899Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_seraphine19_indie","da_nasus19","da_lillia19","da_ksante19","da_leona19","da_vladimir19","da_vi19"]},
      {"id":"NA1_5700034262","place":6,"time":"2026-12-16T23:01:48.115Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_galio19","da_taric19","da_lucian19","da_xayah19","da_wukong19","da_janna19","da_nunu19","da_leesin19","da_ksante19"]},
      {"id":"NA1_5700001729","place":3,"time":"2026-12-16T22:10:06.460Z","patch":"19.2","comp":"","units":["da_malzahar19","da_ekko19","da_alune19","da_wukong19","da_janna19","da_mel19","da_leesin19","da_baronnashor19"]},
      {"id":"NA1_5699995923","place":4,"time":"2026-12-16T21:32:58.550Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_viego19","da_amumu19","da_briar19","da_renataglasc19","da_yasuo19","da_yone19","da_kayn19"]},
      {"id":"NA1_5699975348","place":3,"time":"2026-12-16T20:51:57.679Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_bard19","da_xayah19","da_lucian19","da_illaoi19","da_nunu19","da_wukong19","da_janna19","da_rell19","da_rakan19","da_garen19"]},
      {"id":"NA1_5699955398","place":4,"time":"2026-12-16T20:09:52.909Z","patch":"19.2","comp":"","units":["da_ksante19","da_galio19","da_lucian19","da_leona19","da_bard19","da_rell19","da_nunu19","da_drmundo19","da_zeri19"]},
      {"id":"NA1_5699946976","place":2,"time":"2026-12-16T19:24:21.953Z","patch":"19.2","comp":"","units":["da_ezreal19","da_lucian19","da_galio19","da_illaoi19","da_yuumi19","da_bard19","da_jhin19","da_missfortune19","da_renataglasc19","da_garen19"]},
      {"id":"NA1_5699669104","place":5,"time":"2026-12-16T04:19:53.082Z","patch":"19.2","comp":"","units":["da_draven19","da_kaisa19","da_yorick19","da_gnar19","da_vayne19","da_braum19","da_olaf19","da_zac19"]},
      {"id":"NA1_5699507135","place":3,"time":"2026-12-16T01:10:19.774Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_ksante19","da_sett19","da_viego19","da_kayn19","da_yone19","da_ezreal19","da_garen19","da_aphelios19","da_katarina19"]},
      {"id":"NA1_5699433831","place":1,"time":"2026-12-15T23:02:02.388Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_shyvana19","da_kayle19","da_yorick19","da_galio19","da_jax19","da_bard19","da_vi19","da_zeri19","da_ksante19"]},
      {"id":"NA1_5699410349","place":3,"time":"2026-12-15T22:22:37.755Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_kayn19","da_yone19","da_yasuo19","da_ksante19","da_leona19","da_viego19","da_aphelios19","da_nunu19"]},
      {"id":"NA1_5699390173","place":3,"time":"2026-12-15T21:40:03.666Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_vayne19","da_graves19","da_pyke19","da_zac19","da_olaf19","da_gnar19","da_yorick19","da_twistedfate19"]},
      {"id":"NA1_5699376915","place":1,"time":"2026-12-15T20:57:55.764Z","patch":"19.2","comp":"","units":["da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "NA",
    "player": "VOIDS1N#NA1",
    "url": "https://op.gg/tft/summoners/na/VOIDS1N-NA1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":604,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"NA1_5700155004","place":5,"time":"2026-12-17T02:08:30.034Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_yorick19","da_vayne19","da_zac19","da_pyke19","da_taric19","da_graves19","da_twistedfate19"]},
      {"id":"NA1_5700131805","place":7,"time":"2026-12-17T01:38:30.791Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_olaf19","da_kayle19","da_swain19","da_bard19","da_galio19","da_yorick19","da_mel19","da_locke19"]},
      {"id":"NA1_5700091620","place":2,"time":"2026-12-17T00:55:56.913Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_annie19","da_taric19","da_ziggs19","da_ashe19","da_lulu19","da_braum19","da_zac19","da_garen19","da_twistedfate19"]},
      {"id":"NA1_5700075094","place":1,"time":"2026-12-17T00:17:58.694Z","patch":"19.2","comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_gnar19","da_olaf19","da_draven19","da_kaisa19","da_braum19","da_vi19","da_twistedfate19","da_yorick19"]},
      {"id":"NA1_5700054132","place":7,"time":"2026-12-16T23:40:16.899Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_lucian19","da_wukong19","da_swain19","da_galio19","da_janna19","da_malzahar19","da_leesin19"]},
      {"id":"NA1_5700035058","place":1,"time":"2026-12-16T22:57:38.656Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_swain19","da_kayle19","da_locke19","da_yorick19","da_rakan19","da_nidalee19","da_galio19"]},
      {"id":"NA1_5700017899","place":2,"time":"2026-12-16T22:16:45.512Z","patch":"19.2","comp":"","units":["da_senna19","da_ekko19","da_yasuo19","da_xayah19","da_yorick19","da_missfortune19","da_wukong19","da_rakan19","da_viego19"]},
      {"id":"NA1_5700004884","place":8,"time":"2026-12-16T21:46:43.310Z","patch":"19.2","comp":"","units":["da_kaisa19","da_draven19","da_gnar19","da_gragas19","da_braum19","da_ekko19","da_olaf19"]},
      {"id":"NA1_5699975807","place":1,"time":"2026-12-16T20:33:04.474Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_gragas19","da_evelynn19","da_ksante19","da_ekko19","da_aurora19","da_pyke19","da_graves19"]},
      {"id":"NA1_5699956895","place":3,"time":"2026-12-16T19:52:42.519Z","patch":"19.2","comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_olaf19","da_kaisa19","da_gnar19","da_gragas19","da_braum19","da_draven19","da_yorick19","da_vayne19","da_rell19"]},
      {"id":"NA1_5699941105","place":4,"time":"2026-12-16T19:16:22.647Z","patch":"19.2","comp":"","units":["da_mel19","da_swain19","da_19_ahri","da_garen19","da_leona19","da_nidalee19","da_galio19","da_drmundo19","da_lucian19"]},
      {"id":"NA1_5699721379","place":4,"time":"2026-12-16T05:37:35.552Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_kayle19","da_swain19","da_locke19","da_yorick19","da_mel19","da_galio19"]},
      {"id":"NA1_5699694213","place":3,"time":"2026-12-16T04:57:27.351Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_galio19","da_bard19","da_kayle19","da_locke19","da_yorick19","da_mel19","da_swain19","da_smeech19"]},
      {"id":"NA1_5699669104","place":3,"time":"2026-12-16T04:19:53.082Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_lucian19","da_galio19","da_jinx19","da_shyvana19","da_mel19","da_braum19","da_yuumi19","da_smeech19"]},
      {"id":"NA1_5699629385","place":5,"time":"2026-12-16T03:43:26.678Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_yuumi19","da_lucian19","da_annie19","da_braum19","da_jinx19","da_galio19","da_shyvana19","da_mel19"]},
      {"id":"NA1_5699594620","place":2,"time":"2026-12-16T03:01:04.521Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_lucian19","da_galio19","da_nasus19","da_jhin19","da_thresh19","da_vladimir19","da_mel19","da_ksante19","da_smeech19"]},
      {"id":"NA1_5699562528","place":7,"time":"2026-12-16T02:23:56.375Z","patch":"19.2","comp":"","units":["da_swain19","da_galio19","da_kayle19","da_olaf19","da_bard19","da_mel19","da_locke19","da_yorick19"]},
      {"id":"NA1_5699531293","place":2,"time":"2026-12-16T01:40:51.364Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_kayle19","da_alistar19","da_galio19","da_swain19","da_locke19","da_yorick19","da_mel19"]},
      {"id":"NA1_5699499506","place":4,"time":"2026-12-16T01:02:54.723Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_kayle19","da_galio19","da_mel19","da_swain19","da_yorick19","da_locke19","da_smeech19","da_zeri19"]},
      {"id":"NA1_5699476483","place":1,"time":"2026-12-16T00:22:50.257Z","patch":"19.2","comp":"","units":["da_neeko19","da_seraphine19_indie","da_lillia19","da_gragas19","da_evelynn19","da_ekko19","da_akalikda19","da_samira19","da_twistedfate19"]},
      {"id":"NA1_5699451144","place":1,"time":"2026-12-15T23:39:57.754Z","patch":"19.2","comp":"","units":["da_taric19","da_smeech19","da_rell19","da_bard19","da_sona19","da_nidalee19","da_nunu19","da_rakan19","da_vi19","da_galio19"]},
      {"id":"NA1_5699433831","place":4,"time":"2026-12-15T23:02:02.388Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_locke19","da_swain19","da_kayle19","da_bard19","da_mel19","da_yorick19","da_galio19","da_olaf19"]},
      {"id":"NA1_5699411490","place":6,"time":"2026-12-15T22:30:11.661Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_olaf19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_yorick19"]},
      {"id":"NA1_5699391430","place":2,"time":"2026-12-15T21:47:48.454Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_swain19","da_galio19","da_locke19","da_kayle19","da_bard19","da_yorick19","da_mel19","da_smeech19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "NA",
    "player": "YBY1#YBY2",
    "url": "https://op.gg/tft/summoners/na/YBY1-YBY2",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1039,"observed":"2026-12-17T03:24:47.383Z","source":"OP.GG"},
    "matches": [
      {"id":"NA1_5700021696","place":1,"time":"2026-12-16T22:47:05.821Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_olaf19","da_yorick19","da_zac19","da_draven19","da_braum19","da_gnar19","da_twistedfate19","da_vayne19","da_rakan19","da_pyke19"]},
      {"id":"NA1_5700008833","place":2,"time":"2026-12-16T21:56:48.519Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_alistar19","da_pyke19","da_mel19","da_swain19","da_aurora19","da_locke19","da_galio19","da_zeri19"]},
      {"id":"NA1_5699981539","place":5,"time":"2026-12-16T21:19:16.034Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_jhin19","da_mel19","da_thresh19","da_ksante19","da_galio19","da_lucian19","da_vladimir19","da_missfortune19","da_sona19"]},
      {"id":"NA1_5699978805","place":8,"time":"2026-12-16T20:46:12.436Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_kaisa19","da_olaf19","da_braum19","da_draven19","da_vayne19","da_swain19","da_illaoi19"]},
      {"id":"NA1_5699960044","place":2,"time":"2026-12-16T20:03:12.128Z","patch":"19.2","comp":"","units":["da_viego19","da_olaf19","da_twistedfate19","da_yorick19","da_gnar19","da_rell19","da_garen19","da_sona19","da_mordekaiser19","da_kayle19"]},
      {"id":"NA1_5699920699","place":1,"time":"2026-12-16T18:41:07.724Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ksante19","da_ezreal19","da_alune19","da_yone19","da_aphelios19","da_drmundo19","da_leona19","da_rell19"]},
      {"id":"NA1_5699919844","place":5,"time":"2026-12-16T18:00:43.218Z","patch":"19.2","comp":"","units":["da_renekton19","da_ashe19","da_taric19","da_braum19","da_illaoi19","da_nunu19","da_galio19","da_bard19"]},
      {"id":"NA1_5699905965","place":3,"time":"2026-12-16T17:17:12.199Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_viego19","da_alune19","da_yone19","da_malzahar19","da_garen19","da_leona19","da_19_ahri","da_nidalee19"]},
      {"id":"NA1_5699888653","place":1,"time":"2026-12-16T16:33:04.040Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_zac19","da_graves19","da_pyke19","da_gnar19","da_yorick19","da_vayne19","da_taric19","da_olaf19","da_twistedfate19"]},
      {"id":"NA1_5699889829","place":7,"time":"2026-12-16T15:55:34.653Z","patch":"19.2","comp":"","units":["da_olaf19","da_yorick19","da_nidalee19","da_viego19","da_mordekaiser19","da_twistedfate19","da_rell19","da_garen19","da_gnar19"]},
      {"id":"NA1_5699871684","place":6,"time":"2026-12-16T15:18:11.935Z","patch":"19.2","comp":"","units":["da_lucian19","da_galio19","da_illaoi19","da_leona19","da_garen19","da_yuumi19","da_19_ahri","da_ksante19"]},
      {"id":"NA1_5699871200","place":1,"time":"2026-12-16T14:34:06.975Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_leesin19","da_missfortune19","da_janna19","da_rakan19","da_rell19","da_wukong19","da_nidalee19"]},
      {"id":"NA1_5699864238","place":5,"time":"2026-12-16T14:03:10.590Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_nasus19","da_ksante19","da_jax19","da_seraphine19_indie","da_leona19","da_kennen19","da_ziggs19"]},
      {"id":"NA1_5699859266","place":5,"time":"2026-12-16T13:23:32.979Z","patch":"19.2","comp":"","units":["da_karthus19","da_olaf19","da_viego19","da_yorick19","da_19_ahri","da_mel19","da_mordekaiser19","da_garen19"]}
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
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "bc3109#bch",
    "url": "https://tactics.tools/player/oce/bc3109/bch",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":629,"source":"Tactics.tools","observed":"2026-12-17T03:25:41.882821+00:00"},
    "matches": [
      {"id":"OC1_717650656","place":2,"time":"2026-12-16T17:08:23.231Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_lucian19","da_mel19","da_galio19","da_thresh19","da_jhin19","da_vladimir19","da_missfortune19"]},
      {"id":"OC1_717649508","place":3,"time":"2026-12-16T16:09:22.205Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_jinx19","da_lucian19","da_galio19","da_braum19","da_mel19","da_shyvana19","da_yuumi19","da_rell19"]},
      {"id":"OC1_717649156","place":7,"time":"2026-12-16T15:30:27.695Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_leona19","da_drmundo19","da_nunu19","da_wukong19","da_janna19","da_ksante19","da_swain19"]},
      {"id":"OC1_717646416","place":1,"time":"2026-12-16T14:38:58.706Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_jax19","da_ksante19","da_seraphine19_indie","da_kennen19","da_nasus19","da_leona19","da_vladimir19","da_vi19"]},
      {"id":"OC1_717645059","place":8,"time":"2026-12-16T14:06:25.533Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_kennen19","da_qiyana19","da_evelynn19","da_gragas19","da_ekko19","da_ksante19"]},
      {"id":"OC1_717642086","place":6,"time":"2026-12-16T13:19:37.509Z","patch":"19.2","comp":"","units":["da_vayne19","da_pyke19","da_swain19","da_vladimir19","da_samira19","da_twistedfate19","da_rell19","da_nunu19","da_rell19"]},
      {"id":"OC1_717636697","place":4,"time":"2026-12-16T12:27:32.155Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_swain19","da_locke19","da_alistar19","da_pyke19","da_bard19","da_aurora19","da_mel19"]},
      {"id":"OC1_717629932","place":5,"time":"2026-12-16T11:40:46.451Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_swain19","da_locke19","da_yorick19","da_olaf19","da_galio19","da_kayle19","da_mel19"]},
      {"id":"OC1_717627441","place":2,"time":"2026-12-16T10:59:27.517Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_kayle19","da_locke19","da_galio19","da_swain19","da_mel19","da_yorick19","da_rakan19","da_bard19"]},
      {"id":"OC1_717624181","place":2,"time":"2026-12-16T10:05:00.171Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_kayle19","da_swain19","da_galio19","da_locke19","da_mel19","da_bard19","da_yorick19","da_nunu19"]},
      {"id":"OC1_717612458","place":4,"time":"2026-12-16T07:52:12.913Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_kayle19","da_swain19","da_yorick19","da_locke19","da_galio19","da_bard19","da_mel19"]},
      {"id":"OC1_717609069","place":1,"time":"2026-12-16T07:11:48.527Z","patch":"19.2","comp":"","units":["da_neeko19","da_lillia19","da_seraphine19_indie","da_gragas19","da_ekko19","da_evelynn19","da_akalikda19","da_aurora19"]},
      {"id":"OC1_717607177","place":1,"time":"2026-12-16T06:35:34.208Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_nasus19","da_thresh19","da_jhin19","da_mel19","da_vladimir19","da_galio19","da_lucian19","da_missfortune19"]},
      {"id":"OC1_717603258","place":7,"time":"2026-12-16T05:36:30.728Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_galio19","da_jinx19","da_lucian19","da_shyvana19","da_yuumi19","da_braum19","da_jinx19"]}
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
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "Cinas#OC",
    "url": "https://tactics.tools/player/oce/Cinas/OC",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":358,"source":"Tactics.tools","observed":"2026-12-17T03:25:43.827645+00:00"},
    "matches": [
      {"id":"OC1_717658512","place":1,"time":"2026-12-17T01:13:00.808Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_thresh19","da_mel19","da_vladimir19","da_galio19","da_lucian19","da_jhin19","da_smeech19"]},
      {"id":"OC1_717658155","place":1,"time":"2026-12-17T00:30:29.670Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_swain19","da_bard19","da_ziggs19","da_olaf19","da_yorick19","da_kayle19","da_galio19","da_locke19","da_zeri19","da_twistedfate19"]},
      {"id":"OC1_717655695","place":4,"time":"2026-12-16T23:33:52.991Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_jax19","da_yone19","da_galio19","da_drmundo19","da_leona19","da_nunu19","da_zeri19","da_vi19","da_smeech19"]},
      {"id":"OC1_717655438","place":3,"time":"2026-12-16T22:34:28.433Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_illaoi19","da_braum19","da_kaisa19","da_swain19","da_draven19","da_twistedfate19","da_olaf19","da_locke19"]},
      {"id":"OC1_717600696","place":3,"time":"2026-12-16T04:58:57.552Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_jinx19","da_wukong19","da_leona19","da_ksante19","da_janna19","da_drmundo19","da_leesin19","da_alune19"]},
      {"id":"OC1_717597442","place":3,"time":"2026-12-16T04:17:17.359Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_kennen19","da_nasus19","da_seraphine19_indie","da_jax19","da_ksante19","da_leona19","da_bard19","da_yunara19","da_mel19"]},
      {"id":"OC1_717595319","place":6,"time":"2026-12-16T03:03:52.004Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_galio19","da_alistar19","da_pyke19","da_bard19","da_mel19","da_locke19","da_aurora19"]},
      {"id":"OC1_717593133","place":3,"time":"2026-12-16T02:28:43.000Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_ziggs19","da_galio19","da_swain19","da_kayle19","da_bard19","da_locke19","da_yorick19","da_twistedfate19","da_zeri19"]},
      {"id":"OC1_717588621","place":7,"time":"2026-12-16T01:30:35.046Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_jinx19","da_yuumi19","da_galio19","da_braum19","da_annie19","da_mel19","da_shyvana19"]},
      {"id":"OC1_717586344","place":5,"time":"2026-12-16T00:55:00.460Z","patch":"19.2","comp":"","units":["da_elise19","da_jinx19","da_xayah19","da_wukong19","da_shyvana19","da_jhin19","da_nasus19","da_missfortune19"]}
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
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "Kahdei#OCE2",
    "url": "https://tactics.tools/player/oce/Kahdei/OCE2",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":552,"source":"Tactics.tools","observed":"2026-12-17T03:25:41.836877+00:00"},
    "matches": [
      {"id":"OC1_717648310","place":5,"time":"2026-12-16T14:55:44.636Z","patch":"19.2","comp":"","units":["da_shyvana19","da_annie19","da_jinx19","da_pyke19","da_aurora19","da_gwen19","da_missfortune19","da_rell19","da_nunu19"]},
      {"id":"OC1_717645059","place":1,"time":"2026-12-16T14:06:25.533Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_shyvana19","da_jinx19","da_annie19","da_aurora19","da_gwen19","da_pyke19","da_missfortune19","da_nunu19","da_rakan19","da_nidalee19"]},
      {"id":"OC1_717642086","place":2,"time":"2026-12-16T13:19:37.509Z","patch":"19.2","comp":"","units":["da_swain19","da_varus19","da_olaf19","da_camille19","da_yorick19","da_locke19","da_viego19","da_mel19"]},
      {"id":"OC1_717639094","place":8,"time":"2026-12-16T12:42:14.205Z","patch":"19.2","comp":"","units":["da_sett19","da_ekko19","da_alune19","da_yasuo19","da_yone19","da_drmundo19","da_leona19","da_ksante19"]},
      {"id":"OC1_717635412","place":6,"time":"2026-12-16T12:10:50.178Z","patch":"19.2","comp":"","units":["da_ziggs19","da_lucian19","da_kobuko19","da_tristana19","da_lucian19","da_galio19","da_bard19","da_yuumi19"]},
      {"id":"OC1_717630366","place":1,"time":"2026-12-16T11:23:33.119Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_leona19","da_garen19","da_lucian19","da_ksante19","da_19_ahri","da_illaoi19","da_yuumi19","da_smeech19"]},
      {"id":"OC1_717623897","place":1,"time":"2026-12-16T10:30:38.768Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_wukong19","da_leesin19","da_janna19","da_galio19","da_nunu19","da_lucian19","da_illaoi19","da_alune19","da_yuumi19"]},
      {"id":"OC1_717620554","place":1,"time":"2026-12-16T09:43:39.185Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_samira19","da_thresh19","da_nasus19","da_galio19","da_lucian19","da_jhin19","da_vladimir19","da_twistedfate19","da_leona19","da_sona19"]},
      {"id":"OC1_717617029","place":1,"time":"2026-12-16T08:58:07.468Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_ekko19","da_gragas19","da_ksante19","da_aurora19"]},
      {"id":"OC1_717613072","place":1,"time":"2026-12-16T08:09:58.103Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_lillia19","da_lucian19","da_galio19","da_garen19","da_yuumi19","da_leona19","da_19_ahri","da_smeech19","da_sona19"]},
      {"id":"OC1_717608996","place":1,"time":"2026-12-16T07:21:24.149Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_kennen19","da_gragas19","da_qiyana19","da_evelynn19","da_ekko19","da_aurora19","da_leona19","da_lillia19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "Lupius#6349",
    "url": "https://tactics.tools/player/oce/Lupius/6349",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"MASTER","division":"I","points":78,"source":"Tactics.tools","observed":"2026-12-17T03:25:45.374350+00:00"},
    "matches": [
      {"id":"OC1_717620554","place":7,"time":"2026-12-16T09:43:39.185Z","patch":"19.2","comp":"","units":["da_olaf19","da_renekton19","da_twistedfate19","da_ashe19","da_pyke19","da_zac19","da_graves19","da_vayne19"]},
      {"id":"OC1_717614807","place":1,"time":"2026-12-16T08:56:59.505Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_wukong19","da_janna19","da_nunu19","da_zeri19","da_bard19","da_jax19","da_galio19","da_vi19","da_ekko19","da_rakan19"]},
      {"id":"OC1_717613072","place":2,"time":"2026-12-16T08:09:58.103Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_gnar19","da_vayne19","da_zac19","da_graves19","da_draven19","da_rakan19","da_yorick19","da_pyke19"]}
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
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "Numemons#5151",
    "url": "https://tactics.tools/player/oce/Numemons/5151",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":502,"source":"Tactics.tools","observed":"2026-12-17T03:25:41.892068+00:00"},
    "matches": [
      {"id":"OC1_717637810","place":5,"time":"2026-12-16T12:58:41.182Z","patch":"19.2","comp":"","units":["da_varus19","da_olaf19","da_vayne19","da_shyvana19","da_pyke19","da_locke19","da_swain19","da_twistedfate19"]},
      {"id":"OC1_717635412","place":4,"time":"2026-12-16T12:10:50.178Z","patch":"19.2","comp":"Graves · Zac","units":["da_illaoi19","da_renekton19","da_zac19","da_pyke19","da_taric19","da_graves19","da_yuumi19","da_syndra19","da_taliyah19","da_nidalee19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "oubo#tft",
    "url": "https://tactics.tools/player/oce/oubo/tft",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":656,"source":"Tactics.tools","observed":"2026-12-17T03:25:41.870013+00:00"},
    "matches": [
      {"id":"OC1_717658896","place":3,"time":"2026-12-17T01:58:26.089Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_kayle19","da_galio19","da_swain19","da_locke19","da_yorick19","da_smeech19","da_mel19"]},
      {"id":"OC1_717658512","place":2,"time":"2026-12-17T01:13:00.808Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_locke19","da_swain19","da_bard19","da_kayle19","da_galio19","da_yorick19","da_mel19","da_smeech19","da_rakan19"]},
      {"id":"OC1_717658155","place":4,"time":"2026-12-17T00:30:29.670Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_kennen19","da_qiyana19","da_gragas19","da_evelynn19","da_ekko19","da_ksante19","da_aurora19"]},
      {"id":"OC1_717635412","place":1,"time":"2026-12-16T12:10:50.178Z","patch":"19.2","comp":"","units":["da_neeko19","da_lillia19","da_evelynn19","da_seraphine19_indie","da_gragas19","da_ekko19","da_akalikda19"]},
      {"id":"OC1_717630366","place":4,"time":"2026-12-16T11:23:33.119Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_jax19","da_kennen19","da_seraphine19_indie","da_nasus19","da_ksante19","da_leona19","da_yunara19"]},
      {"id":"OC1_717623897","place":5,"time":"2026-12-16T10:30:38.768Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_elise19","da_annie19","da_jinx19","da_aurora19","da_shyvana19","da_leona19","da_tibbers19","da_gwen19"]},
      {"id":"OC1_717620554","place":2,"time":"2026-12-16T09:43:39.185Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_shyvana19","da_annie19","da_jinx19","da_mel19","da_yuumi19","da_galio19","da_braum19","da_nunu19","da_rakan19"]},
      {"id":"OC1_717609069","place":8,"time":"2026-12-16T07:11:48.527Z","patch":"19.2","comp":"","units":["da_illaoi19","da_galio19","da_19_ahri","da_ksante19","da_yuumi19","da_leona19","da_lucian19","da_nidalee19"]},
      {"id":"OC1_717605285","place":4,"time":"2026-12-16T06:28:13.573Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_swain19","da_bard19","da_kayle19","da_mel19","da_galio19","da_yorick19","da_locke19","da_twistedfate19"]},
      {"id":"OC1_717603258","place":2,"time":"2026-12-16T05:36:30.728Z","patch":"19.2","comp":"","units":["da_gnar19","da_olaf19","da_draven19","da_yorick19","da_vayne19","da_zac19","da_pyke19","da_braum19","da_rakan19"]},
      {"id":"OC1_717600696","place":7,"time":"2026-12-16T04:58:57.552Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_alune19","da_garen19","da_yone19","da_leona19","da_viego19","da_ksante19","da_19_ahri"]},
      {"id":"OC1_717597442","place":4,"time":"2026-12-16T04:17:17.359Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_elise19","da_nunu19","da_garen19","da_jinx19","da_galio19","da_missfortune19","da_shyvana19","da_nidalee19"]}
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
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "RKMaster#OC",
    "url": "https://op.gg/tft/summoners/oce/RKMaster-OC",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"MASTER","division":"I","points":20,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:24:38.277Z"},
    "matches": [
      {"id":"OC1_717600696","place":2,"time":"2026-12-16T04:23:15.451Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_swain19","da_kayle19","da_mel19","da_galio19","da_locke19","da_yorick19","da_rakan19"]},
      {"id":"OC1_717595319","place":4,"time":"2026-12-16T02:26:49.377Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_swain19","da_ziggs19","da_bard19","da_olaf19","da_kayle19","da_yorick19","da_locke19","da_galio19","da_rell19"]},
      {"id":"OC1_717593133","time":"2026-12-16T01:50:27.749Z","place":4,"comp":"Kayle · Yorick Jazz","units":["da_bard19","da_galio19","da_kayle19","da_locke19","da_olaf19","da_rell19","da_swain19","da_yorick19","da_zeri19"]},
      {"id":"OC1_717586845","place":3,"time":"2026-12-16T01:13:19.134Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_ziggs19","da_olaf19","da_galio19","da_swain19","da_kayle19","da_bard19","da_yorick19","da_locke19","da_zeri19","da_twistedfate19"]},
      {"id":"OC1_717588376","place":2,"time":"2026-12-16T00:25:08.677Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_locke19","da_bard19","da_alistar19","da_swain19","da_mel19","da_yorick19","da_olaf19","da_kayle19"]},
      {"id":"OC1_717588113","place":7,"time":"2026-12-15T23:50:17.051Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_galio19","da_aurora19","da_elise19","da_jinx19","da_graves19","da_lucian19","da_shyvana19","da_renekton19"]},
      {"id":"OC1_717583895","place":5,"time":"2026-12-15T23:11:17.236Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_gnar19","da_olaf19","da_braum19","da_vayne19","da_draven19","da_zac19","da_twistedfate19","da_yorick19","da_pyke19"]},
      {"id":"OC1_717584595","place":4,"time":"2026-12-15T22:26:15.980Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_vayne19","da_graves19","da_zac19","da_pyke19","da_yorick19","da_twistedfate19","da_rell19"]},
      {"id":"OC1_717581477","place":3,"time":"2026-12-15T21:46:53.420Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_draven19","da_gnar19","da_olaf19","da_braum19","da_vayne19","da_zac19","da_yorick19","da_twistedfate19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "ROB Jokersam#6220",
    "url": "https://tactics.tools/player/oce/ROB%20Jokersam/6220",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":285,"source":"Tactics.tools","observed":"2026-12-17T03:25:43.860533+00:00"},
    "matches": [
      {"id":"OC1_717588621","place":4,"time":"2026-12-16T01:30:35.046Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_alune19","da_yone19","da_nunu19","da_ksante19","da_leona19","da_aphelios19","da_drmundo19"]},
      {"id":"OC1_717586344","place":6,"time":"2026-12-16T00:55:00.460Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_graves19","da_olaf19","da_zac19","da_vayne19","da_pyke19","da_yorick19"]}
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
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "tabi#mad",
    "url": "https://tactics.tools/player/oce/tabi/mad",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"MASTER","division":"I","points":44,"source":"Tactics.tools","observed":"2026-12-17T03:25:45.611106+00:00"},
    "matches": [
      {"id":"OC1_717664082","place":7,"time":"2026-12-17T02:49:53.362Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_lux19","da_lillia19","da_qiyana19","da_ekko19","da_gragas19","da_evelynn19","da_kennen19"]},
      {"id":"OC1_717658896","place":2,"time":"2026-12-17T01:58:26.089Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_leona19","da_ksante19","da_alune19","da_19_ahri","da_garen19","da_yone19","da_baronnashor19"]},
      {"id":"OC1_717658512","place":3,"time":"2026-12-17T01:13:00.808Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_seraphine19_indie","da_nasus19","da_ksante19","da_lillia19","da_leona19","da_rell19","da_vi19"]},
      {"id":"OC1_717650656","place":5,"time":"2026-12-16T17:08:23.231Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_galio19","da_yuumi19","da_ksante19","da_19_ahri","da_lucian19","da_garen19","da_leona19"]},
      {"id":"OC1_717651252","place":2,"time":"2026-12-16T16:29:21.884Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_braum19","da_draven19","da_kaisa19","da_vayne19","da_twistedfate19","da_olaf19"]},
      {"id":"OC1_717648866","place":2,"time":"2026-12-16T15:50:29.668Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_yorick19","da_kaisa19","da_twistedfate19","da_vi19"]},
      {"id":"OC1_717647613","place":6,"time":"2026-12-16T15:15:26.592Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_illaoi19","da_xayah19","da_wukong19","da_lucian19","da_yuumi19","da_janna19","da_galio19","da_leesin19"]},
      {"id":"OC1_717646416","place":5,"time":"2026-12-16T14:38:58.706Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_ezreal19","da_yone19","da_aphelios19","da_sett19","da_ksante19","da_alune19","da_leona19","da_drmundo19"]},
      {"id":"OC1_717645059","place":5,"time":"2026-12-16T14:06:25.533Z","patch":"19.2","comp":"","units":["da_malzahar19","da_ksante19","da_leona19","da_alune19","da_19_ahri","da_rell19","da_aphelios19","da_baronnashor19"]},
      {"id":"OC1_717641571","place":7,"time":"2026-12-16T13:38:45.314Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_alune19","da_ksante19","da_kayn19","da_drmundo19","da_leona19","da_yone19","da_aphelios19","da_nidalee19","da_garen19"]},
      {"id":"OC1_717638842","place":7,"time":"2026-12-16T13:06:26.739Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_teemo19"]},
      {"id":"OC1_717631353","place":1,"time":"2026-12-16T11:28:14.859Z","patch":"19.2","comp":"","units":["da_lucian19","da_shyvana19","da_jinx19","da_ezreal19","da_mel19","da_swain19","da_smeech19","da_sona19","da_leona19","da_zeri19"]},
      {"id":"OC1_717623897","place":3,"time":"2026-12-16T10:30:38.768Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_gnar19","da_vayne19","da_twistedfate19","da_olaf19","da_braum19","da_yorick19","da_zac19","da_draven19","da_rell19","da_sona19"]},
      {"id":"OC1_717622073","place":6,"time":"2026-12-16T09:50:46.796Z","patch":"19.2","comp":"","units":["da_neeko19","da_lillia19","da_gragas19","da_seraphine19_indie","da_evelynn19","da_akalikda19","da_ekko19"]},
      {"id":"OC1_717620104","place":2,"time":"2026-12-16T09:14:03.954Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_viego19","da_katarina19","da_briar19","da_yasuo19","da_amumu19","da_rell19","da_pyke19","da_syndra19","da_yone19"]},
      {"id":"OC1_717614318","place":7,"time":"2026-12-16T08:33:12.397Z","patch":"19.2","comp":"","units":["da_lux19","da_annie19","da_tibbers19","da_jinx19","da_missfortune19","da_gwen19","da_shyvana19","da_nunu19"]},
      {"id":"OC1_717612398","place":1,"time":"2026-12-16T07:48:24.811Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_galio19","da_alistar19","da_pyke19","da_locke19","da_bard19","da_aurora19","da_mel19","da_rell19"]},
      {"id":"OC1_717609069","place":3,"time":"2026-12-16T07:11:48.527Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_annie19","da_galio19","da_jinx19","da_yuumi19","da_braum19","da_shyvana19","da_mel19"]},
      {"id":"OC1_717607177","place":6,"time":"2026-12-16T06:35:34.208Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_elise19","da_tibbers19","da_jinx19","da_gwen19","da_ekko19","da_shyvana19","da_briar19","da_missfortune19"]},
      {"id":"OC1_717604600","place":6,"time":"2026-12-16T05:59:06.401Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_swain19","da_alune19","da_mel19","da_garen19","da_malzahar19","da_leona19","da_rell19","da_drmundo19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "vendettie#nana",
    "url": "https://tactics.tools/player/oce/vendettie/nana",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"MASTER","division":"I","points":61,"source":"Tactics.tools","observed":"2026-12-17T03:25:45.675876+00:00"},
    "matches": [
      {"id":"OC1_717646416","place":4,"time":"2026-12-16T14:38:58.706Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_annie19","da_jinx19","da_mel19","da_yuumi19","da_shyvana19","da_galio19","da_braum19"]},
      {"id":"OC1_717645059","place":3,"time":"2026-12-16T14:06:25.533Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_kayle19","da_yorick19","da_locke19","da_mel19","da_galio19","da_swain19","da_rell19"]},
      {"id":"OC1_717642364","place":8,"time":"2026-12-16T13:34:20.327Z","patch":"19.2","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_lulu19","da_swain19","da_jax19","da_zeri19","da_teemo19","da_vi19","da_garen19"]},
      {"id":"OC1_717637810","place":7,"time":"2026-12-16T12:58:41.182Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_kennen19","da_yasuo19","da_ekko19","da_missfortune19","da_amumu19","da_yone19"]},
      {"id":"OC1_717636443","place":2,"time":"2026-12-16T12:21:52.266Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_leona19","da_alune19","da_viego19","da_yone19","da_garen19","da_19_ahri","da_nidalee19","da_malzahar19"]},
      {"id":"OC1_717629932","place":2,"time":"2026-12-16T11:40:46.451Z","patch":"19.2","comp":"","units":["da_olaf19","da_braum19","da_vayne19","da_zac19","da_yorick19","da_twistedfate19","da_draven19","da_vi19","da_jax19"]},
      {"id":"OC1_717628612","place":5,"time":"2026-12-16T11:03:46.076Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_renataglasc19","da_jhin19","da_thresh19","da_ksante19","da_mel19","da_galio19","da_vladimir19","da_lucian19"]},
      {"id":"OC1_717623640","place":1,"time":"2026-12-16T10:23:31.404Z","patch":"19.2","comp":"","units":["da_gragas19","da_qiyana19","da_evelynn19","da_ksante19","da_ekko19","da_graves19","da_pyke19","da_akali_truedamage19","da_leona19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "Xaldin#135",
    "url": "https://tactics.tools/player/oce/Xaldin/135",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":378,"source":"Tactics.tools","observed":"2026-12-17T03:25:43.791969+00:00"},
    "matches": [
      {"id":"OC1_717643944","place":4,"time":"2026-12-16T14:23:06.344Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_nasus19","da_jax19","da_kennen19","da_seraphine19_indie","da_ksante19","da_leona19"]},
      {"id":"OC1_717641571","place":1,"time":"2026-12-16T13:38:45.314Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_jax19","da_seraphine19_indie","da_ksante19","da_nasus19","da_leona19","da_vi19","da_leona19","da_zeri19"]},
      {"id":"OC1_717637810","place":4,"time":"2026-12-16T12:58:41.182Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_kaisa19","da_gnar19","da_vayne19","da_draven19","da_braum19","da_gragas19","da_illaoi19"]},
      {"id":"OC1_717629932","place":1,"time":"2026-12-16T11:40:46.451Z","patch":"19.2","comp":"","units":["da_xayah19","da_wukong19","da_janna19","da_drmundo19","da_leesin19","da_missfortune19","da_ksante19","da_leona19","da_rakan19"]},
      {"id":"OC1_717628612","place":2,"time":"2026-12-16T11:03:46.076Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_yuumi19","da_annie19","da_jinx19","da_galio19","da_mel19","da_braum19","da_shyvana19","da_rell19"]},
      {"id":"OC1_717624401","place":1,"time":"2026-12-16T10:15:54.760Z","patch":"19.2","comp":"","units":["da_olaf19","da_karthus19","da_gragas19","da_seraphine19_indie","da_annie19","da_yorick19","da_vi19","da_zeri19","da_rell19"]},
      {"id":"OC1_717620554","place":4,"time":"2026-12-16T09:43:39.185Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_viego19","da_amumu19","da_briar19","da_yasuo19","da_camille19","da_kayn19","da_yone19"]},
      {"id":"OC1_717613725","place":4,"time":"2026-12-16T08:47:02.560Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_olaf19","da_annie19","da_karthus19","da_mel19","da_kayle19","da_locke19","da_mordekaiser19","da_yorick19"]},
      {"id":"OC1_717613072","place":7,"time":"2026-12-16T08:09:58.103Z","patch":"19.2","comp":"","units":["da_elise19","da_annie19","da_aurora19","da_jinx19","da_tibbers19","da_rell19","da_shyvana19","da_gwen19","da_leona19"]},
      {"id":"OC1_717605285","place":5,"time":"2026-12-16T06:28:13.573Z","patch":"19.2","comp":"","units":["da_rell19","da_galio19","da_ksante19","da_nunu19","da_zeri19","da_bard19","da_smeech19","da_drmundo19","da_leona19"]},
      {"id":"OC1_717603258","place":5,"time":"2026-12-16T05:36:30.728Z","patch":"19.2","comp":"","units":["da_taric19","da_zeri19","da_ashe19","da_taliyah19","da_renekton19","da_zac19","da_yuumi19","da_graves19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "OCE",
    "player": "Xue#OC",
    "url": "https://tactics.tools/player/oce/Xue/OC",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":412,"source":"Tactics.tools","observed":"2026-12-17T03:25:43.767988+00:00"},
    "matches": [
      {"id":"OC1_717658512","place":5,"time":"2026-12-17T01:13:00.808Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_ksante19","da_19_ahri","da_illaoi19","da_garen19","da_yuumi19","da_galio19","da_lucian19","da_leona19","da_smeech19"]},
      {"id":"OC1_717658155","place":3,"time":"2026-12-17T00:30:29.670Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_aurora19","da_alistar19","da_swain19","da_locke19","da_pyke19","da_bard19","da_mel19","da_galio19"]},
      {"id":"OC1_717646416","place":2,"time":"2026-12-16T14:38:58.706Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_pyke19","da_galio19","da_bard19","da_locke19","da_mel19","da_swain19","da_aurora19","da_rell19"]},
      {"id":"OC1_717645059","place":6,"time":"2026-12-16T14:06:25.533Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_galio19","da_lucian19","da_19_ahri","da_leona19","da_garen19","da_yuumi19","da_ksante19","da_drmundo19"]},
      {"id":"OC1_717642086","place":3,"time":"2026-12-16T13:19:37.509Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_jhin19","da_lucian19","da_ksante19","da_vladimir19","da_mel19","da_galio19"]},
      {"id":"OC1_717639094","place":7,"time":"2026-12-16T12:42:14.205Z","patch":"19.2","comp":"","units":["da_ziggs19","da_illaoi19","da_ashe19","da_syndra19","da_renekton19","da_lulu19"]},
      {"id":"OC1_717635412","place":7,"time":"2026-12-16T12:10:50.178Z","patch":"19.2","comp":"","units":["da_yuumi19","da_mel19","da_annie19","da_jinx19","da_braum19","da_galio19","da_bard19","da_illaoi19"]},
      {"id":"OC1_717630366","place":3,"time":"2026-12-16T11:23:33.119Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_olaf19","da_kayle19","da_swain19","da_viego19","da_yorick19","da_karthus19","da_locke19","da_mordekaiser19"]},
      {"id":"OC1_717623897","place":4,"time":"2026-12-16T10:30:38.768Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_gnar19","da_graves19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_twistedfate19"]},
      {"id":"OC1_717620554","place":6,"time":"2026-12-16T09:43:39.185Z","patch":"19.2","comp":"","units":["da_olaf19","da_gnar19","da_camille19","da_varus19","da_vayne19","da_yorick19","da_pyke19","da_locke19"]},
      {"id":"OC1_717617029","place":3,"time":"2026-12-16T08:58:07.468Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_ksante19","da_alune19","da_sett19","da_19_ahri","da_swain19","da_garen19","da_leona19"]},
      {"id":"OC1_717614318","place":8,"time":"2026-12-16T08:33:12.397Z","patch":"19.2","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_seraphine19_indie","da_swain19","da_kobuko19","da_lulu19","da_nunu19","da_elise19"]},
      {"id":"OC1_717612458","place":8,"time":"2026-12-16T07:52:12.913Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_gnar19","da_olaf19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19"]},
      {"id":"OC1_717609069","place":4,"time":"2026-12-16T07:11:48.527Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"OC1_717605285","place":3,"time":"2026-12-16T06:28:13.573Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_kennen19","da_lillia19","da_jax19","da_seraphine19_indie","da_nasus19","da_ksante19","da_leona19","da_zeri19"]},
      {"id":"OC1_717603258","place":3,"time":"2026-12-16T05:36:30.728Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_gnar19","da_olaf19","da_graves19","da_vayne19","da_zac19","da_yorick19","da_pyke19","da_twistedfate19","da_draven19"]},
      {"id":"OC1_717597664","place":1,"time":"2026-12-16T04:36:59.995Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_seraphine19_indie","da_lillia19","da_nasus19","da_ksante19","da_mel19","da_vi19","da_ziggs19"]},
      {"id":"OC1_717596632","place":3,"time":"2026-12-16T03:33:35.337Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_olaf19","da_kayle19","da_nidalee19","da_swain19","da_yorick19","da_viego19","da_locke19","da_karthus19","da_mordekaiser19","da_rakan19"]},
      {"id":"OC1_717594140","place":1,"time":"2026-12-16T02:39:34.390Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_bard19","da_swain19","da_kayle19","da_yorick19","da_mel19","da_locke19","da_olaf19","da_lucian19","da_rakan19"]},
      {"id":"OC1_717588503","time":"2026-12-16T00:41:36.039Z","place":7,"comp":"Seraphine · K/DA","units":["da_akalikda19","da_evelynn19","da_gragas19","da_lillia19","da_neeko19","da_seraphine19_indie"]},
      {"id":"OC1_717588113","place":2,"time":"2026-12-16T00:28:02.581Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_galio19","da_pyke19","da_alistar19","da_bard19","da_mel19","da_aurora19","da_locke19","da_aurora19"]},
      {"id":"OC1_717583895","place":4,"time":"2026-12-15T23:48:42.175Z","patch":"19.2","comp":"","units":["da_malzahar19","da_ksante19","da_alune19","da_19_ahri","da_leona19","da_nidalee19","da_yone19","da_drmundo19","da_renekton19"]}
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
    "player": "DotaAvgPlayer#RU1",
    "url": "https://op.gg/tft/summoners/ru/DotaAvgPlayer-RU1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"I","points":32,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:22.586Z"},
    "matches": [
      {"id":"RU_576071585","place":4,"time":"2026-12-17T02:20:09.634Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_garen19","da_ksante19","da_alune19","da_leona19","da_19_ahri","da_yone19","da_malzahar19","da_drmundo19"]},
      {"id":"RU_576068413","place":1,"time":"2026-12-17T01:26:54.086Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_kaisa19","da_illaoi19","da_olaf19","da_draven19","da_swain19","da_braum19","da_vayne19","da_rell19"]},
      {"id":"RU_576070140","place":2,"time":"2026-12-17T00:25:58.857Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_swain19","da_alistar19","da_galio19","da_pyke19","da_mel19","da_locke19","da_aurora19","da_nunu19"]},
      {"id":"RU_576066666","place":1,"time":"2026-12-16T23:08:35.704Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_lulu19","da_tristana19","da_seraphine19_indie","da_swain19","da_teemo19","da_nidalee19","da_rell19"]},
      {"id":"RU_576010622","place":1,"time":"2026-12-16T05:16:23.558Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_locke19","da_bard19","da_swain19","da_galio19","da_mel19","da_kayle19","da_yorick19","da_olaf19","da_zeri19"]},
      {"id":"RU_576010396","place":2,"time":"2026-12-16T04:06:42.306Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_jhin19","da_lucian19","da_thresh19","da_vladimir19","da_mel19","da_ksante19","da_missfortune19"]},
      {"id":"RU_576011275","place":2,"time":"2026-12-16T03:27:21.236Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_galio19","da_xayah19","da_wukong19","da_leesin19","da_janna19","da_rell19","da_rell19","da_rell19","da_rell19"]},
      {"id":"RU_575997889","place":7,"time":"2026-12-15T22:22:21.120Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_jax19","da_nasus19","da_kennen19","da_seraphine19_indie","da_ksante19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "RU",
    "player": "linyun#2165",
    "url": "https://op.gg/tft/summoners/ru/linyun-2165",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"I","points":0,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:26.536Z"},
    "matches": [
      {"id":"RU_576071585","place":8,"time":"2026-12-17T02:20:09.634Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_gragas19","da_evelynn19","da_ekko19","da_kennen19"]},
      {"id":"RU_576070407","place":4,"time":"2026-12-17T01:31:50.798Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_lucian19","da_jinx19","da_galio19","da_annie19","da_yuumi19","da_braum19","da_rell19","da_shyvana19","da_smeech19"]},
      {"id":"RU_576070140","place":7,"time":"2026-12-17T00:25:58.857Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_ziggs19","da_swain19","da_locke19","da_kayle19","da_olaf19","da_yorick19","da_bard19","da_galio19"]},
      {"id":"RU_576064977","place":2,"time":"2026-12-16T23:49:06.415Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_garen19","da_teemo19","da_nidalee19"]},
      {"id":"RU_576065243","place":2,"time":"2026-12-16T22:21:10.545Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_bard19","da_jax19","da_rell19","da_nunu19","da_leona19","da_vi19","da_zeri19","da_drmundo19","da_galio19"]},
      {"id":"RU_576061681","place":1,"time":"2026-12-16T21:35:09.202Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_graves19","da_vayne19","da_zac19","da_pyke19","da_twistedfate19","da_yorick19","da_gnar19","da_rell19"]},
      {"id":"RU_576056780","place":2,"time":"2026-12-16T20:38:18.806Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_pyke19","da_yorick19","da_zac19","da_graves19","da_twistedfate19","da_rell19","da_rakan19"]},
      {"id":"RU_576055919","place":4,"time":"2026-12-16T19:55:23.536Z","patch":"19.2","comp":"","units":["da_olaf19","da_karthus19","da_viego19","da_kayle19","da_mordekaiser19","da_garen19","da_mel19","da_yorick19","da_yone19"]}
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
    "verifiedPatch": "19.2",
    "region": "RU",
    "player": "ruby 桜#777",
    "url": "https://op.gg/tft/summoners/ru/ruby%20%E6%A1%9C-777",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"I","points":1,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:31.060Z"},
    "matches": [
      {"id":"RU_576068518","place":1,"time":"2026-12-17T01:55:36.844Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_galio19","da_swain19","da_kayle19","da_yorick19","da_bard19","da_locke19","da_mel19","da_rell19"]},
      {"id":"RU_576070263","place":2,"time":"2026-12-17T00:53:48.740Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_kaisa19","da_olaf19","da_ekko19","da_braum19","da_draven19","da_yorick19","da_twistedfate19","da_zac19","da_vi19","da_vayne19"]},
      {"id":"RU_576064977","place":1,"time":"2026-12-16T23:49:06.415Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_taric19","da_illaoi19","da_renekton19","da_graves19","da_zac19","da_pyke19","da_yuumi19","da_syndra19","da_taliyah19"]},
      {"id":"RU_576066666","place":3,"time":"2026-12-16T23:08:35.704Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_elise19","da_annie19","da_tibbers19","da_jinx19","da_xayah19","da_aurora19","da_shyvana19","da_gwen19","da_leesin19","da_wukong19"]},
      {"id":"RU_576060965","place":2,"time":"2026-12-16T21:52:39.854Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_lillia19","da_nasus19","da_kennen19","da_seraphine19_indie","da_ksante19","da_vi19","da_renataglasc19"]},
      {"id":"RU_576056780","place":3,"time":"2026-12-16T20:38:18.806Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_draven19","da_kaisa19","da_ekko19","da_annie19","da_braum19","da_twistedfate19","da_vayne19","da_yorick19"]},
      {"id":"RU_576028908","place":2,"time":"2026-12-16T14:47:15.605Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_lulu19","da_ashe19","da_annie19","da_syndra19","da_taric19","da_vi19","da_zac19","da_taliyah19"]}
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
    "player": "AXM Maha#TFT",
    "url": "https://tactics.tools/player/sg/AXM%20Maha/TFT",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1164,"source":"Tactics.tools","observed":"2026-12-17T03:25:45.518349+00:00"},
    "matches": [
      {"id":"SG2_190194200","place":2,"time":"2026-12-16T21:27:26.079Z","patch":"19.2","comp":"","units":["da_smeech19"]},
      {"id":"SG2_190193001","place":1,"time":"2026-12-16T20:37:40.101Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_galio19","da_kayle19","da_yorick19","da_mel19","da_swain19","da_locke19","da_zeri19"]},
      {"id":"SG2_190187875","place":8,"time":"2026-12-16T20:05:34.934Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_zac19","da_vayne19","da_pyke19","da_twistedfate19","da_yorick19","da_graves19"]},
      {"id":"SG2_190185614","place":4,"time":"2026-12-16T19:27:13.365Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_galio19","da_jinx19","da_wukong19","da_janna19","da_lucian19","da_nunu19","da_senna19"]},
      {"id":"SG2_190183198","place":6,"time":"2026-12-16T18:51:02.702Z","patch":"19.2","comp":"","units":["da_leona19","da_mel19","da_ksante19","da_19_ahri","da_galio19","da_garen19","da_drmundo19","da_swain19"]},
      {"id":"SG2_190176880","place":5,"time":"2026-12-16T18:14:12.321Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_leona19","da_alune19","da_ksante19","da_garen19","da_nidalee19","da_drmundo19","da_yone19","da_lux19"]},
      {"id":"SG2_190172015","place":4,"time":"2026-12-16T17:26:39.284Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_malzahar19","da_alune19","da_19_ahri","da_garen19","da_leona19","da_nidalee19","da_yone19","da_rakan19"]},
      {"id":"SG2_190117950","place":1,"time":"2026-12-16T13:18:02.763Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_garen19","da_ksante19","da_19_ahri","da_alune19","da_drmundo19","da_leona19","da_nidalee19","da_syndra19"]},
      {"id":"SG2_190111894","place":6,"time":"2026-12-16T12:38:05.473Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_galio19","da_swain19","da_bard19","da_kayle19","da_mel19","da_yorick19","da_locke19"]},
      {"id":"SG2_190108136","place":2,"time":"2026-12-16T11:51:58.127Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_vayne19","da_olaf19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_rakan19"]},
      {"id":"SG2_190100349","place":3,"time":"2026-12-16T10:58:19.145Z","patch":"19.2","comp":"","units":["da_lillia19","da_gragas19","da_neeko19","da_seraphine19_indie","da_evelynn19","da_ekko19","da_akalikda19","da_leona19","da_drmundo19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "AXM Pai#AXM",
    "url": "https://tactics.tools/player/sg/AXM%20Pai/AXM",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1115,"source":"Tactics.tools","observed":"2026-12-17T03:25:47.238772+00:00"},
    "matches": [
      {"id":"SG2_190205556","place":1,"time":"2026-12-17T02:25:44.991Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_lillia19","da_nasus19","da_seraphine19_indie","da_ksante19","da_tibbers19","da_vladimir19","da_vi19","da_leona19","da_rell19"]},
      {"id":"SG2_190176880","place":2,"time":"2026-12-16T18:14:12.321Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_twistedfate19","da_yorick19"]},
      {"id":"SG2_190172312","place":2,"time":"2026-12-16T17:32:27.017Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_teemo19","da_garen19","da_bard19"]},
      {"id":"SG2_190167046","place":3,"time":"2026-12-16T16:58:24.544Z","patch":"19.2","comp":"","units":["da_neeko19","da_gragas19","da_lillia19","da_seraphine19_indie","da_ekko19","da_evelynn19","da_leona19","da_akalikda19","da_ksante19"]},
      {"id":"SG2_190158349","place":6,"time":"2026-12-16T16:21:50.756Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_lucian19","da_jinx19","da_yuumi19","da_braum19","da_mel19","da_galio19","da_shyvana19","da_nunu19"]},
      {"id":"SG2_190059094","time":"2026-12-16T04:59:17.542Z","place":1,"comp":"Xayah · Ngộ Không Jazz","compId":"academy-xayah-flex","units":["da_xayah19","da_missfortune19","da_galio19","da_jinx19","da_wukong19","da_lucian19","da_drmundo19","da_nunu19","da_rell19"]},
      {"id":"SG2_190045457","place":4,"time":"2026-12-16T03:06:23.347Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_olaf19","da_vayne19","da_pyke19","da_zac19","da_yorick19","da_graves19"]},
      {"id":"SG2_190039477","time":"2026-12-16T01:30:43.377Z","place":2,"comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_locke19","da_kayle19","da_galio19","da_swain19","da_mel19","da_yorick19","da_rell19","da_sona19"]},
      {"id":"SG2_190034818","place":1,"time":"2026-12-16T01:15:03.014Z","patch":"19.2","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_teemo19","da_garen19"]}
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
    "player": "Fer#41fer",
    "url": "https://tactics.tools/player/sg/Fer/41fer",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1012,"source":"Tactics.tools","observed":"2026-12-17T03:25:47.419813+00:00"},
    "matches": [
      {"id":"SG2_190199734","place":6,"time":"2026-12-17T00:37:26.584Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_yuumi19","da_garen19","da_19_ahri","da_illaoi19","da_ksante19","da_lucian19","da_leona19"]},
      {"id":"SG2_190197969","place":4,"time":"2026-12-16T23:55:09.485Z","patch":"19.2","comp":"","units":["da_jax19","da_leona19","da_garen19","da_nunu19","da_nidalee19","da_drmundo19","da_vi19","da_swain19","da_twistedfate19"]},
      {"id":"SG2_190198090","place":4,"time":"2026-12-16T23:00:32.851Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_leona19","da_19_ahri","da_yuumi19","da_galio19","da_illaoi19","da_garen19","da_ksante19","da_lucian19","da_smeech19"]},
      {"id":"SG2_190197117","place":1,"time":"2026-12-16T22:13:36.726Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_seraphine19_indie","da_jax19","da_nasus19","da_mel19","da_vladimir19","da_leona19","da_rell19","da_vi19","da_zeri19"]},
      {"id":"SG2_190194200","place":4,"time":"2026-12-16T21:27:26.079Z","patch":"19.2","comp":"","units":["da_ksante19","da_leona19","da_mel19","da_swain19","da_19_ahri","da_garen19","da_galio19"]},
      {"id":"SG2_190193001","place":5,"time":"2026-12-16T20:37:40.101Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_mel19","da_alistar19","da_pyke19","da_bard19","da_galio19","da_aurora19","da_swain19","da_locke19","da_rell19"]},
      {"id":"SG2_190188381","place":1,"time":"2026-12-16T19:51:58.718Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_vayne19","da_taric19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_twistedfate19","da_gnar19"]},
      {"id":"SG2_190182882","place":7,"time":"2026-12-16T19:14:56.617Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_kennen19","da_senna19","da_amumu19","da_ksante19","da_akali_truedamage19","da_ekko19","da_qiyana19"]},
      {"id":"SG2_190181438","place":8,"time":"2026-12-16T18:38:00.227Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_alistar19","da_pyke19","da_galio19","da_aurora19","da_locke19","da_swain19","da_mel19","da_graves19"]},
      {"id":"SG2_190173680","place":1,"time":"2026-12-16T17:48:27.400Z","patch":"19.2","comp":"","units":["da_ksante19","da_19_ahri","da_mel19","da_leona19","da_swain19","da_galio19","da_garen19","da_nidalee19","da_drmundo19","da_smeech19"]},
      {"id":"SG2_190167046","place":2,"time":"2026-12-16T16:58:24.544Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_alistar19","da_galio19","da_pyke19","da_swain19","da_aurora19","da_locke19","da_mel19","da_aurora19"]},
      {"id":"SG2_190158349","place":7,"time":"2026-12-16T16:21:50.756Z","patch":"19.2","comp":"","units":["da_garen19","da_kayn19","da_leona19","da_yasuo19","da_yone19","da_viego19","da_ksante19","da_rell19"]},
      {"id":"SG2_190148658","place":1,"time":"2026-12-16T15:40:43.738Z","patch":"19.2","comp":"","units":["da_ksante19","da_xayah19","da_garen19","da_wukong19","da_leona19","da_leesin19","da_janna19","da_drmundo19","da_missfortune19","da_19_ahri","da_malzahar19","da_19_ahri"]},
      {"id":"SG2_190139377","place":1,"time":"2026-12-16T14:55:33.499Z","patch":"19.2","comp":"","units":["da_galio19","da_zeri19","da_bard19","da_garen19","da_smeech19","da_nidalee19","da_viego19","da_rakan19","da_19_ahri","da_mel19"]},
      {"id":"SG2_190129961","place":6,"time":"2026-12-16T14:19:17.165Z","patch":"19.2","comp":"","units":["da_galio19","da_thresh19","da_nidalee19","da_renataglasc19","da_yone19","da_yasuo19","da_smeech19","da_garen19","da_vi19"]},
      {"id":"SG2_190122321","place":7,"time":"2026-12-16T13:36:16.488Z","patch":"19.2","comp":"","units":["da_tibbers19","da_jinx19","da_shyvana19","da_aurora19","da_gwen19","da_missfortune19","da_ksante19","da_galio19"]},
      {"id":"SG2_190117640","place":8,"time":"2026-12-16T13:11:19.556Z","patch":"19.2","comp":"","units":["da_galio19","da_yuumi19","da_lucian19","da_illaoi19","da_19_ahri","da_leona19","da_ksante19","da_garen19"]},
      {"id":"SG2_190110575","place":5,"time":"2026-12-16T12:27:23.176Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_19_ahri","da_lucian19","da_garen19","da_illaoi19","da_ksante19","da_yuumi19","da_nidalee19","da_leona19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "Freyr#1or8",
    "url": "https://tactics.tools/player/sg/Freyr/1or8",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":723,"source":"Tactics.tools","observed":"2026-12-17T03:25:47.532348+00:00"},
    "matches": [
      {"id":"SG2_190068319","place":4,"time":"2026-12-16T07:02:54.360Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_mel19","da_lucian19","da_galio19","da_xayah19","da_annie19","da_wukong19","da_leesin19","da_smeech19","da_janna19","da_vi19","da_shyvana19"]},
      {"id":"SG2_190062271","place":5,"time":"2026-12-16T06:18:21.324Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_lulu19","da_seraphine19_indie","da_tristana19","da_swain19","da_teemo19","da_garen19"]},
      {"id":"SG2_190059094","place":4,"time":"2026-12-16T05:39:28.109Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_elise19","da_annie19","da_jinx19","da_gwen19","da_missfortune19","da_shyvana19","da_vi19","da_rell19","da_tibbers19"]}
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
    "url": "https://tactics.tools/player/sg/hrr/ipw",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":556,"source":"Tactics.tools","observed":"2026-12-17T03:25:47.499311+00:00"},
    "matches": [
      {"id":"SG2_190187875","place":3,"time":"2026-12-16T20:05:34.934Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_gragas19","da_evelynn19","da_ksante19","da_ekko19","da_kennen19","da_graves19","da_aurora19"]},
      {"id":"SG2_190185614","place":1,"time":"2026-12-16T19:27:13.365Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_braum19","da_olaf19","da_kaisa19","da_illaoi19","da_swain19","da_vayne19"]},
      {"id":"SG2_190181438","place":1,"time":"2026-12-16T18:38:00.227Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_alistar19","da_pyke19","da_alistar19","da_aurora19","da_swain19","da_locke19","da_bard19","da_aurora19"]},
      {"id":"SG2_190176880","place":8,"time":"2026-12-16T18:14:12.321Z","patch":"19.2","comp":"","units":["da_illaoi19","da_draven19","da_olaf19","da_braum19","da_kaisa19","da_swain19","da_vayne19"]},
      {"id":"SG2_190173411","place":4,"time":"2026-12-16T17:39:47.976Z","patch":"19.2","comp":"Malzahar · Amumu Phi Thường","compId":"malzahar-reroll-3","units":["da_ekko19","da_malzahar19","da_neeko19","da_amumu19","da_lux19","da_alune19","da_braum19"]},
      {"id":"SG2_190167046","place":1,"time":"2026-12-16T16:58:24.544Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_kaisa19","da_braum19","da_draven19","da_illaoi19","da_swain19","da_vayne19","da_twistedfate19","da_nunu19","da_rell19"]},
      {"id":"SG2_190158349","place":8,"time":"2026-12-16T16:21:50.756Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_olaf19","da_kayle19","da_mel19","da_locke19","da_yorick19","da_galio19","da_swain19"]},
      {"id":"SG2_190151225","place":2,"time":"2026-12-16T15:44:49.062Z","patch":"19.2","comp":"","units":["da_alistar19","da_alistar19","da_alistar19"]},
      {"id":"SG2_190140893","place":5,"time":"2026-12-16T15:10:35.585Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_aurora19","da_locke19","da_alistar19","da_swain19","da_pyke19","da_mel19","da_bard19"]},
      {"id":"SG2_190133379","place":6,"time":"2026-12-16T14:30:21.472Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_nasus19","da_kennen19","da_seraphine19_indie","da_jax19","da_ksante19","da_leona19","da_zeri19"]},
      {"id":"SG2_190125307","place":3,"time":"2026-12-16T13:47:07.576Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_kaisa19","da_draven19","da_olaf19","da_illaoi19","da_braum19","da_swain19","da_twistedfate19","da_gnar19"]},
      {"id":"SG2_190117950","place":7,"time":"2026-12-16T13:18:02.763Z","patch":"19.2","comp":"","units":["da_karthus19","da_taric19","da_galio19","da_annie19","da_karthus19","da_taric19","da_annie19","da_swain19"]},
      {"id":"SG2_190114246","place":7,"time":"2026-12-16T12:44:55.011Z","patch":"19.2","comp":"","units":["da_illaoi19","da_olaf19","da_braum19","da_kaisa19","da_draven19","da_vayne19","da_swain19"]},
      {"id":"SG2_190038659","place":1,"time":"2026-12-16T02:18:47.644Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_yuumi19","da_jinx19","da_galio19","da_braum19","da_lucian19","da_shyvana19","da_mel19","da_smeech19"]},
      {"id":"SG2_190036893","place":1,"time":"2026-12-16T01:31:25.540Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_braum19","da_draven19","da_kaisa19","da_illaoi19","da_swain19","da_olaf19","da_twistedfate19","da_vayne19","da_yuumi19"]},
      {"id":"SG2_190036397","time":"2026-12-16T00:08:36.404Z","place":6,"comp":"Ahri · Nidalee Jazz Illbeats","compId":"malou-ahri","units":["da_illaoi19","da_ksante19","da_19_ahri","da_leona19","da_yuumi19","da_nidalee19","da_galio19","da_lucian19"]},
      {"id":"SG2_190033785","place":2,"time":"2026-12-15T23:56:24.644Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_braum19","da_olaf19","da_illaoi19","da_swain19","da_vayne19","da_kaisa19","da_twistedfate19","da_yuumi19"]}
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
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "Kureaa#Kirei",
    "url": "https://tactics.tools/player/sg/Kureaa/Kirei",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"II","points":24,"source":"Tactics.tools","observed":"2026-12-17T03:28:55.171238+00:00"},
    "matches": [
      {"id":"SG2_190075295","place":7,"time":"2026-12-16T08:00:02.485Z","patch":"19.2","comp":"","units":["da_swain19","da_annie19","da_missfortune19","da_sona19","da_galio19","da_smeech19","da_drmundo19","da_smeech19","da_garen19","da_leona19"]},
      {"id":"SG2_190070196","place":6,"time":"2026-12-16T07:26:56.884Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_swain19","da_kayle19","da_bard19","da_olaf19","da_locke19","da_yorick19","da_mel19"]},
      {"id":"SG2_190066086","place":2,"time":"2026-12-16T06:43:36.657Z","patch":"19.2","comp":"","units":["da_lucian19","da_leona19","da_galio19","da_missfortune19","da_mel19","da_garen19","da_smeech19","da_drmundo19","da_rell19","da_rakan19"]},
      {"id":"SG2_190057106","place":3,"time":"2026-12-16T05:13:23.766Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_galio19","da_jax19","da_vi19","da_smeech19","da_drmundo19","da_leona19","da_zeri19","da_nunu19","da_bard19"]},
      {"id":"SG2_190050625","place":4,"time":"2026-12-16T04:32:45.219Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_galio19","da_jax19","da_bard19","da_zeri19","da_nunu19","da_smeech19","da_drmundo19","da_vi19","da_leona19"]}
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
    "rank": {"tier":"MASTER","division":"I","points":74,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:24:49.910Z"},
    "matches": [
      {"id":"SG2_190164284","place":2,"time":"2026-12-16T16:10:44.447Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_shyvana19","da_jinx19","da_mel19","da_braum19","da_galio19","da_yuumi19","da_smeech19","da_annie19"]},
      {"id":"SG2_190154701","place":4,"time":"2026-12-16T15:35:23.291Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_olaf19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_yorick19"]},
      {"id":"SG2_190146570","place":5,"time":"2026-12-16T14:56:51.851Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_leona19","da_garen19","da_alune19","da_ksante19","da_19_ahri","da_baronnashor19"]},
      {"id":"SG2_190055122","place":3,"time":"2026-12-16T04:20:34.163Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_senna19","da_ekko19","da_xayah19","da_yasuo19","da_yorick19","da_wukong19","da_akali_truedamage19","da_yone19","da_janna19","da_mel19"]},
      {"id":"SG2_190052064","time":"2026-12-16T03:41:18.413Z","place":5,"comp":"Jinx · Vladimir Cổ Điển","units":["da_elise19","da_nasus19","da_thresh19","da_shyvana19","da_jinx19","da_lucian19","da_jhin19","da_vladimir19","da_mel19"]},
      {"id":"SG2_190048175","place":2,"time":"2026-12-16T02:55:45.230Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_jinx19","da_lucian19","da_shyvana19","da_mel19","da_braum19","da_galio19","da_yuumi19","da_smeech19","da_briar19"]},
      {"id":"SG2_190044557","place":3,"time":"2026-12-16T02:21:04.302Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_galio19","da_mel19","da_lucian19","da_jinx19","da_yuumi19","da_shyvana19","da_smeech19"]}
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
    "url": "https://tactics.tools/player/sg/Ryukana/7128",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"I","points":43,"source":"Tactics.tools","observed":"2026-12-17T03:28:47.594470+00:00"},
    "matches": [
      {"id":"SG2_190105313","place":1,"time":"2026-12-16T11:37:06.158Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_ziggs19","da_locke19","da_yorick19","da_galio19","da_swain19","da_kayle19","da_zeri19","da_bard19"]},
      {"id":"SG2_190097956","place":6,"time":"2026-12-16T10:56:26.296Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_19_ahri","da_drmundo19","da_alune19","da_leona19","da_yone19","da_viego19","da_garen19","da_nidalee19"]},
      {"id":"SG2_190091960","place":2,"time":"2026-12-16T10:12:03.703Z","patch":"19.2","comp":"","units":["da_bard19","da_swain19","da_lucian19","da_kayle19","da_galio19","da_nunu19","da_mel19"]},
      {"id":"SG2_190084928","place":2,"time":"2026-12-16T09:20:09.540Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_tristana19","da_seraphine19_indie","da_lulu19","da_swain19","da_teemo19","da_nunu19","da_sett19"]},
      {"id":"SG2_190079949","place":7,"time":"2026-12-16T08:44:51.066Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_alune19","da_yone19","da_ksante19","da_garen19","da_viego19","da_malzahar19","da_leona19"]},
      {"id":"SG2_190075320","place":2,"time":"2026-12-16T08:03:24.881Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_lulu19","da_tristana19","da_seraphine19_indie","da_swain19","da_teemo19","da_nunu19","da_shyvana19"]},
      {"id":"SG2_190066864","place":1,"time":"2026-12-16T07:13:11.660Z","patch":"19.2","comp":"Malzahar · Baron Nashor","compId":"malzahar-reroll-3","units":["da_neeko19","da_amumu19","da_malzahar19","da_drmundo19","da_alune19","da_leona19","da_lux19","da_baronnashor19"]},
      {"id":"SG2_190063681","place":4,"time":"2026-12-16T06:36:02.373Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_malzahar19","da_alune19","da_garen19","da_19_ahri","da_leona19","da_yone19","da_viego19"]},
      {"id":"SG2_190059672","place":6,"time":"2026-12-16T05:59:58.374Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ezreal19","da_ksante19","da_leona19","da_alune19","da_yone19","da_aphelios19","da_nunu19"]},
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
    "verifiedPatch": "19.2",
    "region": "SG",
    "player": "Velarven#4528",
    "url": "https://tactics.tools/player/sg/Velarven/4528",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":0,"source":"Tactics.tools","observed":"2026-12-17T03:28:47.324998+00:00"},
    "matches": [
      {"id":"SG2_190158154","place":6,"time":"2026-12-16T16:22:57.727Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_gragas19","da_braum19","da_seraphine19_indie","da_olaf19","da_annie19","da_karthus19"]},
      {"id":"SG2_190141247","place":1,"time":"2026-12-16T15:05:28.815Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_olaf19","da_gragas19","da_karthus19","da_seraphine19_indie","da_annie19","da_yorick19","da_mordekaiser19","da_vladimir19"]},
      {"id":"SG2_190133302","place":2,"time":"2026-12-16T14:24:49.885Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_nasus19","da_jax19","da_lillia19","da_renataglasc19","da_seraphine19_indie","da_kennen19","da_leona19","da_ksante19"]},
      {"id":"SG2_190122546","place":2,"time":"2026-12-16T13:48:11.360Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_olaf19","da_karthus19","da_annie19","da_seraphine19_indie","da_gragas19","da_yorick19","da_braum19","da_zac19","da_yuumi19","da_rell19"]},
      {"id":"SG2_190116917","place":7,"time":"2026-12-16T13:09:31.869Z","patch":"19.2","comp":"Renata · Vệ Sĩ","compId":"renata-bodyguards","units":["da_lillia19","da_nasus19","da_renataglasc19","da_jax19","da_seraphine19_indie","da_kennen19"]},
      {"id":"SG2_190113157","place":3,"time":"2026-12-16T12:33:47.330Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_olaf19","da_annie19","da_karthus19","da_seraphine19_indie","da_braum19","da_gragas19","da_yorick19"]},
      {"id":"SG2_190106260","place":1,"time":"2026-12-16T11:51:36.610Z","patch":"19.2","comp":"Renata · Vệ Sĩ","compId":"renata-bodyguards","units":["da_nasus19","da_kennen19","da_renataglasc19","da_lillia19","da_seraphine19_indie","da_leona19","da_jax19","da_ksante19"]},
      {"id":"SG2_190100875","place":4,"time":"2026-12-16T11:18:23.644Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_olaf19","da_karthus19","da_seraphine19_indie","da_annie19","da_yorick19","da_braum19","da_yuumi19"]},
      {"id":"SG2_190095903","place":6,"time":"2026-12-16T10:41:44.170Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_karthus19","da_olaf19","da_braum19","da_annie19","da_seraphine19_indie","da_gragas19"]},
      {"id":"SG2_190091480","place":2,"time":"2026-12-16T09:59:53.591Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_olaf19","da_karthus19","da_annie19","da_seraphine19_indie","da_gragas19","da_yorick19","da_zac19","da_braum19"]},
      {"id":"SG2_190088061","place":3,"time":"2026-12-16T09:23:02.822Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_olaf19","da_annie19","da_seraphine19_indie","da_karthus19","da_gragas19","da_yorick19","da_zac19","da_ekko19"]},
      {"id":"SG2_190082104","place":8,"time":"2026-12-16T08:49:39.382Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_olaf19","da_taric19","da_annie19","da_gragas19","da_seraphine19_indie","da_karthus19"]},
      {"id":"SG2_190077326","place":3,"time":"2026-12-16T08:16:49.604Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_annie19","da_karthus19","da_gragas19","da_olaf19","da_seraphine19_indie","da_yorick19","da_yuumi19","da_zac19","da_braum19"]},
      {"id":"SG2_190067828","place":2,"time":"2026-12-16T07:17:16.916Z","patch":"19.2","comp":"Seraphine · Dàn Dũng Sĩ","units":["da_karthus19","da_olaf19","da_annie19","da_gragas19","da_seraphine19_indie","da_braum19","da_zac19","da_yorick19","da_mordekaiser19"]}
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
    "player": "221222#2212",
    "url": "https://op.gg/tft/summoners/tr/221222-2212",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":923,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766425144","place":1,"time":"2026-12-16T08:25:48.884Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_nasus19","da_jax19","da_lillia19","da_seraphine19_indie","da_leona19","da_kennen19","da_ksante19","da_vi19"]},
      {"id":"TR1_1766415924","place":1,"time":"2026-12-16T06:35:21.902Z","patch":"19.2","comp":"","units":["da_19_ahri","da_ksante19","da_smeech19","da_drmundo19","da_yone19","da_leona19","da_garen19","da_nidalee19","da_sona19","da_rakan19"]},
      {"id":"TR1_1766415340","place":1,"time":"2026-12-16T05:17:20.952Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_rell19","da_drmundo19","da_leona19","da_jax19","da_smeech19","da_galio19","da_nunu19","da_zeri19","da_vi19"]}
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
    "player": "9LEWANDOWSKI9#lewa",
    "url": "https://op.gg/tft/summoners/tr/9LEWANDOWSKI9-lewa",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":527,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766616602","place":1,"time":"2026-12-17T01:05:53.732Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_annie19","da_yuumi19","da_jinx19","da_shyvana19","da_braum19","da_galio19","da_mel19","da_smeech19"]},
      {"id":"TR1_1766613128","place":1,"time":"2026-12-17T00:06:57.799Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_ksante19","da_leesin19","da_wukong19","da_alune19","da_janna19","da_missfortune19","da_leona19","da_drmundo19"]},
      {"id":"TR1_1766604375","place":2,"time":"2026-12-16T23:15:31.262Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_elise19","da_tibbers19","da_xayah19","da_jinx19","da_ksante19","da_shyvana19","da_wukong19","da_gwen19"]},
      {"id":"TR1_1766590688","place":5,"time":"2026-12-16T22:13:19.685Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_locke19","da_kayle19","da_galio19","da_yorick19","da_swain19","da_bard19","da_ziggs19","da_zeri19"]},
      {"id":"TR1_1766552832","place":4,"time":"2026-12-16T20:02:09.226Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_galio19","da_kayle19","da_bard19","da_swain19","da_mel19","da_yorick19","da_locke19","da_zeri19"]},
      {"id":"TR1_1766541660","place":7,"time":"2026-12-16T19:26:17.997Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_yorick19","da_olaf19","da_kayle19","da_swain19","da_bard19","da_locke19","da_mel19","da_galio19"]},
      {"id":"TR1_1766523670","place":3,"time":"2026-12-16T18:38:32.716Z","patch":"19.2","comp":"","units":["da_malzahar19","da_yone19","da_viego19","da_alune19","da_ksante19","da_garen19","da_19_ahri","da_leona19","da_rakan19"]},
      {"id":"TR1_1766507487","place":4,"time":"2026-12-16T17:44:56.434Z","patch":"19.2","comp":"","units":["da_braum19","da_vayne19","da_zac19","da_gnar19","da_yorick19","da_vi19","da_rakan19","da_olaf19","da_twistedfate19"]},
      {"id":"TR1_1766496530","place":3,"time":"2026-12-16T17:04:04.790Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_lillia19","da_seraphine19_indie","da_kennen19","da_nasus19","da_ksante19","da_alistar19","da_vi19"]},
      {"id":"TR1_1766486593","place":8,"time":"2026-12-16T16:26:45.505Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_kennen19","da_lillia19","da_jax19","da_seraphine19_indie","da_nasus19","da_ksante19","da_yunara19"]},
      {"id":"TR1_1766479236","place":3,"time":"2026-12-16T15:44:25.317Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_elise19","da_annie19","da_tibbers19","da_jinx19","da_aurora19","da_shyvana19","da_gwen19","da_ksante19","da_missfortune19"]},
      {"id":"TR1_1766470597","place":5,"time":"2026-12-16T15:02:53.216Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_elise19","da_annie19","da_tibbers19","da_jinx19","da_gwen19","da_ksante19","da_shyvana19","da_aurora19","da_missfortune19"]},
      {"id":"TR1_1766463325","place":1,"time":"2026-12-16T14:15:00.579Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_elise19","da_tibbers19","da_jinx19","da_xayah19","da_ksante19","da_gwen19","da_shyvana19","da_wukong19","da_leesin19","da_rell19"]},
      {"id":"TR1_1766457795","place":7,"time":"2026-12-16T13:39:49.219Z","patch":"19.2","comp":"","units":["da_taric19","da_braum19","da_olaf19","da_zac19","da_yuumi19","da_yorick19","da_taliyah19","da_ekko19"]},
      {"id":"TR1_1766361870","place":6,"time":"2026-12-15T21:19:27.649Z","patch":"19.2","comp":"","units":["da_elise19","da_tibbers19","da_jinx19","da_shyvana19","da_ksante19","da_xayah19","da_gwen19","da_wukong19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "Aaron#Wan",
    "url": "https://op.gg/tft/summoners/tr/Aaron-Wan",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":482,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766620721","place":5,"time":"2026-12-17T02:20:58.051Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_galio19","da_olaf19","da_kayle19","da_swain19","da_yorick19","da_mel19","da_locke19"]},
      {"id":"TR1_1766621072","place":2,"time":"2026-12-17T01:34:50.632Z","patch":"19.2","comp":"","units":["da_illaoi19","da_pyke19","da_taric19","da_taliyah19","da_zac19","da_yuumi19","da_graves19","da_renekton19","da_nunu19","da_rell19"]},
      {"id":"TR1_1766615180","place":2,"time":"2026-12-17T00:42:45.624Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_zac19","da_pyke19","da_samira19","da_graves19","da_vayne19","da_yorick19","da_twistedfate19"]},
      {"id":"TR1_1766608531","place":2,"time":"2026-12-16T23:47:57.708Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_19_ahri","da_lucian19","da_ksante19","da_yuumi19","da_leona19","da_garen19","da_illaoi19","da_smeech19"]},
      {"id":"TR1_1766598771","place":1,"time":"2026-12-16T22:54:13.834Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_nasus19","da_kennen19","da_seraphine19_indie","da_lillia19","da_ksante19","da_leona19","da_vi19"]},
      {"id":"TR1_1766590688","place":2,"time":"2026-12-16T22:13:19.685Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_lucian19","da_galio19","da_19_ahri","da_yuumi19","da_garen19","da_leona19","da_ksante19","da_smeech19"]},
      {"id":"TR1_1766583793","place":8,"time":"2026-12-16T21:45:12.668Z","patch":"19.2","comp":"","units":["da_lillia19","da_neeko19","da_gragas19","da_seraphine19_indie","da_ekko19","da_leona19"]},
      {"id":"TR1_1766574874","place":7,"time":"2026-12-16T21:13:14.866Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_jax19","da_kennen19","da_seraphine19_indie","da_nasus19","da_ksante19","da_twistedfate19"]},
      {"id":"TR1_1766400999","place":2,"time":"2026-12-16T01:00:59.664Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_gnar19","da_graves19","da_twistedfate19"]},
      {"id":"TR1_1766399384","place":1,"time":"2026-12-16T00:22:31.770Z","patch":"19.2","comp":"","units":["da_rakan19"]},
      {"id":"TR1_1766392873","place":1,"time":"2026-12-15T23:46:22.213Z","patch":"19.2","comp":"","units":["da_lillia19","da_ekko19","da_gragas19","da_nidalee19","da_drmundo19","da_leona19","da_19_ahri","da_garen19","da_neeko19","da_rakan19"]},
      {"id":"TR1_1766387591","place":7,"time":"2026-12-15T23:06:48.321Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_alistar19","da_pyke19","da_swain19","da_aurora19","da_locke19","da_mel19","da_bard19"]},
      {"id":"TR1_1766382296","place":7,"time":"2026-12-15T22:31:18.103Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_mel19","da_thresh19","da_galio19","da_vladimir19","da_jhin19","da_lucian19","da_ksante19"]},
      {"id":"TR1_1766368802","place":2,"time":"2026-12-15T21:45:04.458Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_nasus19","da_jhin19","da_thresh19","da_vladimir19","da_lucian19","da_galio19","da_mel19","da_smeech19"]},
      {"id":"TR1_1766356731","place":1,"time":"2026-12-15T21:02:32.224Z","patch":"19.2","comp":"","units":["da_neeko19","da_lillia19","da_seraphine19_indie","da_gragas19","da_ekko19","da_evelynn19","da_akalikda19","da_leona19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "BladeKing32#TR1",
    "url": "https://op.gg/tft/summoners/tr/BladeKing32-TR1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":740,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766620488","place":1,"time":"2026-12-17T02:02:26.633Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_jax19","da_kennen19","da_seraphine19_indie","da_nasus19","da_ksante19","da_leona19","da_nunu19","da_vi19"]},
      {"id":"TR1_1766615949","place":5,"time":"2026-12-17T01:19:23.837Z","patch":"19.2","comp":"","units":["da_jax19","da_kennen19","da_ziggs19","da_seraphine19_indie","da_nasus19","da_vladimir19","da_leona19","da_rell19","da_katarina19"]},
      {"id":"TR1_1766594594","place":3,"time":"2026-12-16T22:29:38.414Z","patch":"19.2","comp":"","units":["da_gragas19","da_qiyana19","da_evelynn19","da_ekko19","da_pyke19","da_akali_truedamage19","da_aurora19","da_mel19","da_karthus19"]},
      {"id":"TR1_1766583793","place":7,"time":"2026-12-16T21:45:12.668Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_vayne19","da_pyke19","da_zac19","da_graves19","da_gnar19","da_yorick19"]},
      {"id":"TR1_1766574874","place":6,"time":"2026-12-16T21:13:14.866Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_wukong19","da_janna19","da_leesin19","da_alune19","da_missfortune19","da_drmundo19","da_ksante19","da_leona19"]},
      {"id":"TR1_1766563733","place":4,"time":"2026-12-16T20:34:16.338Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_ekko19","da_gnar19","da_kaisa19","da_draven19","da_braum19","da_yorick19","da_ezreal19"]},
      {"id":"TR1_1766541660","place":2,"time":"2026-12-16T19:26:17.997Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_gragas19","da_evelynn19","da_kennen19","da_ekko19","da_aurora19","da_leona19","da_mel19"]},
      {"id":"TR1_1766507487","place":3,"time":"2026-12-16T17:44:56.434Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_olaf19","da_galio19","da_swain19","da_kayle19","da_locke19","da_yorick19","da_mel19","da_zeri19"]},
      {"id":"TR1_1766496530","place":7,"time":"2026-12-16T17:04:04.790Z","patch":"19.2","comp":"","units":["da_lillia19","da_neeko19","da_seraphine19_indie","da_leona19","da_gragas19","da_akalikda19","da_ksante19","da_19_ahri"]},
      {"id":"TR1_1766483582","place":3,"time":"2026-12-16T16:12:13.080Z","patch":"19.2","comp":"","units":["da_ezreal19","da_sett19","da_illaoi19","da_lucian19","da_nasus19","da_ksante19","da_yuumi19","da_jhin19","da_braum19"]},
      {"id":"TR1_1766476459","place":5,"time":"2026-12-16T15:28:37.317Z","patch":"19.2","comp":"","units":["da_illaoi19","da_draven19","da_braum19","da_yorick19","da_vayne19","da_yuumi19","da_nunu19"]},
      {"id":"TR1_1766469648","place":1,"time":"2026-12-16T14:47:44.471Z","patch":"19.2","comp":"","units":["da_garen19","da_19_ahri","da_drmundo19","da_missfortune19","da_ksante19","da_leona19","da_lucian19","da_smeech19","da_bard19","da_nidalee19"]},
      {"id":"TR1_1766387591","place":3,"time":"2026-12-15T23:06:48.321Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_gnar19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"TR1_1766372991","place":1,"time":"2026-12-15T22:03:18.699Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_lillia19","da_nasus19","da_seraphine19_indie","da_leona19","da_ksante19","da_vi19","da_zeri19"]},
      {"id":"TR1_1766361870","place":2,"time":"2026-12-15T21:19:27.649Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_drmundo19","da_malzahar19","da_leona19","da_alune19","da_yone19","da_ksante19","da_19_ahri","da_garen19","da_viego19"]}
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
    "player": "DORMAMU#ZRV97",
    "url": "https://op.gg/tft/summoners/tr/DORMAMU-ZRV97",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":419,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766534088","place":1,"time":"2026-12-16T19:02:18.482Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_kennen19","da_jax19","da_seraphine19_indie","da_lillia19","da_ksante19","da_nasus19","da_leona19","da_vi19"]},
      {"id":"TR1_1766518290","place":2,"time":"2026-12-16T18:17:33.967Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_kennen19","da_jax19","da_seraphine19_indie","da_ksante19","da_lillia19","da_nasus19","da_zeri19","da_vi19"]},
      {"id":"TR1_1766504210","place":1,"time":"2026-12-16T17:29:23.609Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_tristana19","da_seraphine19_indie","da_lulu19","da_swain19","da_teemo19","da_garen19","da_nidalee19"]},
      {"id":"TR1_1766489879","place":2,"time":"2026-12-16T16:37:38.384Z","patch":"19.2","comp":"","units":["da_locke19","da_yorick19","da_yorick19","da_yorick19"]},
      {"id":"TR1_1766481649","place":3,"time":"2026-12-16T15:55:48.318Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_zac19","da_pyke19","da_vayne19","da_gnar19","da_yorick19","da_graves19","da_twistedfate19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "Foreus#ford",
    "url": "https://op.gg/tft/summoners/tr/Foreus-ford",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":717,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766583793","place":3,"time":"2026-12-16T21:45:12.668Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_seraphine19_indie","da_ksante19","da_nasus19","da_lillia19","da_leona19","da_vi19","da_mel19"]},
      {"id":"TR1_1766569589","place":1,"time":"2026-12-16T20:48:06.365Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_swain19","da_draven19","da_olaf19","da_illaoi19","da_braum19","da_kaisa19","da_vayne19","da_twistedfate19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "HighPikachu#alp",
    "url": "https://op.gg/tft/summoners/tr/HighPikachu-alp",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":437,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766620721","place":7,"time":"2026-12-17T02:20:58.051Z","patch":"19.2","comp":"","units":["da_lucian19","da_thresh19","da_missfortune19","da_rell19","da_drmundo19","da_vladimir19","da_galio19","da_leona19","da_ksante19"]},
      {"id":"TR1_1766621072","place":6,"time":"2026-12-17T01:34:50.632Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_galio19","da_lucian19","da_jinx19","da_mel19","da_shyvana19","da_yuumi19","da_braum19"]},
      {"id":"TR1_1766615180","place":1,"time":"2026-12-17T00:42:45.624Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_yorick19","da_zac19","da_pyke19","da_graves19","da_twistedfate19"]},
      {"id":"TR1_1766608531","place":1,"time":"2026-12-16T23:47:57.708Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_zeri19","da_jax19","da_bard19","da_leona19","da_drmundo19","da_smeech19","da_vi19","da_galio19","da_nunu19"]},
      {"id":"TR1_1766604375","place":8,"time":"2026-12-16T23:15:31.262Z","patch":"19.2","comp":"","units":["da_annie19","da_karthus19","da_seraphine19_indie","da_olaf19","da_gragas19","da_yorick19"]},
      {"id":"TR1_1766583793","place":1,"time":"2026-12-16T21:45:12.668Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_braum19","da_kaisa19","da_olaf19","da_draven19","da_swain19","da_illaoi19","da_vayne19","da_twistedfate19","da_mel19","da_yuumi19"]},
      {"id":"TR1_1766569589","place":3,"time":"2026-12-16T20:48:06.365Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_kennen19","da_jax19","da_seraphine19_indie","da_nasus19","da_ksante19","da_leona19","da_zeri19","da_vi19","da_twistedfate19"]},
      {"id":"TR1_1766552832","place":2,"time":"2026-12-16T20:02:09.226Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_viego19","da_alune19","da_19_ahri","da_leona19","da_ksante19","da_malzahar19","da_garen19","da_yone19","da_drmundo19"]},
      {"id":"TR1_1766541660","place":5,"time":"2026-12-16T19:26:17.997Z","patch":"19.2","comp":"","units":["da_illaoi19","da_renataglasc19","da_taric19","da_renekton19","da_braum19","da_syndra19","da_jhin19","da_yuumi19","da_rell19"]},
      {"id":"TR1_1766438851","place":3,"time":"2026-12-16T11:32:18.708Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_jax19","da_leona19","da_galio19","da_bard19","da_vi19","da_rell19","da_drmundo19","da_zeri19","da_smeech19"]},
      {"id":"TR1_1766434565","place":2,"time":"2026-12-16T10:48:13.974Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_jinx19","da_yuumi19","da_shyvana19","da_galio19","da_lucian19","da_mel19","da_smeech19"]},
      {"id":"TR1_1766432287","place":6,"time":"2026-12-16T10:09:56.895Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_bard19","da_jax19","da_nunu19","da_smeech19","da_drmundo19","da_zeri19","da_galio19","da_vi19","da_leona19"]},
      {"id":"TR1_1766404776","place":4,"time":"2026-12-16T01:41:27.231Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_amumu19","da_ekko19","da_yasuo19","da_xayah19","da_akali_truedamage19","da_yone19","da_yone19"]},
      {"id":"TR1_1766400999","place":4,"time":"2026-12-16T01:00:59.664Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_aurora19","da_alistar19","da_pyke19","da_locke19","da_mel19","da_galio19","da_swain19"]},
      {"id":"TR1_1766399384","place":8,"time":"2026-12-16T00:22:31.770Z","patch":"19.2","comp":"","units":["da_galio19","da_bard19","da_alistar19","da_swain19","da_pyke19","da_mel19","da_locke19","da_pyke19"]},
      {"id":"TR1_1766392873","place":2,"time":"2026-12-15T23:46:22.213Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_mel19","da_locke19","da_swain19","da_alistar19","da_pyke19","da_bard19","da_aurora19","da_rell19"]},
      {"id":"TR1_1766387591","place":5,"time":"2026-12-15T23:06:48.321Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_pyke19","da_locke19","da_galio19","da_mel19","da_aurora19","da_swain19","da_bard19","da_rell19"]},
      {"id":"TR1_1766382296","place":3,"time":"2026-12-15T22:31:18.103Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_bard19","da_alistar19","da_galio19","da_pyke19","da_mel19","da_locke19","da_aurora19","da_lucian19"]},
      {"id":"TR1_1766368802","place":5,"time":"2026-12-15T21:45:04.458Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_mel19","da_kayle19","da_swain19","da_bard19","da_yorick19","da_galio19","da_locke19"]},
      {"id":"TR1_1766356731","place":5,"time":"2026-12-15T21:02:32.224Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_galio19","da_jax19","da_bard19","da_drmundo19","da_vi19","da_nunu19","da_zeri19","da_leona19","da_rell19"]}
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
    "player": "KNK BORÇ#VARMI",
    "url": "https://op.gg/tft/summoners/tr/KNK%20BOR%C3%87-VARMI",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":714,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766569589","place":4,"time":"2026-12-16T20:48:06.365Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_yuumi19","da_jinx19","da_shyvana19","da_lucian19","da_vladimir19","da_braum19","da_galio19"]},
      {"id":"TR1_1766534088","place":4,"time":"2026-12-16T19:02:18.482Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_zac19","da_galio19","da_bard19","da_zeri19","da_leona19","da_vi19","da_nunu19","da_jax19","da_drmundo19"]},
      {"id":"TR1_1766507487","place":2,"time":"2026-12-16T17:44:56.434Z","patch":"19.2","comp":"Malzahar · Baron Nashor","compId":"malzahar-reroll-3","units":["da_malzahar19","da_amumu19","da_ekko19","da_lux19","da_alune19","da_braum19","da_baronnashor19"]},
      {"id":"TR1_1766496530","place":1,"time":"2026-12-16T17:04:04.790Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_gnar19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19","da_varus19"]},
      {"id":"TR1_1766483582","place":1,"time":"2026-12-16T16:12:13.080Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_kayn19","da_alune19","da_yone19","da_aphelios19","da_ksante19","da_leona19","da_rell19","da_nunu19"]}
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
    "player": "MFD oly#wick",
    "url": "https://op.gg/tft/summoners/tr/MFD%20oly-wick",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":691,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766615180","place":4,"time":"2026-12-17T00:42:45.624Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_galio19","da_lucian19","da_jinx19","da_yuumi19","da_mel19","da_shyvana19","da_annie19","da_braum19","da_smeech19"]},
      {"id":"TR1_1766608531","place":3,"time":"2026-12-16T23:47:57.708Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_bard19","da_mel19","da_alistar19","da_swain19","da_pyke19","da_aurora19","da_locke19","da_rell19","da_smeech19"]},
      {"id":"TR1_1766604375","place":7,"time":"2026-12-16T23:15:31.262Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_gragas19","da_ekko19","da_aurora19","da_graves19","da_samira19"]},
      {"id":"TR1_1766586777","place":1,"time":"2026-12-16T21:57:46.058Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_taric19","da_graves19","da_twistedfate19","da_braum19","da_draven19","da_gnar19"]},
      {"id":"TR1_1766574874","place":5,"time":"2026-12-16T21:13:14.866Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_garen19","da_yuumi19","da_ksante19","da_lucian19","da_illaoi19","da_leona19","da_19_ahri"]},
      {"id":"TR1_1766563733","place":6,"time":"2026-12-16T20:34:16.338Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_locke19","da_aurora19","da_bard19","da_alistar19","da_pyke19","da_swain19","da_galio19","da_mel19"]},
      {"id":"TR1_1766541660","place":3,"time":"2026-12-16T19:26:17.997Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_kayle19","da_galio19","da_locke19","da_yorick19","da_swain19","da_ziggs19","da_zeri19"]},
      {"id":"TR1_1766523670","place":4,"time":"2026-12-16T18:38:32.716Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_galio19","da_kayle19","da_swain19","da_yorick19","da_locke19","da_ziggs19","da_zeri19"]},
      {"id":"TR1_1766507487","place":5,"time":"2026-12-16T17:44:56.434Z","patch":"19.2","comp":"","units":["da_briar19","da_viego19","da_garen19","da_kayn19","da_yone19","da_ksante19","da_yasuo19","da_lillia19"]},
      {"id":"TR1_1766496530","place":4,"time":"2026-12-16T17:04:04.790Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_locke19","da_pyke19","da_swain19","da_mel19","da_bard19","da_galio19","da_aurora19"]},
      {"id":"TR1_1766483582","place":4,"time":"2026-12-16T16:12:13.080Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_jax19","da_nasus19","da_kennen19","da_seraphine19_indie","da_ksante19","da_rell19","da_leona19"]},
      {"id":"TR1_1766469648","place":2,"time":"2026-12-16T14:47:44.471Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_jax19","da_nasus19","da_seraphine19_indie","da_ksante19","da_tibbers19","da_leona19","da_vi19"]},
      {"id":"TR1_1766463325","place":4,"time":"2026-12-16T14:15:00.579Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_mel19","da_aurora19","da_pyke19","da_galio19","da_alistar19","da_swain19","da_bard19","da_locke19","da_elise19"]},
      {"id":"TR1_1766457795","place":8,"time":"2026-12-16T13:39:49.219Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_vayne19","da_taric19","da_pyke19","da_zac19","da_graves19","da_yorick19"]},
      {"id":"TR1_1766451136","place":1,"time":"2026-12-16T12:52:11.831Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19","da_taric19","da_vi19","da_rakan19"]},
      {"id":"TR1_1766443774","place":3,"time":"2026-12-16T12:12:01.578Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_19_ahri","da_lucian19","da_yuumi19","da_garen19","da_galio19","da_leona19","da_ksante19","da_smeech19"]},
      {"id":"TR1_1766400999","place":7,"time":"2026-12-16T01:00:59.664Z","patch":"19.2","comp":"","units":["da_lillia19","da_neeko19","da_ekko19","da_seraphine19_indie","da_gragas19","da_evelynn19","da_kaisa19"]},
      {"id":"TR1_1766396348","place":2,"time":"2026-12-16T00:00:11.388Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_swain19","da_alistar19","da_locke19","da_aurora19","da_pyke19","da_galio19","da_mel19","da_smeech19"]},
      {"id":"TR1_1766387591","place":2,"time":"2026-12-15T23:06:48.321Z","patch":"19.2","comp":"","units":["da_olaf19","da_locke19","da_kayle19","da_yorick19","da_galio19","da_swain19","da_nidalee19","da_smeech19","da_yone19"]},
      {"id":"TR1_1766382296","place":5,"time":"2026-12-15T22:31:18.103Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_ksante19","da_illaoi19","da_yuumi19","da_19_ahri","da_galio19","da_garen19","da_leona19","da_lucian19"]},
      {"id":"TR1_1766368802","place":7,"time":"2026-12-15T21:45:04.458Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_yorick19","da_kayle19","da_bard19","da_galio19","da_swain19","da_mel19","da_olaf19","da_rell19","da_locke19"]},
      {"id":"TR1_1766356731","place":7,"time":"2026-12-15T21:02:32.224Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_kennen19","da_lillia19","da_nasus19","da_seraphine19_indie","da_ksante19","da_leona19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "MFD Stopteqh#1806",
    "url": "https://op.gg/tft/summoners/tr/MFD%20Stopteqh-1806",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":812,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766574874","place":4,"time":"2026-12-16T21:13:14.866Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_lucian19","da_19_ahri","da_ksante19","da_garen19","da_leona19","da_yuumi19","da_galio19"]},
      {"id":"TR1_1766523670","place":2,"time":"2026-12-16T18:38:32.716Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_galio19","da_alistar19","da_pyke19","da_aurora19","da_mel19","da_swain19","da_locke19","da_alistar19"]},
      {"id":"TR1_1766496530","place":2,"time":"2026-12-16T17:04:04.790Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_karthus19","da_olaf19","da_mel19","da_kayle19","da_garen19","da_viego19","da_yorick19","da_mordekaiser19","da_nidalee19"]},
      {"id":"TR1_1766481649","place":4,"time":"2026-12-16T15:55:48.318Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_galio19","da_pyke19","da_swain19","da_bard19","da_mel19","da_locke19","da_aurora19"]},
      {"id":"TR1_1766457795","place":3,"time":"2026-12-16T13:39:49.219Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_ksante19","da_gragas19","da_ekko19","da_aurora19","da_19_ahri"]},
      {"id":"TR1_1766443774","place":1,"time":"2026-12-16T12:12:01.578Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_nasus19","da_seraphine19_indie","da_lillia19","da_kennen19","da_ksante19","da_leona19","da_vi19","da_lucian19"]},
      {"id":"TR1_1766435969","place":2,"time":"2026-12-16T11:11:51.540Z","patch":"19.2","comp":"","units":["da_braum19","da_draven19","da_swain19","da_illaoi19","da_kaisa19","da_olaf19","da_vayne19","da_twistedfate19"]},
      {"id":"TR1_1766432287","place":2,"time":"2026-12-16T10:09:56.895Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_kayn19","da_amumu19","da_briar19","da_yone19","da_yasuo19","da_viego19","da_nidalee19","da_twistedfate19"]},
      {"id":"TR1_1766428158","place":1,"time":"2026-12-16T09:18:55.061Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_seraphine19_indie","da_ksante19","da_nasus19","da_vi19","da_leona19","da_yunara19","da_yorick19"]},
      {"id":"TR1_1766425144","place":3,"time":"2026-12-16T08:25:48.884Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_locke19","da_galio19","da_alistar19","da_pyke19","da_aurora19","da_mel19","da_bard19","da_lucian19"]},
      {"id":"TR1_1766368802","place":3,"time":"2026-12-15T21:45:04.458Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_taric19","da_lulu19","da_ashe19","da_annie19","da_syndra19","da_zac19","da_yorick19"]},
      {"id":"TR1_1766356731","place":6,"time":"2026-12-15T21:02:32.224Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_galio19","da_thresh19","da_vladimir19","da_lucian19","da_jhin19","da_mel19","da_smeech19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "MFD Wassly#TR2",
    "url": "https://op.gg/tft/summoners/tr/MFD%20Wassly-TR2",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":374,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766604375","place":1,"time":"2026-12-16T23:15:31.262Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_illaoi19","da_draven19","da_vayne19","da_braum19","da_kaisa19","da_swain19","da_twistedfate19"]},
      {"id":"TR1_1766511340","place":3,"time":"2026-12-16T17:56:04.186Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_braum19","da_draven19","da_illaoi19","da_vayne19","da_kaisa19","da_swain19","da_gnar19"]},
      {"id":"TR1_1766435969","place":1,"time":"2026-12-16T11:11:51.540Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_locke19","da_galio19","da_swain19","da_bard19","da_kayle19","da_mel19","da_yorick19","da_zac19","da_rakan19"]},
      {"id":"TR1_1766432968","place":5,"time":"2026-12-16T10:37:17.914Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_galio19","da_jinx19","da_lucian19","da_braum19","da_yuumi19","da_shyvana19","da_mel19"]},
      {"id":"TR1_1766427850","place":1,"time":"2026-12-16T09:51:16.689Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_draven19","da_swain19","da_kaisa19","da_braum19","da_illaoi19","da_twistedfate19","da_vayne19"]},
      {"id":"TR1_1766396348","place":6,"time":"2026-12-16T00:00:11.388Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_kayle19","da_galio19","da_mel19","da_locke19","da_yorick19","da_swain19","da_yone19"]},
      {"id":"TR1_1766388927","place":6,"time":"2026-12-15T23:21:36.752Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_yorick19","da_zac19","da_vayne19","da_pyke19","da_graves19"]},
      {"id":"TR1_1766374188","place":1,"time":"2026-12-15T21:55:33.917Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_19_ahri","da_galio19","da_ksante19","da_leona19","da_lucian19","da_yuumi19","da_garen19","da_rakan19","da_nidalee19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "Pray God#Godxq",
    "url": "https://op.gg/tft/summoners/tr/Pray%20God-Godxq",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":416,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766620721","place":2,"time":"2026-12-17T02:20:58.051Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_braum19","da_annie19","da_lucian19","da_jinx19","da_galio19","da_yuumi19","da_shyvana19","da_mel19","da_smeech19"]},
      {"id":"TR1_1766621072","place":3,"time":"2026-12-17T01:34:50.632Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_jax19","da_zeri19","da_leona19","da_drmundo19","da_vi19","da_nunu19","da_galio19","da_smeech19","da_bard19"]},
      {"id":"TR1_1766615180","place":6,"time":"2026-12-17T00:42:45.624Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_draven19","da_swain19","da_illaoi19","da_kaisa19","da_vayne19","da_braum19","da_swain19"]},
      {"id":"TR1_1766608531","place":4,"time":"2026-12-16T23:47:57.708Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_renekton19","da_taric19","da_braum19","da_illaoi19","da_zac19","da_graves19","da_pyke19","da_taliyah19","da_yuumi19"]},
      {"id":"TR1_1766586777","place":3,"time":"2026-12-16T21:57:46.058Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_braum19","da_19_ahri","da_yuumi19","da_leona19","da_ksante19","da_garen19","da_mel19","da_lucian19"]},
      {"id":"TR1_1766574874","place":2,"time":"2026-12-16T21:13:14.866Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_gragas19","da_kennen19","da_evelynn19","da_ksante19","da_graves19","da_ekko19","da_aurora19"]},
      {"id":"TR1_1766561043","place":4,"time":"2026-12-16T20:16:23.577Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_ashe19","da_lulu19","da_taric19","da_syndra19","da_annie19","da_yorick19","da_zac19"]},
      {"id":"TR1_1766546290","place":4,"time":"2026-12-16T19:39:28.601Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_ziggs19","da_galio19","da_kayle19","da_swain19","da_bard19","da_yorick19","da_locke19","da_zeri19"]},
      {"id":"TR1_1766526997","place":1,"time":"2026-12-16T18:49:49.055Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_illaoi19","da_olaf19","da_braum19","da_kaisa19","da_swain19","da_vayne19","da_twistedfate19","da_rell19"]},
      {"id":"TR1_1766515202","place":4,"time":"2026-12-16T18:07:11.884Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_karthus19","da_swain19","da_kayle19","da_yorick19","da_locke19","da_nunu19","da_galio19","da_bard19"]},
      {"id":"TR1_1766486593","place":6,"time":"2026-12-16T16:26:45.505Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"TR1_1766476459","place":3,"time":"2026-12-16T15:28:37.317Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_gnar19","da_olaf19","da_yorick19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_twistedfate19"]},
      {"id":"TR1_1766469648","place":4,"time":"2026-12-16T14:47:44.471Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_xayah19","da_elise19","da_lucian19","da_wukong19","da_jinx19","da_janna19","da_shyvana19","da_leesin19","da_missfortune19"]},
      {"id":"TR1_1766463325","place":3,"time":"2026-12-16T14:15:00.579Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_taric19","da_ashe19","da_annie19","da_lulu19","da_syndra19","da_zac19"]},
      {"id":"TR1_1766457795","place":2,"time":"2026-12-16T13:39:49.219Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_taric19","da_renekton19","da_graves19","da_taliyah19","da_zoe19","da_zac19","da_yuumi19","da_illaoi19"]},
      {"id":"TR1_1766451136","place":2,"time":"2026-12-16T12:52:11.831Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_viego19","da_alune19","da_leona19","da_19_ahri","da_garen19","da_yone19","da_nidalee19","da_malzahar19","da_rakan19"]},
      {"id":"TR1_1766439488","place":4,"time":"2026-12-16T11:29:53.900Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_galio19","da_shyvana19","da_jinx19","da_annie19","da_lucian19","da_braum19","da_yuumi19","da_mel19","da_smeech19"]},
      {"id":"TR1_1766434246","place":5,"time":"2026-12-16T10:35:33.123Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_lucian19","da_thresh19","da_jhin19","da_vladimir19","da_ksante19","da_mel19","da_galio19"]},
      {"id":"TR1_1766429082","place":5,"time":"2026-12-16T09:16:48.864Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_vayne19","da_pyke19","da_zac19","da_yorick19","da_rell19","da_jax19","da_twistedfate19","da_graves19","da_vi19"]}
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
    "verifiedPatch": "19.2",
    "region": "TR",
    "player": "Sapancalı#TR1",
    "url": "https://op.gg/tft/summoners/tr/Sapancal%C4%B1-TR1",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":473,"source":"OP.GG","observed":"2026-12-17T03:27:04.829Z"},
    "matches": [
      {"id":"TR1_1766541660","place":1,"time":"2026-12-16T19:26:17.997Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_alune19","da_garen19","da_malzahar19","da_19_ahri","da_leona19","da_aphelios19","da_nidalee19","da_drmundo19"]},
      {"id":"TR1_1766523670","place":1,"time":"2026-12-16T18:38:32.716Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_jinx19","da_yuumi19","da_lucian19","da_shyvana19","da_braum19","da_galio19","da_mel19","da_smeech19"]},
      {"id":"TR1_1766515202","place":5,"time":"2026-12-16T18:07:11.884Z","patch":"19.2","comp":"","units":["da_qiyana19","da_braum19","da_ekko19","da_kennen19","da_evelynn19","da_graves19","da_aurora19"]},
      {"id":"TR1_1766499699","place":2,"time":"2026-12-16T17:20:05.946Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_galio19","da_aurora19","da_alistar19","da_pyke19","da_bard19","da_mel19","da_locke19","da_graves19","da_zeri19"]},
      {"id":"TR1_1766489879","place":5,"time":"2026-12-16T16:37:38.384Z","patch":"19.2","comp":"","units":["da_malzahar19","da_ksante19","da_garen19","da_alune19","da_leona19","da_viego19","da_yone19","da_19_ahri"]},
      {"id":"TR1_1766469648","place":5,"time":"2026-12-16T14:47:44.471Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_alistar19","da_swain19","da_pyke19","da_mel19","da_locke19","da_galio19","da_aurora19"]},
      {"id":"TR1_1766463325","place":8,"time":"2026-12-16T14:15:00.579Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_leona19","da_malzahar19","da_19_ahri","da_alune19","da_garen19","da_ksante19","da_aphelios19","da_nidalee19","da_drmundo19"]},
      {"id":"TR1_1766457795","place":6,"time":"2026-12-16T13:39:49.219Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_ekko19","da_xayah19","da_wukong19","da_senna19","da_janna19","da_yorick19","da_leesin19","da_akali_truedamage19"]},
      {"id":"TR1_1766432968","place":1,"time":"2026-12-16T10:37:17.914Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_mel19","da_alistar19","da_pyke19","da_bard19","da_locke19","da_galio19","da_aurora19","da_qiyana19"]},
      {"id":"TR1_1766427850","place":6,"time":"2026-12-16T09:51:16.689Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_olaf19","da_kayle19","da_yorick19","da_locke19","da_galio19","da_swain19","da_mel19","da_zeri19"]},
      {"id":"TR1_1766415924","place":4,"time":"2026-12-16T06:35:21.902Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_elise19","da_tibbers19","da_jinx19","da_gwen19","da_aurora19","da_shyvana19","da_lucian19"]}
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
    "player": "ccclight#6372",
    "url": "https://op.gg/tft/summoners/tw/ccclight-6372",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"I","points":23,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:42.716Z"},
    "matches": [
      {"id":"TW2_472461449","place":2,"time":"2026-12-17T00:41:33.900Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_yuumi19","da_lucian19","da_ksante19","da_garen19","da_19_ahri","da_leona19","da_galio19","da_illaoi19","da_nidalee19"]},
      {"id":"TW2_472417633","place":1,"time":"2026-12-16T16:48:39.356Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_lillia19","da_seraphine19_indie","da_kennen19","da_nasus19","da_ksante19","da_twistedfate19","da_vi19","da_zeri19"]},
      {"id":"TW2_472409122","place":6,"time":"2026-12-16T16:16:57.517Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_yunara19","da_lucian19","da_galio19","da_annie19","da_shyvana19","da_jinx19","da_ksante19","da_braum19","da_sona19","da_yuumi19"]},
      {"id":"TW2_472395163","place":5,"time":"2026-12-16T15:39:16.985Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_swain19","da_alistar19","da_mel19","da_bard19","da_pyke19","da_aurora19","da_locke19","da_pyke19"]},
      {"id":"TW2_472376718","place":6,"time":"2026-12-16T15:08:34.290Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_yorick19","da_leona19","da_galio19","da_sett19","da_bard19","da_vi19","da_zeri19","da_rell19","da_drmundo19"]},
      {"id":"TW2_472367014","place":3,"time":"2026-12-16T14:34:44.841Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_gragas19","da_illaoi19","da_samira19","da_vayne19","da_braum19","da_kaisa19","da_galio19"]},
      {"id":"TW2_472352038","place":8,"time":"2026-12-16T14:11:02.964Z","patch":"19.2","comp":"","units":["da_ziggs19","da_olaf19","da_kayle19","da_vi19","da_zeri19","da_ksante19","da_locke19","da_galio19"]},
      {"id":"TW2_472336439","place":7,"time":"2026-12-16T13:40:44.016Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_thresh19","da_ksante19","da_mel19","da_jhin19","da_vladimir19","da_lucian19","da_missfortune19"]},
      {"id":"TW2_472321366","place":3,"time":"2026-12-16T13:04:31.775Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_lucian19","da_19_ahri","da_leona19","da_yuumi19","da_illaoi19","da_ksante19","da_galio19","da_garen19","da_nidalee19"]},
      {"id":"TW2_472309497","place":8,"time":"2026-12-16T12:38:42.703Z","patch":"19.2","comp":"","units":["da_viego19","da_renataglasc19","da_ksante19","da_yone19","da_alune19","da_garen19","da_19_ahri"]},
      {"id":"TW2_472304374","place":8,"time":"2026-12-16T12:12:52.071Z","patch":"19.2","comp":"","units":["da_olaf19","da_kayle19","da_karthus19","da_garen19","da_yorick19","da_viego19","da_mordekaiser19","da_yorick19"]},
      {"id":"TW2_472247975","place":2,"time":"2026-12-16T07:00:45.146Z","patch":"19.2","comp":"","units":["da_jax19","da_ziggs19","da_galio19","da_kayle19","da_swain19","da_bard19","da_rell19","da_ksante19","da_zeri19","da_twistedfate19"]},
      {"id":"TW2_472224858","place":4,"time":"2026-12-16T03:45:39.375Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_leona19","da_yuumi19","da_galio19","da_ksante19","da_lucian19","da_19_ahri","da_garen19","da_illaoi19","da_nidalee19"]},
      {"id":"TW2_472226538","place":6,"time":"2026-12-16T03:11:39.502Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_yuumi19","da_galio19","da_ksante19","da_garen19","da_leona19","da_illaoi19","da_lucian19","da_19_ahri"]},
      {"id":"TW2_472225256","place":8,"time":"2026-12-16T02:41:55.712Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_graves19","da_zac19","da_pyke19","da_vayne19","da_yorick19","da_taric19"]},
      {"id":"TW2_472217193","place":2,"time":"2026-12-16T01:56:59.396Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_jax19","da_kennen19","da_seraphine19_indie","da_nasus19","da_ksante19","da_ziggs19","da_vladimir19","da_vi19"]}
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
    "rank": {"tier":"GRANDMASTER","division":"I","points":458,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:24:52.784Z"},
    "matches": [
      {"id":"TW2_472427524","place":1,"time":"2026-12-16T17:22:58.266Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ksante19","da_leona19","da_alune19","da_ezreal19","da_yone19","da_aphelios19","da_nunu19","da_rell19"]},
      {"id":"TW2_472414543","place":5,"time":"2026-12-16T16:39:27.827Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_gnar19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19"]},
      {"id":"TW2_472379381","place":4,"time":"2026-12-16T15:12:46.353Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_ksante19","da_illaoi19","da_yuumi19","da_lucian19","da_19_ahri","da_leona19","da_garen19","da_mel19"]},
      {"id":"TW2_472351708","place":2,"time":"2026-12-16T14:20:33.493Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ezreal19","da_alune19","da_leona19","da_ksante19","da_yone19","da_aphelios19","da_rell19","da_nunu19"]},
      {"id":"TW2_472334721","place":6,"time":"2026-12-16T13:44:43.613Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_ksante19","da_sett19","da_alune19","da_ezreal19","da_leona19","da_yone19","da_aphelios19","da_nunu19"]},
      {"id":"TW2_472322311","place":2,"time":"2026-12-16T13:07:36.665Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_kayn19","da_ezreal19","da_alune19","da_yone19","da_aphelios19","da_ksante19","da_leona19","da_nunu19"]},
      {"id":"TW2_472286979","place":8,"time":"2026-12-16T11:20:34.348Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_illaoi19","da_kayn19","da_yone19","da_ksante19","da_nunu19","da_aphelios19","da_alune19","da_leona19","da_rell19"]},
      {"id":"TW2_472286374","place":5,"time":"2026-12-16T10:46:45.288Z","patch":"19.2","comp":"","units":["da_draven19","da_illaoi19","da_yorick19","da_braum19","da_vayne19","da_twistedfate19","da_ekko19"]},
      {"id":"TW2_472275731","place":4,"time":"2026-12-16T09:59:34.285Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ksante19","da_yone19","da_alune19","da_nunu19","da_ezreal19","da_leona19","da_aphelios19"]},
      {"id":"TW2_472268884","place":1,"time":"2026-12-16T09:11:28.697Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ksante19","da_alune19","da_yone19","da_aphelios19","da_nunu19","da_leona19","da_rell19"]},
      {"id":"TW2_472259758","place":2,"time":"2026-12-16T08:30:43.590Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ksante19","da_leona19","da_alune19","da_yone19","da_rell19","da_aphelios19","da_nunu19"]},
      {"id":"TW2_472254606","place":1,"time":"2026-12-16T07:36:48.286Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_graves19","da_zac19","da_pyke19","da_yorick19","da_twistedfate19"]},
      {"id":"TW2_472250252","place":1,"time":"2026-12-16T06:53:30.292Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_leona19","da_ksante19","da_alune19","da_yone19","da_aphelios19","da_rakan19","da_nunu19"]},
      {"id":"TW2_472243539","place":5,"time":"2026-12-16T06:13:49.175Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_alune19","da_yone19","da_ksante19","da_leona19","da_aphelios19","da_galio19"]},
      {"id":"TW2_472236868","place":2,"time":"2026-12-16T05:24:51.614Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_yuumi19","da_garen19","da_lucian19","da_illaoi19","da_ksante19","da_leona19","da_19_ahri","da_galio19","da_nidalee19"]},
      {"id":"TW2_472233586","place":7,"time":"2026-12-16T04:51:23.826Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_ksante19","da_kayn19","da_yone19","da_leona19","da_aphelios19","da_alune19","da_rell19","da_sett19","da_nunu19"]},
      {"id":"TW2_472237012","place":6,"time":"2026-12-16T04:14:13.232Z","patch":"19.2","comp":"","units":["da_gragas19","da_19_ahri","da_braum19","da_leona19","da_galio19","da_illaoi19","da_sona19","da_nunu19","da_garen19","da_ksante19"]},
      {"id":"TW2_472225714","place":2,"time":"2026-12-16T03:32:19.717Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ksante19","da_alune19","da_yone19","da_ezreal19","da_aphelios19","da_leona19","da_rell19"]},
      {"id":"TW2_472227319","place":8,"time":"2026-12-16T02:56:13.671Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_ksante19","da_alune19","da_kayn19","da_leona19","da_shyvana19","da_yone19","da_aphelios19"]},
      {"id":"TW2_472227003","place":3,"time":"2026-12-16T02:18:05.009Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_braum19","da_lucian19","da_jinx19","da_galio19","da_yuumi19","da_shyvana19","da_mel19","da_nunu19"]},
      {"id":"TW2_472215027","place":1,"time":"2026-12-16T01:26:03.235Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_olaf19","da_karthus19","da_yorick19","da_braum19","da_kayle19","da_mordekaiser19","da_locke19","da_pyke19","da_viego19","da_nidalee19"]},
      {"id":"TW2_472209357","place":1,"time":"2026-12-16T00:40:27.584Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_ksante19","da_nunu19","da_alune19","da_leona19","da_drmundo19","da_aphelios19","da_yone19","da_sona19"]}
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
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "s1ip#613",
    "url": "https://op.gg/tft/summoners/tw/s1ip-613",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":65,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:50.488Z"},
    "matches": [
      {"id":"TW2_472467610","place":5,"time":"2026-12-17T02:14:58.290Z","patch":"19.2","comp":"Graves · Zac","units":["da_taric19","da_illaoi19","da_yuumi19","da_graves19","da_zac19","da_taliyah19","da_renekton19","da_zoe19"]},
      {"id":"TW2_472279447","place":8,"time":"2026-12-16T10:23:32.949Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_thresh19","da_lucian19","da_mel19","da_galio19","da_jhin19","da_vladimir19","da_rell19"]},
      {"id":"TW2_472271943","place":8,"time":"2026-12-16T09:57:16.375Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_braum19","da_draven19","da_illaoi19","da_olaf19","da_kaisa19","da_swain19","da_vayne19"]},
      {"id":"TW2_472241543","place":2,"time":"2026-12-16T06:02:08.949Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_aurora19","da_alistar19","da_pyke19","da_mel19","da_galio19","da_locke19","da_bard19","da_swain19","da_rell19"]},
      {"id":"TW2_472235829","place":7,"time":"2026-12-16T05:20:47.856Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_braum19","da_annie19","da_lucian19","da_jinx19","da_yuumi19","da_galio19","da_mel19","da_shyvana19"]},
      {"id":"TW2_472235393","place":2,"time":"2026-12-16T04:41:26.762Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_elise19","da_tibbers19","da_jinx19","da_shyvana19","da_gwen19","da_ksante19","da_missfortune19","da_vi19","da_rakan19"]}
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
    "consecutive": true,
    "rank": {"tier":"GRANDMASTER","division":"I","points":161,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:24:55.478Z"},
    "matches": [
      {"id":"TW2_472469319","place":8,"time":"2026-12-17T02:30:16.743Z","patch":"19.2","comp":"","units":["da_ksante19","da_galio19","da_jax19","da_twistedfate19","da_nunu19","da_rell19","da_zeri19","da_drmundo19","da_zeri19"]},
      {"id":"TW2_472460842","place":4,"time":"2026-12-17T01:51:13.830Z","patch":"19.2","comp":"Graves · Zac","units":["da_olaf19","da_kayle19","da_yorick19","da_zac19","da_pyke19","da_graves19","da_locke19","da_taric19","da_zeri19"]},
      {"id":"TW2_472459698","place":2,"time":"2026-12-17T00:58:12.202Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_ksante19","da_swain19","da_braum19","da_draven19","da_illaoi19","da_vayne19","da_twistedfate19","da_kaisa19","da_yorick19"]},
      {"id":"TW2_472225130","place":2,"time":"2026-12-16T02:27:04.704Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_nasus19","da_lillia19","da_seraphine19_indie","da_kennen19","da_ksante19","da_leona19","da_vi19","da_ziggs19"]},
      {"id":"TW2_472210552","place":1,"time":"2026-12-16T01:47:11.102Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_nasus19","da_seraphine19_indie","da_kennen19","da_jax19","da_leona19","da_ksante19","da_vi19"]},
      {"id":"TW2_472205886","place":4,"time":"2026-12-16T01:06:49.608Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_alune19","da_leona19","da_garen19","da_19_ahri","da_ksante19","da_rell19","da_nidalee19","da_drmundo19","da_sona19"]}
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
    "rank": {"tier":"GRANDMASTER","points":195,"observed":"2026-12-16T05:44:42.484Z","source":"op.gg","url":"https://op.gg/tft/leaderboards/ranked?region=tw"},
    "matches": [
      {"id":"TW2_472227878","place":1,"time":"2026-12-16T04:01:14.425Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa Xạ Thuật Sư","units":["da_olaf19","da_kaisa19","da_draven19","da_braum19","da_vayne19","da_swain19","da_illaoi19","da_ksante19","da_twistedfate19"]},
      {"id":"TW2_472224624","place":2,"time":"2026-12-16T03:19:28.864Z","patch":"19.2","compId":"illbeats-draven","comp":"Draven · Kai’Sa Illbeats","units":["da_olaf19","da_braum19","da_illaoi19","da_swain19","da_draven19","da_kaisa19","da_vayne19","da_annie19","da_gragas19"]},
      {"id":"TW2_472225256","place":4,"time":"2026-12-16T02:41:55.712Z","patch":"19.2","compId":"academy-vayne-graves","comp":"Vayne · Graves Dũng Sĩ","units":["da_olaf19","da_taric19","da_gnar19","da_yorick19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_twistedfate19","da_rakan19"]},
      {"id":"TW2_472220231","place":7,"time":"2026-12-16T02:10:29.183Z","patch":"19.2","compId":"malzahar-reroll-3","comp":"Malzahar · Amumu Phi Thường","units":["da_malzahar19","da_neeko19","da_ekko19","da_braum19","da_alune19","da_lux19","da_amumu19"]},
      {"id":"TW2_472212036","place":4,"time":"2026-12-16T01:19:25.127Z","patch":"19.2","compId":"trickshot-draven","comp":"Draven · Kai’Sa Xạ Thuật Sư","units":["da_olaf19","da_draven19","da_swain19","da_illaoi19","da_kaisa19","da_braum19","da_twistedfate19","da_vayne19"]},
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
    "verifiedPatch": "19.2",
    "region": "TW",
    "player": "面三十心四十#tw2",
    "url": "https://op.gg/tft/summoners/tw/%E9%9D%A2%E4%B8%89%E5%8D%81%E5%BF%83%E5%9B%9B%E5%8D%81-tw2",
    "source": "OP.GG",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"II","points":46,"queue":"RANKED_TFT","source":"OP.GG","observed":"2026-12-17T03:25:47.681Z"},
    "matches": [
      {"id":"TW2_472272319","place":1,"time":"2026-12-16T09:19:49.695Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_galio19","da_bard19","da_kayle19","da_yorick19","da_swain19","da_locke19","da_zeri19","da_yunara19","da_mel19"]},
      {"id":"TW2_472265643","place":7,"time":"2026-12-16T08:47:53.786Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_renekton19","da_graves19","da_zac19","da_syndra19","da_braum19","da_taliyah19","da_yuumi19","da_garen19","da_illaoi19"]},
      {"id":"TW2_472259514","place":4,"time":"2026-12-16T08:15:13.523Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_ziggs19","da_galio19","da_bard19","da_kayle19","da_swain19","da_locke19","da_yorick19","da_olaf19"]},
      {"id":"TW2_472201722","place":6,"time":"2026-12-15T22:05:32.078Z","patch":"19.2","comp":"","units":["da_illaoi19","da_leona19","da_lucian19","da_galio19","da_ksante19","da_garen19","da_19_ahri","da_yuumi19"]},
      {"id":"TW2_472206121","place":4,"time":"2026-12-15T21:31:19.199Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_illaoi19","da_olaf19","da_draven19","da_swain19","da_kaisa19","da_vayne19","da_braum19","da_gnar19"]},
      {"id":"TW2_472204048","place":5,"time":"2026-12-15T20:54:51.823Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_lucian19","da_yuumi19","da_illaoi19","da_leona19","da_garen19","da_ksante19","da_19_ahri"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "28 09 19 91 HA#vn2",
    "url": "https://tactics.tools/player/vn/28%2009%2019%2091%20HA/vn2",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":48,"source":"Tactics.tools","observed":"2026-12-17T03:28:51.145068+00:00"},
    "matches": [
      {"id":"VN2_1674675698","place":4,"time":"2026-12-16T15:20:10.704Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_aurora19","da_alistar19","da_pyke19","da_locke19","da_swain19","da_galio19","da_mel19"]},
      {"id":"VN2_1674644099","place":8,"time":"2026-12-16T14:54:32.923Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_bard19","da_mel19","da_aurora19","da_pyke19","da_swain19","da_alistar19","da_locke19"]},
      {"id":"VN2_1674575947","place":1,"time":"2026-12-16T14:09:25.721Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_swain19","da_bard19","da_mel19","da_alistar19","da_pyke19","da_aurora19","da_locke19","da_graves19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Anh Sáu Liều#6666",
    "url": "https://tactics.tools/player/vn/Anh%20S%C3%A1u%20Li%E1%BB%81u/6666",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"MASTER","division":"I","points":39,"source":"Tactics.tools","observed":"2026-12-17T03:28:55.563494+00:00"},
    "matches": [
      {"id":"VN2_1674927529","place":1,"time":"2026-12-16T20:42:16.632Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_lucian19","da_thresh19","da_vladimir19","da_jhin19","da_ksante19","da_mel19","da_missfortune19","da_rakan19"]},
      {"id":"VN2_1674915504","place":6,"time":"2026-12-16T20:05:43.885Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_lucian19","da_thresh19","da_ksante19","da_vladimir19","da_mel19","da_jhin19","da_galio19","da_rell19"]},
      {"id":"VN2_1674899731","place":8,"time":"2026-12-16T19:32:33.003Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_thresh19","da_vladimir19","da_lucian19","da_mel19","da_ksante19","da_missfortune19","da_jhin19","da_nasus19"]},
      {"id":"VN2_1674883429","place":6,"time":"2026-12-16T19:04:24.809Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_thresh19","da_lucian19","da_jhin19","da_mel19","da_vladimir19","da_nasus19","da_galio19","da_rell19"]},
      {"id":"VN2_1674863010","place":1,"time":"2026-12-16T18:15:44.203Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_lucian19","da_thresh19","da_missfortune19","da_vladimir19","da_jhin19","da_mel19","da_galio19","da_ksante19","da_nasus19","da_rell19"]},
      {"id":"VN2_1674838253","place":7,"time":"2026-12-16T17:47:04.211Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_braum19","da_yuumi19","da_annie19","da_galio19","da_jinx19","da_lucian19","da_shyvana19","da_mel19","da_sett19"]},
      {"id":"VN2_1674806951","place":7,"time":"2026-12-16T17:20:32.994Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_lucian19","da_thresh19","da_vladimir19","da_nasus19","da_mel19","da_galio19","da_jhin19"]},
      {"id":"VN2_1674774710","place":4,"time":"2026-12-16T16:45:31.330Z","patch":"19.2","comp":"","units":["da_tibbers19","da_jinx19","da_gwen19","da_twistedfate19","da_drmundo19","da_missfortune19","da_rell19","da_leona19","da_kaisa19"]},
      {"id":"VN2_1674480753","place":3,"time":"2026-12-16T12:34:57.086Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_ksante19","da_jhin19","da_mel19","da_thresh19","da_vladimir19","da_lucian19","da_rakan19"]},
      {"id":"VN2_1674227190","place":1,"time":"2026-12-16T07:19:59.154Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_thresh19","da_ksante19","da_lucian19","da_vladimir19","da_jhin19","da_missfortune19","da_mel19","da_rell19"]},
      {"id":"VN2_1674198053","place":3,"time":"2026-12-16T06:41:30.103Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_graves19","da_gnar19","da_vayne19","da_zac19","da_pyke19","da_twistedfate19","da_yorick19","da_rakan19"]},
      {"id":"VN2_1674166545","place":7,"time":"2026-12-16T06:09:27.629Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_lucian19","da_nasus19","da_ksante19","da_thresh19","da_galio19","da_vladimir19","da_jhin19","da_mel19","da_bard19"]},
      {"id":"VN2_1674145818","place":8,"time":"2026-12-16T05:47:24.665Z","patch":"19.2","comp":"","units":["da_nasus19","da_thresh19","da_galio19","da_ksante19","da_lucian19","da_mel19","da_vladimir19","da_missfortune19"]},
      {"id":"VN2_1673945941","place":3,"time":"2026-12-15T21:12:41.596Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_galio19","da_thresh19","da_vladimir19","da_nasus19","da_lucian19","da_jhin19","da_mel19","da_smeech19"]}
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
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Babyasasin#2310",
    "url": "https://tactics.tools/player/vn/Babyasasin/2310",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":15,"source":"Tactics.tools","observed":"2026-12-17T03:28:51.441110+00:00"},
    "matches": [
      {"id":"VN2_1674774637","place":8,"time":"2026-12-16T16:41:44.747Z","patch":"19.2","comp":"","units":["da_taric19","da_kayn19","da_leona19","da_ekko19","da_yasuo19","da_ksante19","da_graves19","da_yone19"]},
      {"id":"VN2_1674727514","place":1,"time":"2026-12-16T16:00:48.918Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_jhin19","da_thresh19","da_lucian19","da_vladimir19","da_mel19","da_nasus19","da_ksante19","da_galio19","da_smeech19","da_missfortune19"]},
      {"id":"VN2_1674593968","place":1,"time":"2026-12-16T14:20:22.747Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_mel19","da_galio19","da_thresh19","da_jhin19","da_vladimir19","da_smeech19","da_lucian19","da_ksante19"]},
      {"id":"VN2_1674219986","place":7,"time":"2026-12-16T07:24:09.824Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_kaisa19","da_illaoi19","da_galio19","da_braum19","da_gragas19","da_lucian19"]},
      {"id":"VN2_1674171730","place":5,"time":"2026-12-16T06:17:51.769Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_galio19","da_thresh19","da_lucian19","da_vladimir19","da_mel19","da_jhin19","da_nunu19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Bắc Minh Hữu Ngư#lovet",
    "url": "https://tactics.tools/player/vn/B%E1%BA%AFc%20Minh%20H%E1%BB%AFu%20Ng%C6%B0/lovet",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":43,"source":"Tactics.tools","observed":"2026-12-17T03:28:47.502868+00:00"},
    "matches": [
      {"id":"VN2_1674635194","place":6,"time":"2026-12-16T14:45:11.383Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_jhin19","da_nasus19","da_thresh19","da_vladimir19","da_galio19","da_lucian19","da_mel19","da_ksante19","da_bard19"]},
      {"id":"VN2_1674582828","place":7,"time":"2026-12-16T14:13:46.050Z","patch":"19.2","comp":"","units":["da_garen19","da_alune19","da_malzahar19","da_ksante19","da_yone19","da_drmundo19","da_19_ahri","da_leona19"]},
      {"id":"VN2_1674546254","place":3,"time":"2026-12-16T13:36:07.080Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_garen19","da_karthus19","da_alune19","da_drmundo19","da_leona19","da_yone19","da_19_ahri","da_ksante19"]},
      {"id":"VN2_1674522063","place":8,"time":"2026-12-16T13:11:12.414Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_alune19","da_malzahar19","da_leona19","da_19_ahri","da_drmundo19","da_ksante19","da_yone19","da_garen19"]},
      {"id":"VN2_1674492532","place":8,"time":"2026-12-16T12:42:33.333Z","patch":"19.2","comp":"","units":["da_lillia19","da_alune19","da_malzahar19","da_ksante19","da_viego19","da_19_ahri","da_yone19","da_garen19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "BF ĐẹpTraiChimTo#0808",
    "url": "https://tactics.tools/player/vn/BF%20%C4%90%E1%BA%B9pTraiChimTo/0808",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"III","points":11,"source":"Tactics.tools","observed":"2026-12-17T03:28:49.174240+00:00"},
    "matches": [
      {"id":"VN2_1674654577","place":4,"time":"2026-12-16T15:04:05.312Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_lucian19","da_galio19","da_ksante19","da_leona19","da_yuumi19","da_garen19","da_19_ahri","da_smeech19"]},
      {"id":"VN2_1674607149","place":1,"time":"2026-12-16T14:26:26.780Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_lucian19","da_leona19","da_illaoi19","da_19_ahri","da_galio19","da_yuumi19","da_ksante19","da_garen19"]},
      {"id":"VN2_1674552572","place":2,"time":"2026-12-16T13:42:30.939Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_nasus19","da_jax19","da_lillia19","da_seraphine19_indie","da_kennen19","da_leona19","da_ksante19","da_bard19"]},
      {"id":"VN2_1674515475","place":5,"time":"2026-12-16T13:07:39.695Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_galio19","da_locke19","da_swain19","da_bard19","da_kayle19","da_yorick19","da_mel19"]},
      {"id":"VN2_1674480396","place":1,"time":"2026-12-16T12:30:48.978Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_19_ahri","da_leona19","da_yuumi19","da_ksante19","da_garen19","da_lucian19","da_galio19","da_smeech19"]},
      {"id":"VN2_1674448778","place":7,"time":"2026-12-16T11:58:57.791Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_locke19","da_pyke19","da_galio19","da_aurora19","da_bard19","da_swain19","da_mel19"]},
      {"id":"VN2_1674194362","place":4,"time":"2026-12-16T06:48:39.493Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_bard19","da_alistar19","da_pyke19","da_aurora19","da_locke19","da_mel19","da_galio19"]},
      {"id":"VN2_1674170378","place":7,"time":"2026-12-16T06:14:01.411Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_locke19","da_galio19","da_pyke19","da_bard19","da_alistar19","da_mel19","da_aurora19","da_swain19"]},
      {"id":"VN2_1674128081","place":4,"time":"2026-12-16T05:10:14.612Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_swain19","da_alistar19","da_pyke19","da_aurora19","da_mel19","da_bard19","da_locke19"]},
      {"id":"VN2_1674098727","place":5,"time":"2026-12-16T04:44:24.962Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_aurora19","da_galio19","da_alistar19","da_pyke19","da_locke19","da_bard19","da_mel19"]}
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
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Chosen1#iocok",
    "url": "https://tactics.tools/player/vn/Chosen1/iocok",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":825,"source":"Tactics.tools","observed":"2026-12-17T03:25:55.051607+00:00"},
    "matches": [
      {"id":"VN2_1675044798","place":6,"time":"2026-12-17T03:08:03.247Z","patch":"19.2","comp":"","units":["da_jax19","da_lillia19","da_nasus19","da_kennen19","da_seraphine19_indie","da_sett19","da_elise19"]},
      {"id":"VN2_1675020715","place":3,"time":"2026-12-17T02:28:45.131Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_lux19","da_lillia19","da_evelynn19","da_gragas19","da_kennen19","da_ekko19","da_akali_truedamage19","da_aurora19"]},
      {"id":"VN2_1675004607","place":6,"time":"2026-12-17T01:52:50.604Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_gragas19","da_elise19","da_draven19","da_kaisa19","da_illaoi19","da_braum19","da_vayne19"]},
      {"id":"VN2_1674985925","place":3,"time":"2026-12-17T01:13:06.279Z","patch":"19.2","comp":"","units":["da_kennen19","da_jax19","da_lillia19","da_ksante19","da_seraphine19_indie","da_leona19","da_zeri19","da_vi19"]},
      {"id":"VN2_1674979567","place":8,"time":"2026-12-17T00:40:30.816Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_olaf19","da_braum19","da_kaisa19","da_illaoi19","da_swain19","da_twistedfate19"]},
      {"id":"VN2_1674965916","place":1,"time":"2026-12-16T23:58:02.198Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_lucian19","da_ksante19","da_galio19","da_jhin19","da_vladimir19","da_mel19","da_smeech19"]},
      {"id":"VN2_1674962647","place":2,"time":"2026-12-16T23:20:31.897Z","patch":"19.2","comp":"","units":["da_illaoi19","da_garen19","da_19_ahri","da_ksante19","da_lucian19","da_yuumi19","da_galio19","da_leona19","da_smeech19","da_sona19"]},
      {"id":"VN2_1674960291","place":2,"time":"2026-12-16T22:34:20.556Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_yuumi19","da_lucian19","da_galio19","da_jinx19","da_braum19","da_shyvana19","da_mel19","da_smeech19"]},
      {"id":"VN2_1674950241","place":2,"time":"2026-12-16T21:59:32.715Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_ksante19","da_lucian19","da_garen19","da_yuumi19","da_leona19","da_illaoi19","da_19_ahri","da_rakan19"]},
      {"id":"VN2_1674937423","place":2,"time":"2026-12-16T21:15:30.767Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_ekko19","da_kennen19","da_qiyana19","da_evelynn19","da_gragas19","da_ksante19","da_graves19"]},
      {"id":"VN2_1674930257","place":4,"time":"2026-12-16T20:37:43.526Z","patch":"19.2","comp":"","units":["da_yuumi19","da_galio19","da_ksante19","da_19_ahri","da_lucian19","da_leona19","da_garen19","da_illaoi19","da_nidalee19"]},
      {"id":"VN2_1674918222","place":4,"time":"2026-12-16T20:00:37.482Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_olaf19","da_graves19","da_zac19","da_pyke19","da_vayne19","da_yorick19","da_twistedfate19"]},
      {"id":"VN2_1674897899","place":8,"time":"2026-12-16T19:37:42.590Z","patch":"19.2","comp":"","units":["da_neeko19","da_lillia19","da_seraphine19_indie","da_gragas19","da_ekko19","da_akalikda19"]},
      {"id":"VN2_1674885526","place":3,"time":"2026-12-16T18:57:37.986Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_ksante19","da_yuumi19","da_lucian19","da_galio19","da_garen19","da_leona19","da_19_ahri","da_smeech19"]},
      {"id":"VN2_1674864362","place":6,"time":"2026-12-16T18:26:05.747Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_wukong19","da_ksante19","da_drmundo19","da_alune19","da_janna19","da_missfortune19","da_leesin19","da_leona19"]},
      {"id":"VN2_1674836240","place":2,"time":"2026-12-16T17:42:31.517Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_gragas19","da_evelynn19","da_samira19","da_qiyana19","da_kennen19","da_ekko19","da_ksante19","da_aurora19"]},
      {"id":"VN2_1674799647","place":4,"time":"2026-12-16T17:06:15.538Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_kennen19","da_qiyana19","da_evelynn19","da_ekko19","da_samira19","da_gragas19","da_ksante19"]},
      {"id":"VN2_1674751925","place":2,"time":"2026-12-16T16:24:16.926Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_kennen19","da_gragas19","da_qiyana19","da_ekko19","da_evelynn19","da_aurora19","da_ksante19","da_akali_truedamage19","da_rell19"]},
      {"id":"VN2_1674722121","place":5,"time":"2026-12-16T15:51:14.017Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_19_ahri","da_leona19","da_yuumi19","da_garen19","da_ksante19","da_illaoi19","da_galio19","da_smeech19","da_lucian19"]},
      {"id":"VN2_1674674097","place":2,"time":"2026-12-16T15:12:46.504Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_elise19","da_xayah19","da_jinx19","da_wukong19","da_shyvana19","da_nunu19","da_leesin19","da_janna19","da_malzahar19","da_sona19"]},
      {"id":"VN2_1674617701","place":6,"time":"2026-12-16T14:38:57.622Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_19_ahri","da_ksante19","da_galio19","da_garen19","da_lucian19","da_yuumi19","da_leona19"]},
      {"id":"VN2_1674476572","place":2,"time":"2026-12-16T12:28:47.910Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_alistar19","da_pyke19","da_aurora19","da_locke19","da_galio19","da_mel19","da_bard19","da_rell19","da_zeri19"]},
      {"id":"VN2_1674419397","place":7,"time":"2026-12-16T11:11:21.380Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_swain19","da_vayne19","da_braum19","da_illaoi19","da_kaisa19","da_draven19","da_olaf19"]},
      {"id":"VN2_1674379806","place":4,"time":"2026-12-16T10:32:55.965Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_alistar19","da_pyke19","da_galio19","da_bard19","da_aurora19","da_mel19","da_locke19","da_swain19","da_rakan19"]},
      {"id":"VN2_1674280890","place":4,"time":"2026-12-16T08:35:12.741Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_lucian19","da_jinx19","da_braum19","da_shyvana19","da_yuumi19","da_galio19","da_mel19"]},
      {"id":"VN2_1674206800","place":1,"time":"2026-12-16T07:07:44.327Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_ekko19","da_senna19","da_kennen19","da_amumu19","da_yasuo19","da_missfortune19","da_akali_truedamage19","da_viego19","da_nidalee19","da_garen19","da_rell19"]},
      {"id":"VN2_1674186040","place":4,"time":"2026-12-16T06:27:10.169Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_thresh19","da_jhin19","da_galio19","da_mel19","da_vladimir19","da_lucian19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "CoachTFT Huy1#1811",
    "url": "https://tactics.tools/player/vn/CoachTFT%20Huy1/1811",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1028,"source":"Tactics.tools","observed":"2026-12-17T03:25:52.682844+00:00"},
    "matches": [
      {"id":"VN2_1675049329","place":6,"time":"2026-12-17T03:12:57.549Z","patch":"19.2","comp":"","units":["da_taric19","da_renekton19","da_seraphine19_indie","da_ashe19","da_illaoi19","da_zac19","da_syndra19","da_jax19"]},
      {"id":"VN2_1675020715","place":2,"time":"2026-12-17T02:28:45.131Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_kaisa19","da_swain19","da_olaf19","da_illaoi19","da_draven19","da_braum19","da_twistedfate19","da_vayne19","da_nunu19"]},
      {"id":"VN2_1674844622","place":4,"time":"2026-12-16T17:58:12.568Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_yone19","da_ksante19","da_leona19","da_alistar19","da_alune19","da_rell19","da_aphelios19"]},
      {"id":"VN2_1674818430","place":4,"time":"2026-12-16T17:23:06.779Z","patch":"19.2","comp":"","units":["da_nasus19","da_jhin19","da_vladimir19","da_thresh19","da_yuumi19","da_renataglasc19","da_shyvana19","da_ksante19","da_garen19"]},
      {"id":"VN2_1674782508","place":5,"time":"2026-12-16T16:53:50.144Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_swain19","da_lulu19","da_tristana19","da_teemo19","da_garen19"]},
      {"id":"VN2_1674725464","place":6,"time":"2026-12-16T15:59:19.221Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_garen19","da_alune19","da_viego19","da_leona19","da_ksante19","da_yone19","da_19_ahri","da_drmundo19","da_aphelios19"]},
      {"id":"VN2_1674684019","place":6,"time":"2026-12-16T15:21:00.131Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_olaf19","da_alistar19","da_kayle19","da_yorick19","da_nidalee19","da_mordekaiser19","da_gnar19","da_viego19","da_ksante19"]},
      {"id":"VN2_1674630051","place":1,"time":"2026-12-16T14:40:42.870Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_illaoi19","da_ksante19","da_drmundo19","da_sona19","da_yone19","da_alune19","da_aphelios19","da_nunu19","da_leona19"]},
      {"id":"VN2_1674579429","place":1,"time":"2026-12-16T14:02:08.325Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_bard19","da_galio19","da_alistar19","da_pyke19","da_mel19","da_aurora19","da_rakan19","da_locke19"]},
      {"id":"VN2_1674536218","place":4,"time":"2026-12-16T13:25:58.695Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_galio19","da_nunu19","da_vi19","da_smeech19","da_gragas19","da_leona19","da_drmundo19","da_jax19","da_zeri19"]},
      {"id":"VN2_1674360067","place":1,"time":"2026-12-16T09:51:48.428Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_yuumi19","da_lucian19","da_jinx19","da_braum19","da_galio19","da_gwen19","da_shyvana19","da_rakan19"]},
      {"id":"VN2_1674322085","place":2,"time":"2026-12-16T09:10:31.541Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_ekko19","da_leona19","da_gragas19","da_twistedfate19","da_graves19","da_yasuo19"]},
      {"id":"VN2_1674283456","place":1,"time":"2026-12-16T08:26:27.905Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_leona19","da_viego19","da_alune19","da_19_ahri","da_garen19","da_aphelios19","da_ksante19","da_nidalee19"]},
      {"id":"VN2_1674257170","place":4,"time":"2026-12-16T07:56:17.426Z","patch":"19.2","comp":"","units":["da_sett19","da_malzahar19","da_leona19","da_alune19","da_ksante19","da_19_ahri","da_garen19","da_drmundo19"]},
      {"id":"VN2_1674144739","place":4,"time":"2026-12-16T05:43:37.711Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_taric19","da_ashe19","da_renekton19","da_zac19","da_pyke19","da_graves19","da_taliyah19","da_sett19"]},
      {"id":"VN2_1674122284","place":2,"time":"2026-12-16T05:02:05.504Z","patch":"19.2","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_lulu19","da_seraphine19_indie","da_tristana19","da_swain19","da_teemo19","da_garen19","da_nunu19"]},
      {"id":"VN2_1673962798","place":2,"time":"2026-12-15T22:08:09.576Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_galio19","da_leona19","da_gragas19","da_vi19","da_drmundo19","da_nunu19","da_zeri19","da_smeech19","da_jax19"]},
      {"id":"VN2_1673947821","place":5,"time":"2026-12-15T21:05:48.396Z","patch":"19.2","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_lulu19","da_tristana19","da_swain19","da_nidalee19","da_teemo19","da_garen19"]}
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
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "CuaC3n#vn2",
    "url": "https://tactics.tools/player/vn/CuaC3n/vn2",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":0,"source":"Tactics.tools","observed":"2026-12-17T03:28:54.737479+00:00"},
    "matches": [
      {"id":"VN2_1674384673","place":8,"time":"2026-12-16T10:38:26.992Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_kennen19","da_nasus19","da_seraphine19_indie","da_ksante19","da_leona19"]},
      {"id":"VN2_1674337571","place":7,"time":"2026-12-16T09:35:14.070Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_leona19","da_gragas19","da_nunu19","da_zeri19","da_ezreal19","da_galio19","da_bard19","da_drmundo19","da_vi19"]},
      {"id":"VN2_1674309394","place":4,"time":"2026-12-16T09:02:53.096Z","patch":"19.2","comp":"","units":["da_elise19","da_annie19","da_shyvana19","da_jinx19","da_gwen19","da_aurora19","da_mel19","da_tibbers19"]},
      {"id":"VN2_1674283098","place":5,"time":"2026-12-16T08:24:01.275Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_lucian19","da_braum19","da_shyvana19","da_jinx19","da_galio19","da_yuumi19","da_mel19","da_rakan19"]},
      {"id":"VN2_1674250249","place":7,"time":"2026-12-16T07:54:14.576Z","patch":"19.2","comp":"","units":["da_olaf19","da_gnar19","da_vayne19","da_pyke19","da_graves19","da_zac19","da_kayle19","da_twistedfate19","da_taric19"]},
      {"id":"VN2_1674217776","place":5,"time":"2026-12-16T07:19:57.384Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_mel19","da_ksante19","da_thresh19","da_galio19","da_jhin19","da_vladimir19","da_lucian19"]},
      {"id":"VN2_1674192947","place":6,"time":"2026-12-16T06:48:19.360Z","patch":"19.2","comp":"","units":["da_leona19","da_ksante19","da_mel19","da_19_ahri","da_swain19","da_garen19","da_galio19","da_rell19"]},
      {"id":"VN2_1674171793","place":7,"time":"2026-12-16T06:17:32.359Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_lucian19","da_ksante19","da_nasus19","da_jhin19","da_galio19","da_thresh19","da_vladimir19","da_mel19"]}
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
    "url": "https://tactics.tools/player/vn/Dasno/0602",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1140,"source":"Tactics.tools","observed":"2026-12-17T03:25:51.177504+00:00"},
    "matches": [
      {"id":"VN2_1675056401","place":2,"time":"2026-12-17T03:23:14.529Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_kennen19","da_nasus19","da_seraphine19_indie","da_jax19","da_ksante19","da_vi19","da_vladimir19","da_zeri19"]},
      {"id":"VN2_1675035229","place":4,"time":"2026-12-17T02:45:38.275Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_ksante19","da_xayah19","da_wukong19","da_leona19","da_janna19","da_missfortune19","da_alune19","da_drmundo19","da_leesin19"]},
      {"id":"VN2_1674767817","place":5,"time":"2026-12-16T16:39:26.657Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_samira19","da_vayne19","da_pyke19","da_taric19","da_yorick19","da_zac19","da_graves19","da_twistedfate19"]},
      {"id":"VN2_1674735761","place":7,"time":"2026-12-16T16:09:22.883Z","patch":"19.2","comp":"","units":["da_braum19","da_ksante19","da_leona19","da_neeko19","da_ekko19","da_alune19","da_malzahar19"]},
      {"id":"VN2_1674681723","place":2,"time":"2026-12-16T15:25:29.550Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_yuumi19","da_illaoi19","da_garen19","da_lucian19","da_leona19","da_ksante19","da_19_ahri","da_galio19","da_smeech19"]},
      {"id":"VN2_1674629957","place":5,"time":"2026-12-16T14:53:14.697Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_ksante19","da_wukong19","da_leona19","da_alune19","da_janna19","da_missfortune19","da_leesin19"]},
      {"id":"VN2_1674588005","place":1,"time":"2026-12-16T14:10:26.362Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_swain19","da_olaf19","da_kayle19","da_bard19","da_mel19","da_yorick19","da_rell19","da_twistedfate19","da_vayne19"]},
      {"id":"VN2_1674536218","place":1,"time":"2026-12-16T13:25:58.695Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_wukong19","da_ksante19","da_janna19","da_alune19","da_leona19","da_missfortune19","da_leesin19","da_rell19"]},
      {"id":"VN2_1674499712","place":5,"time":"2026-12-16T12:56:12.730Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_evelynn19","da_kennen19","da_gragas19","da_ekko19","da_ksante19"]},
      {"id":"VN2_1674462794","place":1,"time":"2026-12-16T12:13:35.885Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_lillia19","da_jax19","da_kennen19","da_seraphine19_indie","da_nasus19","da_tibbers19","da_ksante19","da_vladimir19","da_vi19"]},
      {"id":"VN2_1674386072","place":2,"time":"2026-12-16T10:23:27.015Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_gnar19","da_olaf19","da_vayne19","da_pyke19","da_zac19","da_yorick19","da_graves19","da_twistedfate19","da_rell19"]},
      {"id":"VN2_1674349474","place":1,"time":"2026-12-16T09:45:34.421Z","patch":"19.2","comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_amumu19","da_draven19","da_braum19","da_gragas19","da_vayne19","da_kaisa19","da_twistedfate19","da_rell19"]},
      {"id":"VN2_1674323315","place":4,"time":"2026-12-16T09:14:23.952Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_kayle19","da_bard19","da_mel19","da_locke19","da_yorick19","da_swain19","da_olaf19"]},
      {"id":"VN2_1674280890","place":2,"time":"2026-12-16T08:35:12.741Z","patch":"19.2","comp":"Vayne · 4 Xạ Thuật Sư","compId":"rock-trickshot","units":["da_gnar19","da_yorick19","da_draven19","da_olaf19","da_vayne19","da_vi19","da_braum19","da_vayne19","da_twistedfate19"]},
      {"id":"VN2_1674254597","place":7,"time":"2026-12-16T08:03:48.095Z","patch":"19.2","comp":"Graves · Zac","units":["da_graves19","da_zac19","da_zoe19","da_illaoi19","da_taliyah19","da_renekton19","da_yuumi19","da_taric19"]},
      {"id":"VN2_1674224066","place":2,"time":"2026-12-16T07:21:20.348Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_galio19","da_swain19","da_kayle19","da_yorick19","da_locke19","da_bard19","da_mel19","da_ksante19","da_smeech19"]},
      {"id":"VN2_1674187622","place":1,"time":"2026-12-16T06:36:04.776Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_garen19","da_19_ahri","da_leona19","da_illaoi19","da_lucian19","da_ksante19","da_yuumi19","da_nidalee19","da_smeech19"]},
      {"id":"VN2_1674161386","place":5,"time":"2026-12-16T05:56:49.435Z","patch":"19.2","comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_braum19","da_samira19","da_draven19","da_gragas19","da_ekko19","da_kaisa19","da_yorick19","da_vayne19"]},
      {"id":"VN2_1674136335","place":6,"time":"2026-12-16T05:26:44.718Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_alistar19","da_pyke19","da_aurora19","da_locke19","da_bard19","da_mel19","da_swain19"]},
      {"id":"VN2_1674107926","place":4,"time":"2026-12-16T04:56:03.738Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_19_ahri","da_leona19","da_ksante19","da_yuumi19","da_garen19","da_illaoi19","da_galio19","da_lucian19"]},
      {"id":"VN2_1673962798","place":1,"time":"2026-12-15T22:08:09.576Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_kennen19","da_lillia19","da_nasus19","da_seraphine19_indie","da_jax19","da_leona19","da_vi19","da_vladimir19"]},
      {"id":"VN2_1673960185","place":1,"time":"2026-12-15T21:26:41.240Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_ekko19","da_kennen19","da_qiyana19","da_gragas19","da_evelynn19","da_aurora19","da_ksante19","da_graves19","da_lillia19","da_yone19"]}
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
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "FEEDLATAO#2508",
    "url": "https://tactics.tools/player/vn/FEEDLATAO/2508",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1079,"source":"Tactics.tools","observed":"2026-12-17T03:25:51.342496+00:00"},
    "matches": [
      {"id":"VN2_1675038331","place":1,"time":"2026-12-17T02:49:22.810Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_kennen19","da_qiyana19","da_gragas19","da_evelynn19","da_ekko19","da_ksante19","da_graves19","da_pyke19","da_aurora19"]},
      {"id":"VN2_1675025004","place":8,"time":"2026-12-17T02:21:40.689Z","patch":"19.2","comp":"","units":["da_illaoi19","da_galio19","da_bard19","da_mel19","da_ksante19","da_zoe19","da_jax19"]},
      {"id":"VN2_1674997660","place":4,"time":"2026-12-17T01:37:23.015Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_olaf19","da_yorick19","da_swain19","da_kayle19","da_viego19","da_locke19","da_nidalee19","da_garen19","da_mordekaiser19"]},
      {"id":"VN2_1674985729","place":5,"time":"2026-12-17T00:59:11.152Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_olaf19","da_viego19","da_karthus19","da_kayle19","da_swain19","da_locke19","da_yorick19","da_garen19","da_mordekaiser19"]},
      {"id":"VN2_1674836240","place":1,"time":"2026-12-16T17:42:31.517Z","patch":"19.2","comp":"Kayle · Mordekaiser Pentakill","compId":"pentakill","units":["da_olaf19","da_kayle19","da_viego19","da_yorick19","da_mordekaiser19","da_twistedfate19","da_gnar19","da_karthus19","da_rakan19"]},
      {"id":"VN2_1674809454","place":7,"time":"2026-12-16T17:17:06.947Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_tibbers19","da_galio19","da_jinx19","da_shyvana19","da_xayah19","da_senna19","da_twistedfate19"]},
      {"id":"VN2_1674767817","place":6,"time":"2026-12-16T16:39:26.657Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_swain19","da_alistar19","da_galio19","da_pyke19","da_aurora19","da_bard19","da_locke19","da_mel19","da_pyke19"]},
      {"id":"VN2_1674722121","place":4,"time":"2026-12-16T15:51:14.017Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_elise19","da_tibbers19","da_jinx19","da_shyvana19","da_leona19","da_gwen19","da_aurora19","da_drmundo19"]},
      {"id":"VN2_1674666044","place":2,"time":"2026-12-16T15:05:43.517Z","patch":"19.2","comp":"","units":["da_kennen19","da_lillia19","da_seraphine19_indie","da_nasus19","da_ksante19","da_jax19","da_leona19","da_vi19","da_bard19"]},
      {"id":"VN2_1674419397","place":3,"time":"2026-12-16T11:11:21.380Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_kennen19","da_jax19","da_lillia19","da_seraphine19_indie","da_ksante19","da_nasus19","da_leona19","da_vi19"]},
      {"id":"VN2_1674389356","place":4,"time":"2026-12-16T10:32:04.309Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_gragas19","da_qiyana19","da_evelynn19","da_kennen19","da_ekko19","da_aurora19","da_graves19","da_leona19"]},
      {"id":"VN2_1674360067","place":3,"time":"2026-12-16T09:51:48.428Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_yone19","da_alune19","da_aphelios19","da_leona19","da_ksante19","da_ezreal19","da_drmundo19"]},
      {"id":"VN2_1674326716","place":6,"time":"2026-12-16T09:30:18.946Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_thresh19","da_lucian19","da_galio19","da_vladimir19","da_mel19","da_jhin19"]},
      {"id":"VN2_1674299275","place":6,"time":"2026-12-16T08:44:26.555Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_malzahar19","da_yone19","da_leona19","da_alune19","da_ksante19","da_garen19","da_viego19"]},
      {"id":"VN2_1674257669","place":3,"time":"2026-12-16T08:08:05.761Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_kayle19","da_bard19","da_galio19","da_olaf19","da_yorick19","da_swain19","da_locke19","da_rell19","da_mel19"]},
      {"id":"VN2_1674107926","place":1,"time":"2026-12-16T04:56:03.738Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_kayn19","da_alune19","da_yone19","da_aphelios19","da_ksante19","da_leona19","da_renekton19","da_rakan19","da_sona19"]},
      {"id":"VN2_1674087746","place":5,"time":"2026-12-16T04:20:53.467Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_galio19","da_shyvana19","da_braum19","da_jinx19","da_mel19","da_bard19","da_yuumi19","da_senna19"]},
      {"id":"VN2_1674076008","place":8,"time":"2026-12-16T03:47:55.611Z","patch":"19.2","comp":"","units":["da_leona19","da_ksante19","da_garen19","da_swain19","da_19_ahri","da_mel19","da_nunu19","da_drmundo19"]},
      {"id":"VN2_1674045021","place":1,"time":"2026-12-16T03:00:52.202Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_thresh19","da_ksante19","da_lucian19","da_vladimir19","da_jhin19","da_mel19","da_rakan19","da_nidalee19"]},
      {"id":"VN2_1674006764","place":1,"time":"2026-12-16T02:19:47.630Z","patch":"19.2","comp":"","units":["da_elise19","da_malzahar19","da_shyvana19","da_nunu19","da_baronnashor19","da_sona19","da_jinx19","da_rakan19","da_garen19"]},
      {"id":"VN2_1673995558","place":6,"time":"2026-12-16T01:46:45.691Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_olaf19","da_bard19","da_kayle19","da_locke19","da_swain19","da_mel19","da_yorick19","da_twistedfate19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "FRB TDD111#0111",
    "url": "https://tactics.tools/player/vn/FRB%20TDD111/0111",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1344,"source":"Tactics.tools","observed":"2026-12-17T03:25:49.358331+00:00"},
    "matches": [
      {"id":"VN2_1675045127","place":3,"time":"2026-12-17T02:57:26.098Z","patch":"19.2","comp":"","units":["da_ksante19","da_illaoi19","da_galio19","da_yuumi19","da_lucian19","da_garen19","da_leona19","da_drmundo19","da_nidalee19"]},
      {"id":"VN2_1675023265","place":5,"time":"2026-12-17T02:18:29.807Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_ksante19","da_jax19","da_seraphine19_indie","da_kennen19","da_lillia19","da_nasus19","da_vi19"]},
      {"id":"VN2_1674412016","place":1,"time":"2026-12-16T10:55:24.298Z","patch":"19.2","comp":"","units":["da_lillia19","da_qiyana19","da_ekko19","da_evelynn19","da_gragas19","da_leona19","da_aurora19","da_neeko19"]},
      {"id":"VN2_1674366981","place":3,"time":"2026-12-16T10:12:38.755Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_nasus19","da_seraphine19_indie","da_ksante19","da_lillia19","da_leona19","da_kennen19","da_vi19"]},
      {"id":"VN2_1674324992","place":3,"time":"2026-12-16T09:23:46.467Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_kennen19","da_senna19","da_amumu19","da_ekko19","da_yasuo19","da_jinx19","da_yone19","da_akali_truedamage19","da_leona19"]},
      {"id":"VN2_1674299275","place":1,"time":"2026-12-16T08:44:26.555Z","patch":"19.2","comp":"","units":["da_lillia19","da_gragas19","da_seraphine19_indie","da_evelynn19","da_neeko19","da_leona19","da_ekko19","da_rell19","da_akalikda19"]},
      {"id":"VN2_1674257669","place":5,"time":"2026-12-16T08:08:05.761Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_yuumi19","da_jinx19","da_mel19","da_braum19","da_annie19","da_shyvana19","da_galio19","da_lucian19"]},
      {"id":"VN2_1674217830","place":1,"time":"2026-12-16T07:21:46.434Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_draven19","da_braum19","da_swain19","da_illaoi19","da_vayne19","da_kaisa19","da_gnar19"]},
      {"id":"VN2_1674167282","place":4,"time":"2026-12-16T06:07:50.130Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_gragas19","da_lillia19","da_evelynn19","da_kennen19","da_ekko19","da_graves19"]},
      {"id":"VN2_1674136335","place":1,"time":"2026-12-16T05:26:44.718Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_yorick19","da_bard19","da_kayle19","da_galio19","da_locke19","da_swain19","da_mel19","da_olaf19","da_rakan19","da_smeech19"]},
      {"id":"VN2_1674107926","place":5,"time":"2026-12-16T04:56:03.738Z","patch":"19.2","comp":"","units":["da_illaoi19","da_lucian19","da_garen19","da_yuumi19","da_nidalee19","da_drmundo19","da_galio19","da_leona19"]},
      {"id":"VN2_1674085168","place":4,"time":"2026-12-16T04:05:55.008Z","patch":"19.2","comp":"Graves · Zac","units":["da_taric19","da_syndra19","da_renekton19","da_zac19","da_pyke19","da_graves19","da_taliyah19","da_nidalee19","da_nunu19"]},
      {"id":"VN2_1674049285","place":2,"time":"2026-12-16T03:16:11.484Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_galio19","da_shyvana19","da_lucian19","da_jinx19","da_braum19","da_annie19","da_mel19","da_yuumi19","da_smeech19"]},
      {"id":"VN2_1674024157","place":2,"time":"2026-12-16T02:32:57.783Z","patch":"19.2","comp":"","units":["da_ziggs19","da_kobuko19","da_tristana19","da_lulu19","da_seraphine19_indie","da_swain19","da_garen19","da_teemo19","da_rell19","da_rakan19"]}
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
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "HwU#4027",
    "url": "https://tactics.tools/player/vn/HwU/4027",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":0,"source":"Tactics.tools","observed":"2026-12-17T03:28:53.154829+00:00"},
    "matches": [
      {"id":"VN2_1674437633","place":5,"time":"2026-12-16T11:39:32.764Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_nasus19","da_jhin19","da_thresh19","da_ksante19","da_vladimir19","da_lucian19","da_mel19","da_rell19"]},
      {"id":"VN2_1674389232","place":8,"time":"2026-12-16T10:32:12.480Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_jhin19","da_thresh19","da_lucian19","da_vladimir19","da_galio19","da_mel19","da_ksante19"]},
      {"id":"VN2_1674361125","place":3,"time":"2026-12-16T09:54:42.306Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_vladimir19","da_galio19","da_mel19","da_lucian19","da_ksante19","da_jhin19","da_rell19"]},
      {"id":"VN2_1674324807","place":7,"time":"2026-12-16T09:23:52.517Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_lucian19","da_mel19","da_thresh19","da_galio19","da_vladimir19","da_jhin19","da_samira19"]},
      {"id":"VN2_1674289741","place":1,"time":"2026-12-16T08:44:18.568Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_lucian19","da_galio19","da_thresh19","da_mel19","da_vladimir19","da_jhin19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Life Next#vn2",
    "url": "https://tactics.tools/player/vn/Life%20Next/vn2",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":56,"source":"Tactics.tools","observed":"2026-12-17T03:28:57.336422+00:00"},
    "matches": [
      {"id":"VN2_1674759226","place":7,"time":"2026-12-16T16:27:00.890Z","patch":"19.2","comp":"","units":["da_swain19","da_galio19","da_alistar19","da_aurora19","da_mel19","da_bard19","da_locke19","da_ksante19"]},
      {"id":"VN2_1674713883","place":4,"time":"2026-12-16T15:50:37.270Z","patch":"19.2","comp":"","units":["da_swain19","da_bard19","da_rell19","da_mel19","da_alistar19","da_vladimir19","da_aurora19","da_galio19"]},
      {"id":"VN2_1674603719","place":4,"time":"2026-12-16T14:26:43.905Z","patch":"19.2","comp":"","units":["da_draven19","da_samira19","da_gragas19","da_braum19","da_ekko19","da_kaisa19","da_vayne19","da_yorick19"]},
      {"id":"VN2_1674554871","place":7,"time":"2026-12-16T13:49:55.706Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"VN2_1674529216","place":7,"time":"2026-12-16T13:20:52.307Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_19_ahri","da_malzahar19","da_drmundo19","da_alune19","da_yone19","da_leona19","da_garen19"]},
      {"id":"VN2_1674509076","place":8,"time":"2026-12-16T12:57:27.191Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_ekko19","da_zac19","da_pyke19","da_vayne19","da_graves19","da_twistedfate19"]},
      {"id":"VN2_1674276057","place":5,"time":"2026-12-16T08:19:08.133Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_zac19","da_yorick19","da_pyke19","da_graves19","da_twistedfate19"]},
      {"id":"VN2_1674197373","place":3,"time":"2026-12-16T06:49:15.187Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_lucian19","da_galio19","da_ksante19","da_thresh19","da_jhin19","da_mel19","da_vladimir19","da_rell19"]},
      {"id":"VN2_1674170300","place":5,"time":"2026-12-16T06:11:44.958Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_samira19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_twistedfate19"]}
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
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "MP HuyMe1#2607",
    "url": "https://tactics.tools/player/vn/MP%20HuyMe1/2607",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"II","points":69,"source":"Tactics.tools","observed":"2026-12-17T03:28:53.206412+00:00"},
    "matches": [
      {"id":"VN2_1674726381","place":2,"time":"2026-12-16T15:57:44.212Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_leona19","da_ksante19","da_viego19","da_alune19","da_yone19","da_garen19","da_ksante19","da_nidalee19"]},
      {"id":"VN2_1674674123","place":2,"time":"2026-12-16T15:17:48.113Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_alune19","da_19_ahri","da_yone19","da_malzahar19","da_viego19","da_garen19","da_leona19","da_nidalee19"]},
      {"id":"VN2_1674222497","place":7,"time":"2026-12-16T07:24:20.341Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_bard19","da_swain19","da_galio19","da_kayle19","da_locke19","da_yorick19","da_mel19","da_vladimir19"]}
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
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "na1kxhnahp#6677",
    "url": "https://tactics.tools/player/vn/na1kxhnahp/6677",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":947,"source":"Tactics.tools","observed":"2026-12-17T03:25:50.798754+00:00"},
    "matches": [
      {"id":"VN2_1674993805","place":1,"time":"2026-12-17T01:31:06.350Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_galio19","da_aurora19","da_bard19","da_pyke19","da_alistar19","da_mel19","da_swain19","da_locke19","da_nunu19"]},
      {"id":"VN2_1674985729","place":8,"time":"2026-12-17T00:59:11.152Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_twistedfate19","da_graves19","da_yorick19"]},
      {"id":"VN2_1674984190","place":7,"time":"2026-12-17T00:32:11.415Z","patch":"19.2","comp":"","units":["da_neeko19","da_lillia19","da_gragas19","da_seraphine19_indie","da_evelynn19","da_ekko19"]},
      {"id":"VN2_1674965916","place":8,"time":"2026-12-16T23:58:02.198Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_lillia19","da_nasus19","da_kennen19","da_seraphine19_indie","da_ksante19","da_leona19"]},
      {"id":"VN2_1674963435","place":2,"time":"2026-12-16T23:08:43.375Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_gnar19","da_twistedfate19","da_yorick19","da_graves19"]},
      {"id":"VN2_1674949896","place":5,"time":"2026-12-16T22:30:56.307Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_kayn19","da_ksante19","da_alune19","da_leona19","da_yone19","da_drmundo19","da_aphelios19"]},
      {"id":"VN2_1674943955","place":8,"time":"2026-12-16T22:01:30.286Z","patch":"19.2","comp":"","units":["da_karthus19","da_kayle19","da_olaf19","da_bard19","da_viego19","da_yorick19","da_mordekaiser19","da_mel19"]},
      {"id":"VN2_1674941504","place":5,"time":"2026-12-16T21:31:27.423Z","patch":"19.2","comp":"","units":["da_zac19","da_pyke19","da_rell19","da_taliyah19","da_galio19","da_graves19","da_nunu19","da_lucian19","da_vi19"]},
      {"id":"VN2_1674936037","place":1,"time":"2026-12-16T20:51:51.604Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_rell19","da_wukong19","da_leesin19","da_janna19","da_alune19","da_leona19","da_missfortune19","da_ksante19","da_drmundo19"]},
      {"id":"VN2_1674923210","place":6,"time":"2026-12-16T20:17:51.476Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_kennen19","da_lillia19","da_seraphine19_indie","da_nasus19","da_vi19","da_ksante19"]},
      {"id":"VN2_1674897899","place":1,"time":"2026-12-16T19:37:42.590Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_gnar19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_rakan19","da_twistedfate19"]},
      {"id":"VN2_1674885278","place":2,"time":"2026-12-16T18:54:47.200Z","patch":"19.2","comp":"Bard · Amumu Jazz","compId":"bardxophone","units":["da_bard19","da_swain19","da_amumu19","da_jax19","da_galio19","da_ksante19","da_vi19","da_mel19","da_zeri19"]},
      {"id":"VN2_1674852674","place":3,"time":"2026-12-16T18:15:27.328Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_kayle19","da_mel19","da_galio19","da_bard19","da_swain19","da_locke19","da_yorick19","da_zeri19"]},
      {"id":"VN2_1674827416","place":4,"time":"2026-12-16T17:36:28.561Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_galio19","da_jinx19","da_shyvana19","da_braum19","da_annie19","da_yuumi19","da_lucian19","da_mel19"]},
      {"id":"VN2_1674796380","place":7,"time":"2026-12-16T17:00:19.704Z","patch":"19.2","comp":"","units":["da_xayah19","da_wukong19","da_alune19","da_drmundo19","da_vi19","da_missfortune19","da_rell19","da_aphelios19"]},
      {"id":"VN2_1674745484","place":8,"time":"2026-12-16T16:19:14.803Z","patch":"19.2","comp":"","units":["da_ekko19","da_gragas19","da_yasuo19","da_alune19","da_kennen19","da_leona19","da_senna19","da_yone19"]},
      {"id":"VN2_1674705135","place":4,"time":"2026-12-16T15:36:53.435Z","patch":"19.2","comp":"","units":["da_olaf19","da_viego19","da_garen19","da_kayle19","da_yorick19","da_mordekaiser19","da_nidalee19","da_rell19","da_yone19"]},
      {"id":"VN2_1674642706","place":1,"time":"2026-12-16T14:55:51.233Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_nasus19","da_seraphine19_indie","da_kennen19","da_lillia19","da_leona19","da_ksante19","da_vladimir19"]},
      {"id":"VN2_1674595673","place":5,"time":"2026-12-16T14:19:59.424Z","patch":"19.2","comp":"","units":["da_kennen19","da_senna19","da_nasus19","da_evelynn19","da_qiyana19","da_ksante19","da_leona19"]},
      {"id":"VN2_1674545302","place":1,"time":"2026-12-16T13:38:50.948Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_wukong19","da_janna19","da_alune19","da_leesin19","da_ksante19","da_missfortune19","da_twistedfate19","da_leona19"]},
      {"id":"VN2_1674499712","place":2,"time":"2026-12-16T12:56:12.730Z","patch":"19.2","comp":"Senna · True Damage","units":["da_senna19","da_ekko19","da_kennen19","da_yasuo19","da_braum19","da_yone19","da_akali_truedamage19","da_missfortune19","da_ksante19"]},
      {"id":"VN2_1674462794","place":3,"time":"2026-12-16T12:13:35.885Z","patch":"19.2","comp":"","units":["da_leona19","da_illaoi19","da_yuumi19","da_galio19","da_ksante19","da_lucian19","da_19_ahri","da_garen19","da_nidalee19"]},
      {"id":"VN2_1674441005","place":1,"time":"2026-12-16T11:37:22.332Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_evelynn19","da_kennen19","da_ksante19","da_gragas19","da_graves19","da_akali_truedamage19","da_rakan19","da_ekko19"]},
      {"id":"VN2_1674419397","place":8,"time":"2026-12-16T11:11:21.380Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19","da_taric19"]},
      {"id":"VN2_1674392490","place":7,"time":"2026-12-16T10:37:51.480Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_wukong19","da_janna19","da_ksante19","da_leona19","da_alune19","da_drmundo19","da_missfortune19"]},
      {"id":"VN2_1674363678","place":8,"time":"2026-12-16T10:07:08.823Z","patch":"19.2","comp":"","units":["da_renekton19","da_ashe19","da_taric19","da_galio19","da_jax19","da_ksante19","da_bard19"]},
      {"id":"VN2_1673963618","place":8,"time":"2026-12-15T21:53:40.687Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_amumu19","da_qiyana19","da_senna19","da_ekko19","da_yasuo19","da_kennen19","da_kayn19"]},
      {"id":"VN2_1673958101","place":1,"time":"2026-12-15T21:13:07.233Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_bard19","da_yorick19","da_kayle19","da_mel19","da_swain19","da_locke19","da_olaf19","da_smeech19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Né Hộ Án Tử#mtAce",
    "url": "https://tactics.tools/player/vn/N%C3%A9%20H%E1%BB%99%20%C3%81n%20T%E1%BB%AD/mtAce",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":79,"source":"Tactics.tools","observed":"2026-12-17T03:28:49.472922+00:00"},
    "matches": [
      {"id":"VN2_1674658951","place":5,"time":"2026-12-16T15:13:17.727Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_galio19","da_braum19","da_jinx19","da_yuumi19","da_shyvana19","da_annie19","da_mel19"]},
      {"id":"VN2_1674600525","place":2,"time":"2026-12-16T14:25:03.833Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_kennen19","da_qiyana19","da_ekko19","da_evelynn19","da_gragas19","da_ksante19","da_aurora19","da_neeko19"]},
      {"id":"VN2_1674475046","place":5,"time":"2026-12-16T12:17:56.284Z","patch":"19.2","comp":"","units":["da_swain19","da_annie19","da_karthus19","da_mel19","da_yorick19","da_vladimir19","da_ziggs19","da_viego19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "pháo311#2940",
    "url": "https://tactics.tools/player/vn/ph%C3%A1o311/2940",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"II","points":0,"source":"Tactics.tools","observed":"2026-12-17T03:28:55.388957+00:00"},
    "matches": [
      {"id":"VN2_1675060123","place":8,"time":"2026-12-17T03:22:58.264Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_gragas19","da_galio19","da_zeri19","da_jax19","da_missfortune19","da_drmundo19","da_vi19","da_lucian19","da_leona19"]},
      {"id":"VN2_1675038583","place":8,"time":"2026-12-17T03:02:43.441Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_bard19","da_jax19","da_vi19","da_galio19","da_leona19","da_rell19","da_zeri19","da_drmundo19","da_nunu19"]},
      {"id":"VN2_1675027093","place":3,"time":"2026-12-17T02:23:41.293Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_jhin19","da_lucian19","da_thresh19","da_vladimir19","da_galio19","da_ksante19","da_smeech19","da_katarina19"]},
      {"id":"VN2_1675000686","place":1,"time":"2026-12-17T01:44:16.220Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_illaoi19","da_draven19","da_olaf19","da_swain19","da_kaisa19","da_vayne19","da_braum19","da_mel19"]},
      {"id":"VN2_1674991406","place":4,"time":"2026-12-17T01:12:24.674Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_thresh19","da_aurora19","da_mel19","da_jhin19","da_shyvana19","da_vladimir19","da_lucian19","da_samira19","da_smeech19"]},
      {"id":"VN2_1674982110","place":2,"time":"2026-12-17T00:23:39.207Z","patch":"19.2","comp":"","units":["da_qiyana19","da_gragas19","da_evelynn19","da_braum19","da_ekko19","da_yasuo19","da_kayn19","da_yorick19"]},
      {"id":"VN2_1674964943","place":6,"time":"2026-12-16T23:52:36.425Z","patch":"19.2","comp":"","units":["da_draven19","da_kennen19","da_illaoi19","da_yone19","da_leona19","da_drmundo19","da_twistedfate19","da_nunu19","da_sona19"]},
      {"id":"VN2_1674969256","place":8,"time":"2026-12-16T23:28:21.411Z","patch":"19.2","comp":"","units":["da_taric19","da_gragas19","da_illaoi19","da_gnar19","da_galio19","da_19_ahri","da_nidalee19","da_graves19"]},
      {"id":"VN2_1674959450","place":1,"time":"2026-12-16T22:45:56.559Z","patch":"19.2","comp":"","units":["da_leona19","da_braum19","da_vi19","da_drmundo19","da_zeri19","da_nunu19","da_jax19","da_sona19","da_smeech19","da_rakan19"]},
      {"id":"VN2_1674949476","place":1,"time":"2026-12-16T22:08:40.214Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_kennen19","da_nasus19","da_jax19","da_lillia19","da_seraphine19_indie","da_ksante19","da_vi19","da_leona19","da_drmundo19","da_zeri19"]},
      {"id":"VN2_1674935811","place":3,"time":"2026-12-16T21:28:11.319Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_yone19","da_alune19","da_ksante19","da_leona19","da_aphelios19","da_drmundo19","da_rell19"]},
      {"id":"VN2_1674928970","place":8,"time":"2026-12-16T21:10:06.989Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_illaoi19","da_braum19","da_draven19","da_kaisa19","da_vayne19","da_swain19"]},
      {"id":"VN2_1674899461","place":4,"time":"2026-12-16T19:24:34.174Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_ksante19","da_jax19","da_lillia19","da_seraphine19_indie","da_kennen19","da_nasus19","da_tibbers19","da_bard19"]},
      {"id":"VN2_1674873838","place":2,"time":"2026-12-16T18:45:56.876Z","patch":"19.2","comp":"Malzahar · Baron Nashor","compId":"malzahar-reroll-3","units":["da_amumu19","da_ekko19","da_malzahar19","da_annie19","da_alune19","da_leona19","da_baronnashor19"]},
      {"id":"VN2_1674855669","place":6,"time":"2026-12-16T18:16:44.916Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_swain19","da_illaoi19","da_braum19","da_draven19","da_vayne19","da_kaisa19"]},
      {"id":"VN2_1674829813","place":5,"time":"2026-12-16T17:44:15.374Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_elise19","da_galio19","da_lucian19","da_annie19","da_swain19","da_jinx19","da_lux19","da_shyvana19","da_gwen19"]},
      {"id":"VN2_1674793962","place":2,"time":"2026-12-16T17:05:55.643Z","patch":"19.2","comp":"Bard · Amumu Jazz","compId":"bardxophone","units":["da_bard19","da_jax19","da_mel19","da_ksante19","da_amumu19","da_galio19","da_swain19"]},
      {"id":"VN2_1674755711","place":3,"time":"2026-12-16T16:30:02.687Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_thresh19","da_ksante19","da_lucian19","da_vladimir19","da_jhin19","da_mel19","da_rakan19"]},
      {"id":"VN2_1674719854","place":6,"time":"2026-12-16T15:58:24.010Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_braum19","da_gnar19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_annie19"]},
      {"id":"VN2_1674679200","place":2,"time":"2026-12-16T15:18:56.855Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_gragas19","da_qiyana19","da_evelynn19","da_kennen19","da_ekko19","da_graves19","da_leona19","da_pyke19","da_aurora19"]},
      {"id":"VN2_1674358578","place":5,"time":"2026-12-16T09:58:41.309Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_ksante19","da_lucian19","da_thresh19","da_jhin19","da_mel19","da_vladimir19","da_senna19"]},
      {"id":"VN2_1674075079","place":5,"time":"2026-12-16T03:49:39.516Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_gragas19","da_leona19","da_galio19","da_bard19","da_vi19","da_jax19","da_drmundo19","da_zeri19","da_nunu19"]},
      {"id":"VN2_1674038834","place":5,"time":"2026-12-16T03:15:22.407Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_illaoi19","da_swain19","da_vayne19","da_draven19","da_kaisa19","da_braum19"]},
      {"id":"VN2_1674028176","place":5,"time":"2026-12-16T02:38:44.870Z","patch":"19.2","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_garen19","da_teemo19"]},
      {"id":"VN2_1674010242","place":7,"time":"2026-12-16T02:06:00.784Z","patch":"19.2","comp":"","units":["da_olaf19","da_illaoi19","da_draven19","da_swain19","da_braum19","da_kaisa19","da_vayne19"]},
      {"id":"VN2_1673999209","place":8,"time":"2026-12-16T01:38:28.944Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_jax19","da_leona19","da_zeri19","da_drmundo19","da_galio19","da_nunu19","da_vi19","da_bard19","da_smeech19"]},
      {"id":"VN2_1673980835","place":8,"time":"2026-12-16T01:07:31.110Z","patch":"19.2","comp":"","units":["da_illaoi19","da_swain19","da_olaf19","da_draven19","da_kaisa19","da_vayne19","da_braum19"]},
      {"id":"VN2_1673962672","place":8,"time":"2026-12-15T22:00:11.414Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_swain19","da_draven19","da_braum19","da_illaoi19","da_kaisa19","da_vayne19"]},
      {"id":"VN2_1673961135","place":1,"time":"2026-12-15T21:20:31.888Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_illaoi19","da_olaf19","da_kaisa19","da_draven19","da_vayne19","da_braum19","da_swain19","da_twistedfate19","da_yuumi19"]}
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
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "PlayDuoHariAir1#1999",
    "url": "https://tactics.tools/player/vn/PlayDuoHariAir1/1999",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"I","points":82,"source":"Tactics.tools","observed":"2026-12-17T03:28:49.423622+00:00"},
    "matches": [
      {"id":"VN2_1674815622","place":3,"time":"2026-12-16T17:23:39.883Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_lucian19","da_thresh19","da_vladimir19","da_galio19","da_mel19","da_jhin19","da_swain19","da_missfortune19"]},
      {"id":"VN2_1674782386","place":4,"time":"2026-12-16T16:47:57.814Z","patch":"19.2","comp":"","units":["da_senna19","da_yasuo19","da_drmundo19","da_leona19","da_akali_truedamage19","da_xayah19","da_twistedfate19","da_wukong19","da_missfortune19"]},
      {"id":"VN2_1674745251","place":4,"time":"2026-12-16T16:12:50.170Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_jax19","da_kennen19","da_nasus19","da_seraphine19_indie","da_ksante19","da_locke19","da_tibbers19"]},
      {"id":"VN2_1674395378","place":2,"time":"2026-12-16T10:40:25.590Z","patch":"19.2","comp":"","units":["da_illaoi19","da_qiyana19","da_draven19","da_sett19","da_braum19","da_samira19","da_kaisa19","da_vayne19","da_yuumi19"]},
      {"id":"VN2_1674359747","place":8,"time":"2026-12-16T10:02:23.557Z","patch":"19.2","comp":"","units":["da_kennen19","da_locke19","da_bard19","da_swain19","da_twistedfate19","da_galio19","da_olaf19","da_mel19"]},
      {"id":"VN2_1674326807","place":3,"time":"2026-12-16T09:26:16.004Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_lucian19","da_thresh19","da_ksante19","da_jhin19","da_mel19","da_vladimir19"]},
      {"id":"VN2_1674291757","place":2,"time":"2026-12-16T08:45:09.170Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_draven19","da_gragas19","da_olaf19","da_braum19","da_yorick19","da_kaisa19","da_illaoi19","da_nunu19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "pna1#3101",
    "url": "https://tactics.tools/player/vn/pna1/3101",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1380,"source":"Tactics.tools","observed":"2026-12-17T03:25:49.273817+00:00"},
    "matches": [
      {"id":"VN2_1674904054","place":1,"time":"2026-12-16T19:21:01.307Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_amumu19","da_yone19","da_ekko19","da_yasuo19","da_twistedfate19","da_akali_truedamage19","da_rell19","da_xayah19"]},
      {"id":"VN2_1674877118","place":2,"time":"2026-12-16T18:39:27.568Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_olaf19","da_karthus19","da_kayle19","da_galio19","da_mordekaiser19","da_yorick19","da_swain19","da_twistedfate19"]},
      {"id":"VN2_1674817508","place":2,"time":"2026-12-16T17:22:09.074Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_bard19","da_olaf19","da_swain19","da_galio19","da_kayle19","da_locke19","da_vi19","da_yorick19","da_rakan19"]},
      {"id":"VN2_1674767817","place":2,"time":"2026-12-16T16:39:26.657Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_19_ahri","da_garen19","da_lucian19","da_galio19","da_yuumi19","da_leona19","da_ksante19","da_nidalee19"]},
      {"id":"VN2_1674725464","place":3,"time":"2026-12-16T15:59:19.221Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_swain19","da_olaf19","da_kayle19","da_bard19","da_galio19","da_mel19","da_yorick19","da_locke19","da_rell19"]},
      {"id":"VN2_1674597910","place":1,"time":"2026-12-16T14:21:59.567Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_annie19","da_elise19","da_briar19","da_shyvana19","da_aurora19","da_jinx19","da_pyke19","da_gwen19","da_missfortune19","da_rell19"]},
      {"id":"VN2_1674547686","place":1,"time":"2026-12-16T13:40:58.475Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_lucian19","da_jinx19","da_yuumi19","da_shyvana19","da_braum19","da_galio19","da_mel19","da_rakan19"]},
      {"id":"VN2_1674513135","place":2,"time":"2026-12-16T13:03:32.274Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_bard19","da_alistar19","da_pyke19","da_mel19","da_galio19","da_aurora19","da_locke19","da_swain19","da_lucian19","da_zeri19"]},
      {"id":"VN2_1674476572","place":7,"time":"2026-12-16T12:28:47.910Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_mel19","da_olaf19","da_bard19","da_swain19","da_kayle19","da_locke19","da_yorick19","da_galio19"]},
      {"id":"VN2_1674444619","place":3,"time":"2026-12-16T11:46:44.303Z","patch":"19.2","comp":"","units":["da_neeko19","da_gragas19","da_seraphine19_indie","da_evelynn19","da_ekko19","da_lillia19","da_akalikda19","da_ksante19","da_yuumi19"]},
      {"id":"VN2_1674408951","place":1,"time":"2026-12-16T11:04:54.840Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_wukong19","da_ksante19","da_leesin19","da_janna19","da_leona19","da_missfortune19","da_alune19","da_drmundo19","da_rakan19"]},
      {"id":"VN2_1674386072","place":4,"time":"2026-12-16T10:23:27.015Z","patch":"19.2","comp":"","units":["da_viego19","da_kayn19","da_briar19","da_katarina19","da_yasuo19","da_yone19","da_leona19","da_ksante19","da_garen19","da_19_ahri"]},
      {"id":"VN2_1674349474","place":4,"time":"2026-12-16T09:45:34.421Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_annie19","da_ashe19","da_lulu19","da_syndra19","da_zeri19","da_zac19","da_jax19"]},
      {"id":"VN2_1674312603","place":1,"time":"2026-12-16T09:04:43.517Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_amumu19","da_yasuo19","da_ekko19","da_twistedfate19","da_akali_truedamage19","da_missfortune19","da_yorick19","da_yone19"]},
      {"id":"VN2_1673956732","place":6,"time":"2026-12-15T21:41:56.428Z","patch":"19.2","comp":"","units":["da_olaf19","da_bard19","da_swain19","da_kayle19","da_galio19","da_mel19","da_yorick19","da_locke19"]},
      {"id":"VN2_1673947821","place":2,"time":"2026-12-15T21:05:48.396Z","patch":"19.2","comp":"","units":["da_yasuo19","da_yasuo19","da_yasuo19","da_yasuo19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "PNP#777",
    "url": "https://tactics.tools/player/vn/PNP/777",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"II","points":90,"source":"Tactics.tools","observed":"2026-12-17T03:28:51.150486+00:00"},
    "matches": [
      {"id":"VN2_1674829697","place":2,"time":"2026-12-16T17:40:05.429Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_twistedfate19","da_yorick19","da_gnar19"]},
      {"id":"VN2_1674786526","place":1,"time":"2026-12-16T16:54:10.358Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_yorick19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_twistedfate19","da_gnar19"]},
      {"id":"VN2_1674717562","place":2,"time":"2026-12-16T15:57:32.350Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_olaf19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19","da_yone19"]},
      {"id":"VN2_1674367396","place":4,"time":"2026-12-16T10:03:42.213Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_braum19","da_lucian19","da_galio19","da_jinx19","da_shyvana19","da_annie19","da_yuumi19","da_mel19","da_smeech19"]},
      {"id":"VN2_1674332811","place":3,"time":"2026-12-16T09:30:53.211Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"VN2_1674286219","place":3,"time":"2026-12-16T08:27:50.002Z","patch":"19.2","comp":"","units":["da_braum19","da_taric19","da_ashe19","da_annie19","da_ziggs19","da_syndra19","da_lulu19","da_zac19"]},
      {"id":"VN2_1674247617","place":4,"time":"2026-12-16T07:53:28.415Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_twistedfate19"]},
      {"id":"VN2_1674181728","place":5,"time":"2026-12-16T06:30:33.617Z","patch":"19.2","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_taric19","da_lulu19","da_tristana19","da_swain19","da_teemo19","da_shyvana19"]},
      {"id":"VN2_1674128468","place":3,"time":"2026-12-16T05:17:01.768Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_twistedfate19"]},
      {"id":"VN2_1674096626","place":2,"time":"2026-12-16T04:33:43.816Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_yorick19","da_vayne19","da_pyke19","da_zac19","da_graves19","da_twistedfate19","da_rakan19"]},
      {"id":"VN2_1674075642","place":4,"time":"2026-12-16T03:59:41.484Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_zac19","da_vayne19","da_twistedfate19","da_graves19","da_yorick19","da_pyke19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "QCQ 171#99999",
    "url": "https://tactics.tools/player/vn/QCQ%20171/99999",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"III","points":7,"source":"Tactics.tools","observed":"2026-12-17T03:28:53.197484+00:00"},
    "matches": [
      {"id":"VN2_1674828390","place":5,"time":"2026-12-16T17:38:55.630Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_thresh19","da_ksante19","da_lucian19","da_galio19","da_jhin19","da_vladimir19","da_mel19"]},
      {"id":"VN2_1674791243","place":1,"time":"2026-12-16T16:54:53.032Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_lucian19","da_nasus19","da_thresh19","da_galio19","da_jhin19","da_mel19","da_vladimir19","da_missfortune19","da_rell19"]},
      {"id":"VN2_1674761022","place":7,"time":"2026-12-16T16:23:33.879Z","patch":"19.2","comp":"Senna · Amumu True Damage","compId":"academy-senna-amumu","units":["da_senna19","da_ekko19","da_amumu19","da_qiyana19","da_kennen19","da_yasuo19","da_xayah19"]},
      {"id":"VN2_1674713563","place":7,"time":"2026-12-16T15:50:33.517Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_jax19","da_nasus19","da_kennen19","da_lillia19","da_seraphine19_indie","da_leona19"]},
      {"id":"VN2_1674661601","place":2,"time":"2026-12-16T15:12:53.478Z","patch":"19.2","comp":"Senna · True Damage","units":["da_senna19","da_ekko19","da_kennen19","da_yasuo19","da_leona19","da_akali_truedamage19","da_xayah19","da_wukong19","da_leesin19"]},
      {"id":"VN2_1674621246","place":6,"time":"2026-12-16T14:38:14.298Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_galio19","da_shyvana19","da_thresh19","da_jhin19","da_nasus19","da_vladimir19","da_mel19","da_ezreal19"]},
      {"id":"VN2_1674587057","place":7,"time":"2026-12-16T14:09:02.387Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_galio19","da_mel19","da_thresh19","da_ksante19","da_jhin19","da_lucian19","da_vladimir19"]},
      {"id":"VN2_1674539401","place":1,"time":"2026-12-16T13:30:30.756Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_lucian19","da_nasus19","da_thresh19","da_jhin19","da_ksante19","da_mel19","da_vladimir19"]},
      {"id":"VN2_1674341611","place":4,"time":"2026-12-16T09:36:08.121Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_lucian19","da_thresh19","da_ksante19","da_vladimir19","da_galio19","da_mel19","da_nasus19","da_jhin19"]},
      {"id":"VN2_1674309715","place":4,"time":"2026-12-16T09:02:27.549Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_galio19","da_ksante19","da_jhin19","da_lucian19","da_thresh19","da_nasus19","da_vladimir19","da_mel19"]},
      {"id":"VN2_1674279668","place":7,"time":"2026-12-16T08:30:16.969Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_kennen19","da_jax19","da_lillia19","da_nasus19","da_seraphine19_indie","da_seraphine19_indie","da_ksante19","da_zeri19"]},
      {"id":"VN2_1674248395","place":3,"time":"2026-12-16T07:52:43.593Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_gragas19","da_ekko19","da_evelynn19","da_aurora19","da_kennen19","da_akali_truedamage19","da_senna19"]},
      {"id":"VN2_1674227037","place":5,"time":"2026-12-16T07:18:02.860Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_lillia19","da_kennen19","da_nasus19","da_jax19","da_seraphine19_indie","da_ksante19","da_leona19"]},
      {"id":"VN2_1674154894","place":4,"time":"2026-12-16T06:02:38.836Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_gragas19","da_kennen19","da_qiyana19","da_evelynn19","da_ekko19","da_aurora19","da_ksante19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Red Black#249",
    "url": "https://tactics.tools/player/vn/Red%20Black/249",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":31,"source":"Tactics.tools","observed":"2026-12-17T03:28:49.131532+00:00"},
    "matches": [
      {"id":"VN2_1674782327","place":2,"time":"2026-12-16T16:49:36.487Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_vayne19","da_pyke19","da_yorick19","da_zac19","da_graves19","da_twistedfate19"]},
      {"id":"VN2_1674743898","place":8,"time":"2026-12-16T16:18:56.171Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"VN2_1674658831","place":1,"time":"2026-12-16T15:09:50.739Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_yorick19","da_twistedfate19"]},
      {"id":"VN2_1674201591","place":6,"time":"2026-12-16T06:52:42.364Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_twistedfate19","da_graves19"]},
      {"id":"VN2_1674172704","place":4,"time":"2026-12-16T06:19:08.402Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_graves19","da_zac19","da_pyke19","da_gnar19","da_vayne19","da_yorick19","da_twistedfate19","da_locke19"]},
      {"id":"VN2_1674079452","place":8,"time":"2026-12-16T04:04:33.673Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_gnar19","da_olaf19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_yorick19"]}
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
    "url": "https://tactics.tools/player/vn/Ri%20Le/2406",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1075,"source":"Tactics.tools","observed":"2026-12-17T03:25:49.108444+00:00"},
    "matches": [
      {"id":"VN2_1675044798","place":5,"time":"2026-12-17T03:08:03.247Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_galio19","da_yuumi19","da_jinx19","da_annie19","da_shyvana19","da_braum19","da_mel19"]},
      {"id":"VN2_1675023568","place":3,"time":"2026-12-17T02:30:36.353Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_lucian19","da_shyvana19","da_jinx19","da_galio19","da_mel19","da_yuumi19","da_braum19","da_annie19","da_smeech19"]},
      {"id":"VN2_1675004607","place":3,"time":"2026-12-17T01:52:50.604Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_kayle19","da_mel19","da_galio19","da_swain19","da_bard19","da_locke19","da_yorick19","da_sett19"]},
      {"id":"VN2_1674995260","place":7,"time":"2026-12-17T01:18:49.445Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_galio19","da_braum19","da_shyvana19","da_annie19","da_jinx19","da_yuumi19","da_mel19","da_lucian19"]},
      {"id":"VN2_1674474183","place":2,"time":"2026-12-16T12:19:18.247Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_galio19","da_olaf19","da_swain19","da_kayle19","da_bard19","da_mel19","da_yorick19","da_smeech19","da_rell19","da_rakan19"]},
      {"id":"VN2_1674444985","place":8,"time":"2026-12-16T11:53:54.414Z","patch":"19.2","comp":"","units":["da_kayn19","da_ezreal19","da_sett19","da_ksante19","da_lucian19","da_alune19","da_yasuo19","da_leona19","da_viego19","da_galio19","da_mel19"]},
      {"id":"VN2_1674418706","place":4,"time":"2026-12-16T11:16:00.076Z","patch":"19.2","comp":"","units":["da_thresh19","da_thresh19","da_thresh19"]},
      {"id":"VN2_1674406051","place":8,"time":"2026-12-16T10:49:31.307Z","patch":"19.2","comp":"","units":["da_lucian19","da_galio19","da_yuumi19","da_19_ahri","da_illaoi19","da_garen19","da_leona19","da_ksante19"]},
      {"id":"VN2_1674233730","place":3,"time":"2026-12-16T07:37:06.812Z","patch":"19.2","comp":"","units":["da_xayah19","da_lucian19","da_galio19","da_wukong19","da_illaoi19","da_yuumi19","da_rell19","da_nidalee19","da_garen19"]},
      {"id":"VN2_1674206800","place":6,"time":"2026-12-16T07:07:44.327Z","patch":"19.2","comp":"","units":["da_olaf19","da_bard19","da_kayle19","da_galio19","da_swain19","da_yorick19","da_mel19","da_rakan19"]},
      {"id":"VN2_1674186040","place":1,"time":"2026-12-16T06:27:10.169Z","patch":"19.2","comp":"","units":["da_olaf19","da_kayle19","da_yorick19","da_rakan19","da_smeech19","da_rell19","da_rell19","da_mel19","da_swain19","da_locke19"]},
      {"id":"VN2_1674104171","place":5,"time":"2026-12-16T04:33:31.398Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_illaoi19","da_yuumi19","da_alune19","da_lucian19","da_leona19","da_galio19","da_ksante19","da_19_ahri","da_drmundo19"]},
      {"id":"VN2_1674071746","place":2,"time":"2026-12-16T03:53:54.665Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_tibbers19","da_jinx19","da_gwen19","da_shyvana19","da_xayah19","da_leesin19","da_nunu19","da_wukong19","da_rell19"]},
      {"id":"VN2_1674049285","place":1,"time":"2026-12-16T03:16:11.484Z","patch":"19.2","comp":"","units":["da_olaf19","da_swain19","da_galio19","da_kayle19","da_locke19","da_mel19","da_yorick19","da_rell19","da_rakan19","da_smeech19"]},
      {"id":"VN2_1674024157","place":4,"time":"2026-12-16T02:32:57.783Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_yorick19","da_vayne19","da_zac19","da_pyke19","da_twistedfate19","da_graves19","da_taric19","da_gnar19"]},
      {"id":"VN2_1674001486","place":3,"time":"2026-12-16T01:49:33.840Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_twistedfate19"]}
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
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "SSC KnifeLemon#ducvu",
    "url": "https://tactics.tools/player/vn/SSC%20KnifeLemon/ducvu",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1115,"source":"Tactics.tools","observed":"2026-12-17T03:25:51.349540+00:00"},
    "matches": [
      {"id":"VN2_1675049329","place":5,"time":"2026-12-17T03:12:57.549Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_gragas19","da_ekko19","da_graves19","da_aurora19","da_ksante19"]},
      {"id":"VN2_1675023568","place":2,"time":"2026-12-17T02:30:36.353Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_19_ahri","da_galio19","da_lucian19","da_illaoi19","da_garen19","da_ksante19","da_leona19","da_yuumi19","da_smeech19"]},
      {"id":"VN2_1674713002","place":3,"time":"2026-12-16T15:46:42.450Z","patch":"19.2","comp":"Locke · Aurora Jazz","compId":"rb-jazz-mel-locke-duo","units":["da_mel19","da_bard19","da_alistar19","da_galio19","da_locke19","da_pyke19","da_aurora19","da_swain19"]},
      {"id":"VN2_1674666044","place":3,"time":"2026-12-16T15:05:43.517Z","patch":"19.2","comp":"Graves · Zac","units":["da_olaf19","da_taric19","da_graves19","da_kayle19","da_zac19","da_yorick19","da_pyke19","da_locke19"]},
      {"id":"VN2_1674608727","place":3,"time":"2026-12-16T14:31:44.826Z","patch":"19.2","comp":"","units":["da_ekko19","da_yasuo19","da_drmundo19","da_yone19","da_akali_truedamage19","da_leona19","da_alune19","da_aphelios19","da_rell19"]},
      {"id":"VN2_1674557791","place":3,"time":"2026-12-16T13:51:56.015Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_ekko19","da_gragas19","da_evelynn19","da_graves19","da_kennen19","da_ksante19","da_aurora19"]},
      {"id":"VN2_1674419397","place":2,"time":"2026-12-16T11:11:21.380Z","patch":"19.2","comp":"","units":["da_zac19","da_zac19","da_zac19","da_zac19"]},
      {"id":"VN2_1674342501","place":1,"time":"2026-12-16T09:37:24.805Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_19_ahri","da_malzahar19","da_leona19","da_alune19","da_ksante19","da_nidalee19","da_garen19","da_drmundo19","da_rakan19"]},
      {"id":"VN2_1674310289","place":2,"time":"2026-12-16T08:58:42.088Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_zac19","da_braum19","da_vayne19","da_yorick19","da_pyke19","da_graves19","da_twistedfate19","da_gnar19"]},
      {"id":"VN2_1674278291","place":6,"time":"2026-12-16T08:22:11.088Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_illaoi19","da_draven19","da_olaf19","da_swain19","da_braum19","da_kaisa19","da_twistedfate19"]},
      {"id":"VN2_1674236801","place":4,"time":"2026-12-16T07:46:53.521Z","patch":"19.2","comp":"","units":["da_evelynn19","da_qiyana19","da_gragas19","da_ekko19","da_graves19","da_aurora19","da_19_ahri","da_leona19"]},
      {"id":"VN2_1674189882","place":7,"time":"2026-12-16T06:45:45.782Z","patch":"19.2","comp":"","units":["da_ksante19","da_vladimir19","da_nidalee19","da_swain19","da_smeech19","da_viego19","da_galio19","da_rell19","da_nasus19"]},
      {"id":"VN2_1674102659","place":3,"time":"2026-12-16T04:43:43.157Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_ksante19","da_thresh19","da_lucian19","da_vladimir19","da_galio19","da_jhin19","da_nasus19","da_mel19"]},
      {"id":"VN2_1674088316","place":8,"time":"2026-12-16T04:12:14.661Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_viego19","da_kayn19","da_briar19","da_yasuo19","da_yone19","da_missfortune19","da_amumu19"]},
      {"id":"VN2_1674063039","place":2,"time":"2026-12-16T03:34:31.302Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_nasus19","da_lillia19","da_seraphine19_indie","da_kennen19","da_jax19","da_ksante19","da_leona19","da_vladimir19","da_vi19"]},
      {"id":"VN2_1674036130","place":1,"time":"2026-12-16T02:48:28.514Z","patch":"19.2","comp":"","units":["da_qiyana19","da_evelynn19","da_gragas19","da_ekko19","da_graves19","da_leona19","da_akali_truedamage19","da_pyke19","da_rell19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "SSC MeoM3o#3636",
    "url": "https://tactics.tools/player/vn/SSC%20MeoM3o/3636",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1014,"source":"Tactics.tools","observed":"2026-12-17T03:25:53.295962+00:00"},
    "matches": [
      {"id":"VN2_1674997660","place":3,"time":"2026-12-17T01:37:23.015Z","patch":"19.2","comp":"","units":["da_mel19","da_swain19","da_pyke19","da_shyvana19","da_graves19","da_aurora19","da_olaf19","da_annie19","da_zac19"]},
      {"id":"VN2_1674985729","place":6,"time":"2026-12-17T00:59:11.152Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_graves19","da_taric19","da_kaisa19"]},
      {"id":"VN2_1674979187","place":1,"time":"2026-12-17T00:18:42.416Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_kennen19","da_jax19","da_nasus19","da_seraphine19_indie","da_lillia19","da_leona19","da_ksante19","da_vi19","da_vladimir19"]},
      {"id":"VN2_1674960291","place":5,"time":"2026-12-16T22:34:20.556Z","patch":"19.2","comp":"Zeri · Fast 9","compId":"zeri-fast-9","units":["da_galio19","da_bard19","da_vi19","da_leona19","da_jax19","da_smeech19","da_drmundo19","da_zeri19","da_nunu19"]},
      {"id":"VN2_1674950241","place":4,"time":"2026-12-16T21:59:32.715Z","patch":"19.2","comp":"","units":["da_ksante19","da_bard19","da_galio19","da_rell19","da_smeech19","da_zeri19","da_leona19","da_nunu19","da_drmundo19"]},
      {"id":"VN2_1674938503","place":6,"time":"2026-12-16T21:28:11.978Z","patch":"19.2","comp":"","units":["da_lillia19","da_ksante19","da_rell19","da_malzahar19","da_alune19","da_nidalee19","da_leona19","da_garen19"]},
      {"id":"VN2_1674923781","place":4,"time":"2026-12-16T20:44:14.494Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_wukong19","da_ksante19","da_leesin19","da_janna19","da_alune19","da_missfortune19","da_leona19","da_rell19"]},
      {"id":"VN2_1674918222","place":2,"time":"2026-12-16T20:00:37.482Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_lucian19","da_illaoi19","da_19_ahri","da_leona19","da_yuumi19","da_galio19","da_ksante19","da_garen19","da_smeech19"]},
      {"id":"VN2_1674906038","place":6,"time":"2026-12-16T19:26:32.977Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_taric19","da_graves19","da_twistedfate19"]},
      {"id":"VN2_1674873726","place":1,"time":"2026-12-16T18:44:29.292Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_taric19","da_braum19","da_pyke19","da_zac19","da_graves19","da_yuumi19","da_taliyah19","da_renekton19","da_sona19","da_ekko19"]},
      {"id":"VN2_1674830534","place":1,"time":"2026-12-16T17:39:51.929Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_elise19","da_jinx19","da_lucian19","da_braum19","da_yuumi19","da_shyvana19","da_galio19","da_mel19","da_smeech19"]},
      {"id":"VN2_1674796380","place":1,"time":"2026-12-16T17:00:19.704Z","patch":"19.2","comp":"","units":["da_gnar19","da_taric19","da_olaf19","da_yorick19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_twistedfate19","da_rakan19"]},
      {"id":"VN2_1674754209","place":2,"time":"2026-12-16T16:19:23.382Z","patch":"19.2","comp":"Jax · Nasus Vệ Sĩ","units":["da_nasus19","da_jax19","da_lillia19","da_seraphine19_indie","da_leona19","da_ksante19","da_locke19","da_kennen19"]},
      {"id":"VN2_1674701542","place":2,"time":"2026-12-16T15:39:45.686Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_sett19","da_kayn19","da_ezreal19","da_ksante19","da_leona19","da_alune19","da_yone19","da_aphelios19","da_nunu19"]},
      {"id":"VN2_1674547686","place":3,"time":"2026-12-16T13:40:58.475Z","patch":"19.2","comp":"Jhin · Thresh Cổ Điển","compId":"classical-jhin","units":["da_nasus19","da_ksante19","da_thresh19","da_vladimir19","da_jhin19","da_galio19","da_lucian19","da_mel19","da_rell19"]},
      {"id":"VN2_1674513409","place":4,"time":"2026-12-16T13:13:15.519Z","patch":"19.2","comp":"","units":["da_olaf19","da_bard19","da_karthus19","da_mordekaiser19","da_viego19","da_yorick19","da_garen19","da_kayle19"]},
      {"id":"VN2_1674481690","place":7,"time":"2026-12-16T12:34:21.971Z","patch":"19.2","comp":"","units":["da_kayn19","da_yone19","da_ksante19","da_alune19","da_leona19","da_neeko19","da_sett19"]},
      {"id":"VN2_1673962798","place":4,"time":"2026-12-15T22:08:09.576Z","patch":"19.2","comp":"","units":["da_gnar19","da_zac19","da_graves19","da_vayne19","da_pyke19","da_yorick19","da_twistedfate19","da_olaf19","da_taric19"]},
      {"id":"VN2_1673962256","place":3,"time":"2026-12-15T21:32:15.988Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_vayne19","da_zac19","da_pyke19","da_yorick19","da_graves19","da_gnar19","da_twistedfate19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "Stillness1#0910",
    "url": "https://tactics.tools/player/vn/Stillness1/0910",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":956,"source":"Tactics.tools","observed":"2026-12-17T03:25:54.523705+00:00"},
    "matches": [
      {"id":"VN2_1675035229","place":1,"time":"2026-12-17T02:45:38.275Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_illaoi19","da_19_ahri","da_leona19","da_ksante19","da_nidalee19","da_galio19","da_yuumi19","da_garen19","da_lucian19","da_viego19"]},
      {"id":"VN2_1674796380","place":5,"time":"2026-12-16T17:00:19.704Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_annie19","da_ashe19","da_taric19","da_lulu19","da_syndra19","da_mel19"]},
      {"id":"VN2_1674765454","place":8,"time":"2026-12-16T16:34:24.627Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_galio19","da_jinx19","da_shyvana19","da_braum19","da_lucian19","da_yuumi19","da_mel19"]},
      {"id":"VN2_1674725464","place":7,"time":"2026-12-16T15:59:19.221Z","patch":"19.2","comp":"Jinx · Shyvana Ionic Spark","compId":"ionic-spark","units":["da_elise19","da_jinx19","da_tibbers19","da_shyvana19","da_gwen19","da_missfortune19","da_mel19","da_rell19","da_drmundo19"]},
      {"id":"VN2_1674629957","place":2,"time":"2026-12-16T14:53:14.697Z","patch":"19.2","comp":"Viego · Amumu Đồ Tể","units":["da_briar19","da_viego19","da_amumu19","da_kayn19","da_yasuo19","da_nidalee19","da_yone19","da_garen19"]},
      {"id":"VN2_1674565889","place":2,"time":"2026-12-16T14:00:50.357Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_lucian19","da_ksante19","da_yuumi19","da_illaoi19","da_garen19","da_19_ahri","da_leona19","da_nidalee19"]},
      {"id":"VN2_1674520380","place":2,"time":"2026-12-16T13:14:26.777Z","patch":"19.2","comp":"","units":["da_galio19","da_bard19","da_rell19","da_vladimir19","da_zeri19","da_thresh19","da_mel19","da_nunu19","da_jax19","da_ksante19"]},
      {"id":"VN2_1674487837","place":8,"time":"2026-12-16T12:43:31.102Z","patch":"19.2","comp":"Aphelios · Heartsteel","compId":"heartsteel-flex","units":["da_kayn19","da_sett19","da_leona19","da_alune19","da_ksante19","da_aphelios19","da_yone19","da_ezreal19"]},
      {"id":"VN2_1674456817","place":5,"time":"2026-12-16T12:06:34.531Z","patch":"19.2","comp":"","units":["da_olaf19","da_gnar19","da_draven19","da_yorick19","da_kaisa19","da_vayne19","da_zac19","da_braum19","da_locke19"]},
      {"id":"VN2_1674398377","place":2,"time":"2026-12-16T10:42:25.803Z","patch":"19.2","comp":"","units":["da_pyke19","da_rell19","da_pyke19","da_rell19"]},
      {"id":"VN2_1674323315","place":1,"time":"2026-12-16T09:14:23.952Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_taric19","da_graves19","da_vayne19","da_zac19","da_pyke19","da_twistedfate19","da_yorick19","da_yorick19"]},
      {"id":"VN2_1674280890","place":3,"time":"2026-12-16T08:35:12.741Z","patch":"19.2","comp":"","units":["da_ksante19","da_lucian19","da_garen19","da_galio19","da_leona19","da_illaoi19","da_yuumi19","da_nidalee19","da_19_ahri"]},
      {"id":"VN2_1674259998","place":8,"time":"2026-12-16T08:10:08.390Z","patch":"19.2","comp":"","units":["da_neeko19","da_lillia19","da_evelynn19","da_seraphine19_indie","da_gragas19","da_ekko19"]},
      {"id":"VN2_1674218189","place":4,"time":"2026-12-16T07:10:22.238Z","patch":"19.2","comp":"","units":["da_gnar19","da_karthus19","da_olaf19","da_swain19","da_kayle19","da_vayne19","da_yorick19","da_mordekaiser19","da_camille19"]},
      {"id":"VN2_1674179868","place":4,"time":"2026-12-16T06:30:11.470Z","patch":"19.2","comp":"","units":["da_annie19","da_ksante19","da_tibbers19","da_sett19","da_swain19","da_ziggs19","da_mel19","da_vladimir19","da_yunara19"]},
      {"id":"VN2_1674144739","place":3,"time":"2026-12-16T05:43:37.711Z","patch":"19.2","comp":"","units":["da_xayah19","da_xayah19","da_xayah19","da_xayah19"]},
      {"id":"VN2_1674121199","place":5,"time":"2026-12-16T05:01:17.892Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_lucian19","da_galio19","da_illaoi19","da_ksante19","da_19_ahri","da_garen19","da_leona19","da_yuumi19"]},
      {"id":"VN2_1674096367","place":7,"time":"2026-12-16T04:28:59.977Z","patch":"19.2","comp":"Kayle · Yorick Jazz","compId":"jazz-kayle","units":["da_olaf19","da_locke19","da_kayle19","da_galio19","da_swain19","da_mel19","da_yorick19","da_bard19"]},
      {"id":"VN2_1674076008","place":2,"time":"2026-12-16T03:47:55.611Z","patch":"19.2","comp":"Draven · Kai’Sa Xạ Thuật Sư","compId":"trickshot-draven","units":["da_gnar19","da_olaf19","da_kaisa19","da_draven19","da_braum19","da_vayne19","da_zac19","da_yorick19","da_rakan19"]},
      {"id":"VN2_1674049030","place":2,"time":"2026-12-16T03:07:42.503Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_illaoi19","da_ksante19","da_19_ahri","da_garen19","da_yuumi19","da_lucian19","da_leona19","da_nidalee19"]},
      {"id":"VN2_1674024157","place":7,"time":"2026-12-16T02:32:57.783Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_yone19","da_alune19","da_malzahar19","da_19_ahri","da_garen19","da_drmundo19","da_leona19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "SuChoLaiCuaSuper#vn2",
    "url": "https://tactics.tools/player/vn/SuChoLaiCuaSuper/vn2",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":27,"source":"Tactics.tools","observed":"2026-12-17T03:28:56.463562+00:00"},
    "matches": [
      {"id":"VN2_1675002908","place":2,"time":"2026-12-17T01:59:45.567Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_gnar19","da_taric19","da_vayne19","da_zac19","da_pyke19","da_twistedfate19","da_graves19","da_yorick19","da_samira19"]},
      {"id":"VN2_1675002074","place":5,"time":"2026-12-17T01:24:54.501Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_olaf19","da_yorick19","da_vayne19","da_zac19","da_graves19","da_pyke19"]},
      {"id":"VN2_1674535732","place":8,"time":"2026-12-16T13:36:13.153Z","patch":"19.2","comp":"","units":["da_braum19","da_olaf19","da_draven19","da_gragas19","da_gnar19"]},
      {"id":"VN2_1674527363","place":8,"time":"2026-12-16T13:17:25.875Z","patch":"19.2","comp":"","units":["da_gnar19","da_olaf19","da_tibbers19","da_annie19"]},
      {"id":"VN2_1674506175","place":8,"time":"2026-12-16T12:56:14.532Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_samira19","da_yorick19","da_graves19","da_zac19","da_vayne19","da_pyke19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "TGB Gnut#EA7",
    "url": "https://tactics.tools/player/vn/TGB%20Gnut/EA7",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":903,"source":"Tactics.tools","observed":"2026-12-17T03:25:53.126292+00:00"},
    "matches": [
      {"id":"VN2_1674299720","place":2,"time":"2026-12-16T08:53:51.381Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_galio19","da_lucian19","da_braum19","da_shyvana19","da_yuumi19","da_mel19","da_jinx19","da_yone19","da_smeech19","da_rakan19"]},
      {"id":"VN2_1674259998","place":3,"time":"2026-12-16T08:10:08.390Z","patch":"19.2","comp":"Xayah · Cổ Phong","compId":"gu-feng","units":["da_xayah19","da_leesin19","da_wukong19","da_janna19","da_missfortune19","da_leona19","da_rakan19","da_ksante19","da_alune19"]},
      {"id":"VN2_1674233730","place":6,"time":"2026-12-16T07:37:06.812Z","patch":"19.2","comp":"","units":["da_lucian19","da_annie19","da_jinx19","da_xayah19","da_galio19","da_wukong19","da_jhin19","da_shyvana19"]},
      {"id":"VN2_1674206409","place":1,"time":"2026-12-16T06:57:50.556Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_lucian19","da_galio19","da_jinx19","da_shyvana19","da_braum19","da_yuumi19","da_rakan19","da_mel19"]},
      {"id":"VN2_1674186040","place":6,"time":"2026-12-16T06:27:10.169Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_19_ahri","da_illaoi19","da_lucian19","da_galio19","da_garen19","da_ksante19","da_yuumi19","da_leona19"]},
      {"id":"VN2_1674104171","place":3,"time":"2026-12-16T04:33:31.398Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_lillia19","da_19_ahri","da_alune19","da_garen19","da_yone19","da_viego19","da_leona19","da_aphelios19","da_rell19"]},
      {"id":"VN2_1674076008","place":1,"time":"2026-12-16T03:47:55.611Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_annie19","da_lucian19","da_shyvana19","da_braum19","da_jinx19","da_galio19","da_yuumi19","da_mel19","da_rakan19","da_yone19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "TianQing#Tian",
    "url": "https://tactics.tools/player/vn/TianQing/Tian",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":30,"source":"Tactics.tools","observed":"2026-12-17T03:28:53.552595+00:00"},
    "matches": [
      {"id":"VN2_1674968961","place":6,"time":"2026-12-17T00:12:09.266Z","patch":"19.2","comp":"","units":["da_malzahar19","da_garen19","da_viego19","da_alune19","da_ksante19","da_19_ahri","da_yone19","da_leona19","da_rakan19"]},
      {"id":"VN2_1674660237","place":6,"time":"2026-12-16T15:06:00.951Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_leona19","da_alune19","da_viego19","da_garen19","da_19_ahri","da_yone19","da_ksante19","da_nidalee19"]},
      {"id":"VN2_1674624028","place":6,"time":"2026-12-16T14:34:06.916Z","patch":"19.2","comp":"","units":["da_malzahar19","da_19_ahri","da_ksante19","da_alune19","da_garen19","da_viego19","da_leona19","da_yone19"]},
      {"id":"VN2_1674553843","place":2,"time":"2026-12-16T13:47:17.547Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_leona19","da_viego19","da_malzahar19","da_alune19","da_yone19","da_19_ahri","da_garen19","da_drmundo19"]},
      {"id":"VN2_1674308447","place":3,"time":"2026-12-16T08:59:49.470Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_malzahar19","da_alune19","da_garen19","da_viego19","da_yone19","da_19_ahri","da_leona19","da_19_ahri"]},
      {"id":"VN2_1674241890","place":3,"time":"2026-12-16T07:50:01.933Z","patch":"19.2","comp":"","units":["da_varus19","da_olaf19","da_camille19","da_lucian19","da_swain19","da_galio19","da_vayne19","da_vi19","da_pyke19"]},
      {"id":"VN2_1674209997","place":5,"time":"2026-12-16T07:12:27.400Z","patch":"19.2","comp":"Ziggs · Hyperpop reroll","compId":"hyperpop-reroll","units":["da_ziggs19","da_kobuko19","da_seraphine19_indie","da_lulu19","da_tristana19","da_swain19","da_teemo19","da_nidalee19"]},
      {"id":"VN2_1674136838","place":3,"time":"2026-12-16T05:33:52.477Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_malzahar19","da_ksante19","da_viego19","da_alune19","da_yone19","da_garen19","da_leona19","da_19_ahri","da_drmundo19"]},
      {"id":"VN2_1674095289","place":5,"time":"2026-12-16T04:27:23.208Z","patch":"19.2","comp":"","units":["da_ekko19","da_annie19","da_karthus19","da_olaf19","da_gragas19","da_braum19","da_yorick19"]},
      {"id":"VN2_1674035415","place":4,"time":"2026-12-16T02:52:20.650Z","patch":"19.2","comp":"Ahri · Alune","compId":"ahri-lv8","units":["da_ksante19","da_malzahar19","da_garen19","da_alune19","da_yone19","da_19_ahri","da_viego19","da_leona19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "tôi gà lắm#6699",
    "url": "https://tactics.tools/player/vn/t%C3%B4i%20g%C3%A0%20l%E1%BA%AFm/6699",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"II","points":10,"source":"Tactics.tools","observed":"2026-12-17T03:28:47.399143+00:00"},
    "matches": [
      {"id":"VN2_1674693616","place":7,"time":"2026-12-16T15:32:10.293Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_taric19","da_yorick19","da_twistedfate19"]},
      {"id":"VN2_1674641415","place":4,"time":"2026-12-16T14:55:16.832Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_taric19","da_olaf19","da_vayne19","da_zac19","da_pyke19","da_graves19","da_twistedfate19","da_yorick19"]},
      {"id":"VN2_1674608060","place":8,"time":"2026-12-16T14:23:54.426Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_gnar19","da_zac19","da_vayne19","da_pyke19","da_graves19","da_yorick19"]},
      {"id":"VN2_1674543982","place":2,"time":"2026-12-16T13:43:25.785Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_taric19","da_olaf19","da_gnar19","da_zac19","da_pyke19","da_vayne19","da_yorick19","da_twistedfate19","da_graves19","da_rell19"]},
      {"id":"VN2_1674503516","place":1,"time":"2026-12-16T13:00:28.878Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_gnar19","da_yorick19","da_zac19","da_vayne19","da_pyke19","da_twistedfate19","da_graves19","da_samira19"]},
      {"id":"VN2_1674431264","place":1,"time":"2026-12-16T11:24:11.801Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_vayne19","da_graves19","da_zac19","da_pyke19","da_twistedfate19","da_yorick19","da_kayle19","da_locke19"]},
      {"id":"VN2_1674399183","place":4,"time":"2026-12-16T10:42:09.607Z","patch":"19.2","comp":"","units":["da_renekton19","da_ashe19","da_jax19","da_bard19","da_ksante19","da_galio19","da_kayle19","da_lucian19"]}
    ]
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "toi se tro lai#2311",
    "url": "https://tactics.tools/player/vn/toi%20se%20tro%20lai/2311",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1356,"source":"Tactics.tools","observed":"2026-12-17T03:25:49.379301+00:00"},
    "matches": [
      {"id":"VN2_1674889995","place":1,"time":"2026-12-16T19:15:33.781Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_gragas19","da_ksante19","da_ekko19","da_aurora19","da_graves19","da_pyke19"]},
      {"id":"VN2_1674873726","place":6,"time":"2026-12-16T18:44:29.292Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_gnar19","da_olaf19","da_vayne19","da_graves19","da_zac19","da_pyke19","da_taric19","da_yorick19"]},
      {"id":"VN2_1674853204","place":2,"time":"2026-12-16T18:06:38.174Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_nasus19","da_lillia19","da_seraphine19_indie","da_kennen19","da_jax19","da_ksante19","da_leona19","da_vi19","da_vladimir19"]},
      {"id":"VN2_1674745484","place":4,"time":"2026-12-16T16:19:14.803Z","patch":"19.2","comp":"","units":["da_camille19","da_swain19","da_samira19","da_vayne19","da_pyke19","da_locke19","da_olaf19","da_shyvana19","da_twistedfate19"]}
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
    "player": "Y TASK D2JP#1129",
    "url": "https://tactics.tools/player/vn/Y%20TASK%20D2JP/1129",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"CHALLENGER","division":"I","points":1069,"source":"Tactics.tools","observed":"2026-12-17T03:25:55.142983+00:00"},
    "matches": [
      {"id":"VN2_1674914104","place":1,"time":"2026-12-16T19:48:23.673Z","patch":"19.2","comp":"Ahri · Yuumi Encore","units":["da_galio19","da_yuumi19","da_19_ahri","da_illaoi19","da_lucian19","da_ksante19","da_leona19","da_garen19","da_smeech19","da_nidalee19"]},
      {"id":"VN2_1674725464","place":1,"time":"2026-12-16T15:59:19.221Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_illaoi19","da_braum19","da_swain19","da_draven19","da_kaisa19","da_vayne19","da_twistedfate19","da_mel19"]},
      {"id":"VN2_1674630051","place":2,"time":"2026-12-16T14:40:42.870Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_kennen19","da_evelynn19","da_ksante19","da_gragas19","da_graves19","da_ekko19","da_pyke19","da_aurora19"]},
      {"id":"VN2_1674588005","place":5,"time":"2026-12-16T14:10:26.362Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_kennen19","da_lillia19","da_seraphine19_indie","da_jax19","da_nasus19","da_ksante19","da_vi19"]},
      {"id":"VN2_1674474183","place":1,"time":"2026-12-16T12:19:18.247Z","patch":"19.2","comp":"","units":["da_galio19","da_swain19","da_garen19","da_19_ahri","da_nidalee19","da_leona19","da_mel19","da_rakan19","da_lucian19"]},
      {"id":"VN2_1674443431","place":1,"time":"2026-12-16T11:41:04.261Z","patch":"19.2","comp":"","units":["da_draven19","da_braum19","da_olaf19","da_illaoi19","da_swain19","da_vayne19","da_twistedfate19","da_samira19"]},
      {"id":"VN2_1674405882","place":2,"time":"2026-12-16T11:02:23.355Z","patch":"19.2","comp":"Zac · Taliyah Beach Pop","units":["da_taric19","da_renekton19","da_syndra19","da_pyke19","da_zac19","da_taliyah19","da_yuumi19","da_graves19","da_illaoi19"]},
      {"id":"VN2_1674386072","place":5,"time":"2026-12-16T10:23:27.015Z","patch":"19.2","comp":"Ashe · Lulu Hyperpop","compId":"academy-ashe-lulu","units":["da_ziggs19","da_taric19","da_lulu19","da_ashe19","da_annie19","da_syndra19","da_yunara19"]},
      {"id":"VN2_1674360067","place":7,"time":"2026-12-16T09:51:48.428Z","patch":"19.2","comp":"Qiyana · Evelynn Ngoại Đạo","compId":"academy-samira-qiyana","units":["da_qiyana19","da_gragas19","da_evelynn19","da_kennen19","da_ksante19","da_ekko19","da_graves19"]},
      {"id":"VN2_1674322085","place":1,"time":"2026-12-16T09:10:31.541Z","patch":"19.2","comp":"Jax · Seraphine EDM","compId":"edm-jax","units":["da_jax19","da_lillia19","da_ksante19","da_seraphine19_indie","da_nasus19","da_tibbers19","da_leona19","da_vi19","da_vladimir19"]},
      {"id":"VN2_1674280890","place":7,"time":"2026-12-16T08:35:12.741Z","patch":"19.2","comp":"","units":["da_gnar19","da_braum19","da_gragas19","da_olaf19","da_draven19","da_kaisa19","da_yorick19"]},
      {"id":"VN2_1673962798","place":3,"time":"2026-12-15T22:08:09.576Z","patch":"19.2","comp":"Draven · Kai’Sa Illbeats","compId":"illbeats-draven","units":["da_olaf19","da_swain19","da_kaisa19","da_braum19","da_draven19","da_vayne19","da_illaoi19"]},
      {"id":"VN2_1673960185","place":2,"time":"2026-12-15T21:26:41.240Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_graves19","da_yorick19","da_zac19","da_vayne19","da_pyke19","da_twistedfate19","da_gnar19","da_samira19"]}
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
  },
  {
    "patch": "19.2",
    "verifiedPatch": "19.2",
    "region": "VN",
    "player": "아인 득#nvad",
    "url": "https://tactics.tools/player/vn/%EC%95%84%EC%9D%B8%20%EB%93%9D/nvad",
    "source": "Tactics.tools",
    "consecutive": true,
    "rank": {"tier":"DIAMOND","division":"IV","points":0,"source":"Tactics.tools","observed":"2026-12-17T03:28:57.641230+00:00"},
    "matches": [
      {"id":"VN2_1674299719","place":8,"time":"2026-12-16T08:51:36.969Z","patch":"19.2","comp":"Jinx · Mel Jazz","compId":"ionic-jazz","units":["da_jinx19","da_yuumi19","da_mel19","da_lucian19","da_braum19","da_annie19","da_galio19","da_shyvana19"]},
      {"id":"VN2_1674269846","place":5,"time":"2026-12-16T08:17:54.078Z","patch":"19.2","comp":"Vayne · Graves Dũng Sĩ","compId":"academy-vayne-graves","units":["da_olaf19","da_taric19","da_graves19","da_zac19","da_vayne19","da_pyke19","da_yorick19","da_gnar19","da_twistedfate19"]}
    ]
  }
];
