"use strict";

window.TFT_STRATEGIES = {
  // These are targets for the reroll line. The second column is worth chasing only if close.
  reroll: {
    "senna-reroll-4":["Senna","Lucian|Braum"],
    "punch-line-sett":["Sett",""],
    "renata-bodyguards":["Jax|Nasus|Renata Glasc",""],
    "dancin-n-prancin-lillia":["Lillia|Neeko","Gragas"],
    "k-da-reroll":["Neeko","Gragas|Lillia"],
    "bite-marks-elise":["Elise","Yunara"],
    "draven-viego":["Draven|Viego","Braum"],
    "emo-slayers":["Viego|Briar","Amumu"],
    "illbeats-draven":["Draven","Braum"],
    "encore-ezreal":["Ezreal","Lucian|Nasus"],
    "axe-crescendo-olaf":["Olaf","Taric"],
    "malzahar-reroll-3":["Malzahar|Ekko","Braum"],
    "hyperpop-reroll":["Ziggs|Kobuko","Lulu|Tristana"],
    "hes-electric-kennen":["Kennen","Nasus"],
    "trickshot-draven":["Draven","Braum|Kai'Sa"],
    "lifeguard-on-duty-renekton":["Renekton","Ashe|Illaoi"],
    "tibbers-i-cant-see-the-stage":["Annie|Tibbers","Lux"],
    "cn-hyper-singer":["Ziggs|Kobuko","Lulu|Tristana"],
    "full-tanky-malzahar":["Malzahar|Ekko","Braum"],
    "bardxophone":["Bard|Amumu",""],
    "camille":["Camille|Karthus","Braum|Swain"],
    "good-collab-karthus":["Karthus|Annie","Zoe|Renekton"],
    "illbeats-ashe":["Ashe|Illaoi","Renekton|Jax"],
    "special-qiyana-rng":["Qiyana|Samira","Gragas|Annie"],
    "edm-jax":["Jax|Nasus|Seraphine","Kennen|Lillia"],
    "jax-bard-swiftstriker":["Jax|Nasus",""],
    "not-solo-evelynn":["Evelynn|Kai'Sa","Ekko"],
    "i-love-u-yunara":["Yunara|Elise","Ziggs|Kobuko"],
    "baron-phi-thuong":["Malzahar|Ekko","Braum"]
  },
  roleBuilds: {
    Tank:["Gargoyle Stoneplate","Warmog's Armor","Spirit Visage"],
    "Magic Caster":["Spear of Shojin","Jeweled Gauntlet","Rabadon's Deathcap"],
    "Attack Caster":["Spear of Shojin","Infinity Edge","Giant Slayer"],
    "Magic Marksman":["Guinsoo's Rageblade","Nashor's Tooth","Jeweled Gauntlet"],
    "Attack Marksman":["Guinsoo's Rageblade","Infinity Edge","Last Whisper"],
    "Magic Fighter":["Bloodthirster","Jeweled Gauntlet","Titan's Resolve"],
    "Attack Fighter":["Bloodthirster","Titan's Resolve","Sterak's Gage"],
    "Magic Assassin":["Edge of Night","Jeweled Gauntlet","Hand Of Justice"],
    "Attack Assassin":["Edge of Night","Infinity Edge","Hand Of Justice"],
    "Magic Specialist":["Spear of Shojin","Morellonomicon","Void Staff"],
    "Attack Specialist":["Infinity Edge","Spear of Shojin","Last Whisper"],
    "Hybrid Specialist":["Guinsoo's Rageblade","Infinity Edge","Last Whisper"]
  },
  // TFT Flow, 22/12/2026: https://tftflow.com/composition/set19/k-da-reroll
  conditionalLoadouts: {
    "k-da-reroll":{
      da_evelynn19:[{
        condition:"da_renegade19_emblem",
        slots:[
          ["da_nashorstooth"],
          ["da_jeweledgauntlet","da_rabadonsdeathcap"],
          ["da_strikersflail","da_rabadonsdeathcap","da_quicksilver","da_hextechgunblade","da_giantslayer"]
        ]
      }]
    }
  },
  slotGroups: [
    ["Năng lượng","Spear of Shojin|Blue Buff|Adaptive Helm|Nashor's Tooth","Shojin hợp tướng đánh đều; Bùa Xanh hợp kỹ năng ít mana. Chọn Mũ Thích Nghi nếu cần cả mana và kháng."],
    ["Tốc đánh","Guinsoo's Rageblade|Quicksilver|Kraken's Fury|Red Buff|Nashor's Tooth","Cuồng Đao tăng tốc tốt trong giao tranh dài. Dùng Thủy Ngân khi sợ khống chế, Bùa Đỏ nếu đội thiếu giảm hồi máu."],
    ["Sát thương vật lý","Infinity Edge|Deathblade|Giant Slayer|Striker's Flail","Vô Cực hợp kỹ năng vật lý cần chí mạng. Kiếm Tử Thần dồn AD, Diệt Khổng Lồ hợp khi gặp dàn tank dày."],
    ["Sát thương phép","Jeweled Gauntlet|Rabadon's Deathcap|Archangel's Staff|Giant Slayer|Striker's Flail","Mũ Phù Thủy cho AP ngay, Quyền Trượng Thiên Thần mạnh dần. Chùy hợp khi đã có chí mạng."],
    ["Hồi phục","Bloodthirster|Hand Of Justice|Hextech Gunblade","Huyết Kiếm cho lá chắn ở tuyến trước. Kiếm Súng hỗ trợ đồng đội, Công Lý hợp khi cần thêm chỉ số tấn công."],
    ["Bảo vệ chủ lực","Edge of Night|Quicksilver|Sterak's Gage|Steadfast Heart","Bóng Tối chống bị dồn chết. Thủy Ngân giữ nhịp đánh trước khống chế. Móng Vuốt hợp khi chủ lực cần thêm máu."],
    ["Chống chịu","Gargoyle Stoneplate|Warmog's Armor|Spirit Visage|Protector's Vow|Crownguard|Steadfast Heart|Bramble Vest|Dragon's Claw","Thú Tượng hợp tank đứng đón nhiều mục tiêu. Giáp Gai khi sảnh thiên AD, Vuốt Rồng khi sảnh thiên AP."],
    ["Giảm giáp","Last Whisper|Evenshroud","Đưa Giáp Vai cho tank nếu muốn chừa ô cho carry và tank đứng được gần địch."],
    ["Giảm kháng phép","Ionic Spark|Void Staff","Nỏ Sét nên đặt tuyến trước. Trượng Hư Vô dùng được ở tầm xa."],
    ["Giảm hồi máu","Morellonomicon|Sunfire Cape|Red Buff","Cho tướng quét diện rộng giữ Quỷ Thư, tank giữ Áo Choàng Lửa, hoặc xạ thủ giữ Bùa Đỏ."]
  ],
  signatures: {
    "Mordekaiser": {
      items:"Bloodthirster|Guinsoo's Rageblade|Edge of Night",
      swaps:[
        ["Quicksilver","Thay Áo Choàng Bóng Tối khi sảnh nhiều choáng hoặc hất tung và Mordekaiser cần giữ nhịp đánh đầu giao tranh."],
        ["Hand Of Justice","Dùng Công Lý khi thiếu Huyết Kiếm để giữ hồi phục và tăng sát thương."],
        ["Titan's Resolve","Khi đứng tuyến trước và cần thêm kháng trong giao tranh dài, chọn Quyền Năng cho ô flex."]
      ],
      guide:"https://tftflow.com/champions/set19/mordekaiser"
    },
    "Baron Nashor": {
      items:"Bloodthirster|Infinity Edge|Deathblade",
      swaps:[["Adaptive Helm","Chọn Mũ Thích Nghi khi dùng bộ Ấn Phi Thường + Kính Nhắm Ma Pháp để tăng nhịp tung chiêu."]],
      guide:"https://tftflow.com/champions/set19/baron-nashor"
    },
    "Wukong": {
      items:"Gargoyle Stoneplate|Warmog's Armor|Spirit Visage",
      swaps:[["Protector's Vow","Cho Ngộ Không tung chiêu sớm hơn và trụ thêm lượt khi xuống máu."],["Crownguard","Dùng khi nhiều gậy và giáp; cần lá chắn để sống tới lần tung chiêu đầu."]],
      guide:"https://tftflow.com/composition/set19/gu-feng"
    },
    "Rakan": {
      items:"Edge of Night|Jeweled Gauntlet|Hand Of Justice",
      swaps:[["Hextech Gunblade","Thay Công Lý khi muốn thêm hồi máu cho đồng minh."],["Quicksilver","Thay Bóng Tối khi sảnh nhiều khống chế mở giao tranh và bạn đã có hồi phục."]],
      guide:"https://lacasitadeltft.com/en/tierlist/comps/19/legendary-nidalee-flex"
    },
    "Xayah": {
      items:"Spear of Shojin|Infinity Edge|Last Whisper",
      swaps:[["Blue Buff","Dùng cho ô hồi mana khi thiếu Kiếm + Nước Mắt."],["Deathblade","Thay Cung Xanh nếu đội đã có giảm giáp ổn định."],["Giant Slayer","Khi đối thủ có nhiều máu và giảm giáp đã có trong đội."]],
      guide:"https://tftflow.com/composition/set19/gu-feng"
    },
    "Ahri": {
      items:"Spear of Shojin|Nashor's Tooth|Jeweled Gauntlet",
      swaps:[["Blue Buff","Chọn thay Shojin khi có sẵn Bùa Xanh."],["Rabadon's Deathcap","Đầu tư AP nếu đã có đủ năng lượng từ đồ và đội."]],
      guide:"https://tftflow.com/composition/set19/choreographer-ahri"
    },
    "Jinx": {
      items:"Guinsoo's Rageblade|Infinity Edge|Last Whisper",
      swaps:[["Kraken's Fury","Tăng sát thương đánh tay khi đã có tốc đánh và giảm giáp."],["Giant Slayer","Thay Cung Xanh khi đồng đội có giảm giáp và đối thủ nhiều tank."]],
      guide:"https://tftflow.com/composition/set19/ionic-jazz"
    },
    "Malzahar": {
      items:"Jeweled Gauntlet|Striker's Flail|Hextech Gunblade",
      swaps:[["Rabadon's Deathcap","Bổ sung AP khi đã chạm 5 Phi Thường."],["Archangel's Staff","Chọn khi Ekko đủ khỏe để kéo dài giao tranh."]],
      guide:"https://tftflow.com/composition/set19/malzahar-reroll-3"
    },
    "Neeko": {
      swaps:[["Rabadon's Deathcap","Thay ô sát thương nếu không ghép được Găng Bảo Thạch."],["Spear of Shojin","Có thể dùng thay Bùa Xanh khi cần hồi mana và có kiếm dư."]],
      guide:"https://tftflow.com/composition/set19/k-da-reroll"
    }
  },
  itemPicks: [
    ["Manazane","Ahri|Teemo|Mel|Aurora|Janna","S","Tăng nhịp tung chiêu sau lần dùng đầu. Giữ ô còn lại cho sát thương hoặc hiệu ứng cần thiết."],
    ["Gold Collector","Jhin|Zeri|Draven|Xayah","S","Dứt điểm để có cơ hội kiếm thêm vàng. Tốt khi carry đã đủ sát thương để kết liễu."],
    ["Blighting Jewel","Lillia|Kennen|Renata Glasc","S","Ưu tiên tướng gây sát thương phép lặp lại. Lillia và Kennen cần đúng lõi anh hùng."],
    ["Horizon Focus","Baron Nashor|Garen","A","Hợp khi kỹ năng khống chế nhiều mục tiêu. Baron tận dụng hất tung diện rộng."],
    ["Rapid Firecannon","Mordekaiser|Twisted Fate|Locke|Kayle","S","Tăng tầm để tướng duy trì nhịp đánh. Xếp đội theo dạng đánh xa khi có tạo tác này."],
    ["Statikk Shiv","Twisted Fate|Kayle|Ziggs|Mel|Aurora","A","Hợp với tướng có tốc độ đánh hoặc lượng AP cao. Cần đòn đánh để kích tia điện."],
    ["Lightshield Crest","Wukong|Leona|Shyvana|Zac|Gragas","A","Dùng trên tank có nhiều Giáp và Kháng Phép để tăng lá chắn cho đồng minh."],
    ["Death's Defiance","Mordekaiser|Viego|Smeech|Lee Sin","A","Đấu sĩ cần thời gian hút máu trở lại hợp món trì hoãn sát thương."],
    ["Seeker's Armguard","Lillia|Gwen|Rakan|Briar","A","Cần tham gia hạ gục sớm để tích sức mạnh và kháng."],
    ["Titanic Hydra","Graves|Renekton|Olaf|Sett","A","Tận dụng đòn đánh của đấu sĩ có máu cao. Với Renekton, cân nhắc khi chơi lõi cứu hộ."],
    ["Zhonya's Paradox","Mordekaiser|Rakan|Lillia|Gwen|Viego","A","Giữ mạng cho chủ lực tuyến trước khi bị dồn sát thương."],
    ["Silvermere Dawn","Senna|Sett|Viego","A","Chọn khi bộ kỹ năng và đồ còn lại vẫn làm việc với tốc đánh bị khóa."],
    ["Lich Bane","Ahri|Ezreal|Mel|Kai'Sa","A","Hợp tướng có thể đánh thường ngay sau mỗi lần dùng kỹ năng."],
    ["Dawncore","Ahri|Rakan|Seraphine|Teemo|Neeko","A","Ưu tiên pháp sư muốn tung chiêu lặp lại, kiểm tra nhịp với bộ đồ còn lại."],
    ["Infinity Force","Graves|Lee Sin|Smeech|Mordekaiser","A","Đấu sĩ tận dụng nhiều loại chỉ số trong cùng một ô."],
    ["Wit's End","Kayle|Ziggs|Twisted Fate|Kai'Sa","A","Hợp hướng đánh nhanh gây sát thương phép và cần hồi phục."],
    ["Fishbones","Jinx|Aphelios|Vayne","A","Hợp khi tầm đánh và chọn mục tiêu mới có lợi. Dùng giảm giáp từ đồng đội nếu mục tiêu thay đổi nhiều."],
    ["Aegis of Dawn","Wukong|Rell|Shyvana","B","Tank đứng sát nhiều địch để hút giáp, có thể ghép cặp với Aegis of Dusk."],
    ["Aegis of Dusk","Wukong|Leona|Dr. Mundo","B","Tận dụng kháng phép trên tank đứng cận chiến. Hai Aegis cùng cầm tăng nhịp kích hiệu ứng."],
    ["Cappa Juice","Jinx|Jhin|Teemo","B","Gắn lên chủ lực hay tham gia hạ gục và có dàn trước giữ mạng."],
    ["Eternal Pact","Janna|Yuumi|Mel","B","Tướng tuyến sau kết nối với tank có nhiều máu và hưởng lợi từ việc tank tung kỹ năng thường xuyên."],
    ["Flickerblades","Twisted Fate|Kayle|Jinx|Ziggs","A","Tốt khi người cầm liên tục ra đòn. Dùng cùng đồ sát thương thay vì dồn mọi ô vào tốc đánh."],
    ["Forbidden Idol","Garen|Leona|Thresh","B","Chọn tank có lá chắn từ kỹ năng để tích thêm máu trong giao tranh."],
    ["Gambler's Blade","Yunara|Ziggs|Bard|Twisted Fate","B","Cho tướng tốc đánh để lấy vàng. Ưu tiên khi vẫn duy trì được lượng vàng trong ngân hàng."],
    ["Hellfire Hatchet","Graves|Olaf|Sett|Smeech","B","Đấu sĩ máu cao tận dụng thêm sát thương đòn đánh và tốc đánh khi mất máu."],
    ["Hullcrusher","Amumu|Wukong|Zac","B","Tank đứng một mình hoặc tách khỏi góc chính để kích chỉ số đầu giao tranh."],
    ["Luden's Tempest","Jhin|Nidalee|Vladimir","B","Hợp kỹ năng dồn sát thương lớn đủ kết liễu để tận dụng sát thương dư."],
    ["Mittens","Kayle|Ziggs|Twisted Fate","B","Cho tướng cần nhiều tốc đánh khi gặp làm chậm và giảm hồi máu."],
    ["Mogul's Mail","Wukong|Zac|Leona","B","Cho tank chịu nhiều đòn nhỏ để đạt đủ cộng dồn và bắt đầu sinh vàng."],
    ["Sniper's Focus","Jhin|Vayne|Zeri|Twisted Fate","A","Xếp hàng sau và chọn góc cách mục tiêu xa để hưởng khuếch đại."],
    ["Talisman of Ascension","Lillia|Gwen|Wukong","B","Dùng khi người cầm có đồ sống sót và đội đánh đủ lâu để kích mốc 22 giây."],
    ["The Indomitable","Thresh|Wukong|Rell","B","Cho một tank tuyến đầu muốn kéo mục tiêu tới gần, kiểm tra vị trí trước giao tranh."],
    ["Void Gauntlet","Dr. Mundo|Zac|Amumu|Sett","B","Máu cao tăng giá trị vụ nổ. Xếp người cầm gần nhiều mục tiêu."],
    ["Bramble Vest","Garen|Leona|Wukong|Zac","B","Đổi vào ô kháng khi đối thủ chủ yếu gây sát thương vật lý."],
    ["Dragon's Claw","Wukong|Leona|Dr. Mundo|Rell","B","Ưu tiên khi gặp nhiều chủ lực phép."],
    ["True Damage Emblem","Jinx|Jhin|Viego","A","Chọn carry trái hệ nếu ấn chạm mốc True Damage mới. Chọn mặt theo thế trận."],
    ["Prodigy Emblem","Baron Nashor|Ahri|Mel|Rakan","A","Gắn lên tướng tung chiêu chính khi đưa được đội tới mốc Phi Thường mới."],
    ["Swiftstriker Emblem","Mordekaiser|Twisted Fate|Lucian","A","Ưu tiên quân đánh thường nhiều và bật thêm mốc Tốc Kích."],
    ["Rock Emblem","Shyvana|Yorick|Mordekaiser","A","Dùng để nối tướng tuyến trước vào mốc Rock."],
    ["Jazz Emblem","Rell|Leona|Garen","A","Cho quân sẽ ở lại cuối trận cầm nếu giúp đạt mốc Jazz."],
    ["Pentakill Emblem","Locke|Yasuo|Briar","A","Tốt khi bổ sung mốc Pentakill và tướng cầm hưởng sát thương hỗn hợp."],
    ["Arcanist Emblem","Ahri|Janna|Rakan|Syndra","A","Đặt trên carry phép nếu thêm được mốc Pháp Sư."],
    ["K/DA Emblem","Annie|Kennen|Ekko","A","Ưu tiên tướng nâng nhiều sao. Một người cầm 3★ đóng góp 3 sao K/DA."],
    ["Frontman Emblem","Annie|Leona|Braum","A","Gắn tank trái hệ giữ lâu để mở mốc Hát Chính."],
    ["Ionic Spark Emblem","Braum|Galio|Mel","A","Dùng khi giúp chạm mốc Ionic Spark mới, giữ chỗ cho các quân Jazz."],
    ["Choreographer Emblem","Mel|Aurora|Leona","A","Hợp khi đóng mốc Biên Đạo. Dàn trước hưởng khiên, dàn sau hưởng khuếch đại."],
    ["Hitmaker Emblem","Wukong|Aurora|Kai'Sa","A","Chọn khi giúp bật mốc với Xayah, Jinx, Lucian hoặc Tristana."],
    ["Heartsteel Emblem","Braum|Swain|Yasuo","A","Đưa lên quân sẽ giữ lâu nếu chạm mốc Heartsteel tiếp theo."]
  ],
  combos: [
    {
      id:"baron-prodigy", title:"Baron · Phi Thường", unit:"Baron Nashor", tier:"S",
      equipment:"Prodigy Emblem|Horizon Focus|Adaptive Helm",
      why:"Kỹ năng hất tung cả bàn, cho Kính Nhắm Ma Pháp nhiều mục tiêu để kích sét. Phi Thường và Mũ Thích Nghi giúp Baron dùng kỹ năng lại sớm hơn.",
      condition:"Mở Baron bằng đủ 5 nhạc cụ và 60.000 sát thương từ Malzahar. Giữ 2 ô cho Baron; 4 quân Phi Thường gốc cùng Baron cầm Ấn đạt mốc 5.",
      comp:"baron-phi-thuong", source:"https://tftflow.com/champions/set19/baron-nashor"
    },
    {
      id:"rakan-radiant", title:"Rakan · Đồ Ánh Sáng nhân bản", unit:"Rakan", tier:"S",
      equipment:"Radiant Jeweled Gauntlet|Edge of Night|Hand Of Justice",
      why:"Hai phân thân của Rakan ở 1★/2★ sao chép đồ ghép, đồ Ánh Sáng và Ấn. Găng Ánh Sáng cho cả nhóm thêm sát thương phép.",
      condition:"Hoàn thành hai mốc chuỗi ở cấp 8+. Đặt Rakan và phân thân lệch cánh ở hàng sau nếu muốn hưởng sát thương Biên Đạo.",
      comp:"rakan-bien-dao", source:"https://tftflow.com/champions/set19/rakan"
    },
    {
      id:"lillia-jewel", title:"Lillia · Đá Hắc Hóa", unit:"Lillia", tier:"S",
      equipment:"Blighting Jewel|Bloodthirster|Titan's Resolve",
      why:"Lõi anh hùng biến Lillia thành đấu sĩ phép gây sát thương nhiều lần. Đá Hắc Hóa tận dụng nhịp gây sát thương; Huyết Kiếm và Quyền Năng kéo dài thời gian nhảy.",
      condition:"Có Dancin’ n’ Prancin’ và vào được Lillia 3★. Giữ K/DA đủ tổng sao.",
      comp:"dancin-n-prancin-lillia", source:"https://tftflow.com/composition/set19/dancin-n-prancin-lillia"
    },
    {
      id:"morde-rfc", title:"Mordekaiser · Đại Bác Liên Thanh", unit:"Mordekaiser", tier:"S",
      equipment:"Rapid Firecannon|Guinsoo's Rageblade|Jeweled Gauntlet",
      why:"Đại Bác cho Mordekaiser đánh từ xa để tích nhịp Cuồng Đao với ít áp lực hơn. Găng Bảo Thạch tăng sức mạnh cú kéo diện rộng.",
      condition:"Giữ Yorick làm tank chính. Dùng bộ hồi phục hoặc Thủy Ngân để giữ nhịp khi thiếu Đại Bác.",
      comp:"pentakill", source:"https://tftflow.com/champions/set19/mordekaiser"
    },
    {
      id:"wukong-crest", title:"Ngộ Không · Khiên từ kháng", unit:"Wukong", tier:"A",
      equipment:"Lightshield Crest|Gargoyle Stoneplate|Warmog's Armor",
      why:"Ngộ Không lấy Giáp và Kháng Phép bằng phân thân. Huy Hiệu Thánh Khiên tính lá chắn từ tổng hai chỉ số đó, nên hợp dàn tank sống lâu.",
      condition:"Cho Ngộ Không đối diện cụm đông để kỹ năng đi qua nhiều mục tiêu. Chọn đồ thường khi chưa có tạo tác.",
      comp:"wukong-co-phong-lv8", source:"https://beta.tft.tools/info/items"
    },
    {
      id:"tf-shiv", title:"Twisted Fate · Bão bài và tia điện", unit:"Twisted Fate", tier:"A",
      equipment:"Statikk Shiv|Rapid Firecannon|Guinsoo's Rageblade",
      why:"Kỹ năng tăng tốc cho các đòn ném bài. Dao Điện hưởng lợi từ nhịp đánh nhanh, Đại Bác giúp duy trì tầm bắn.",
      condition:"Dồn đồ lên Twisted Fate khi đã có dàn trước đủ khỏe và có đường lên 9.",
      comp:"legendary-nidalee-flex", source:"https://lacasitadeltft.com/en/tierlist/comps/19/legendary-nidalee-flex"
    },
    {
      id:"ahri-manazane", title:"Ahri · Thánh Kiếm Manazane", unit:"Ahri", tier:"A",
      equipment:"Manazane|Jeweled Gauntlet|Rabadon's Deathcap",
      why:"Sau lần tung chiêu đầu, Manazane cấp thêm mana để Ahri dồn nhiều lần kỹ năng trong cửa sổ ngắn.",
      condition:"Ưu tiên dàn trước đã nâng sao. Chừa ô AP hoặc hiệu ứng nếu mana đã đủ.",
      comp:"choreographer-ahri", source:"https://tftflow.com/composition/set19/choreographer-ahri"
    },
    {
      id:"xayah-collector", title:"Xayah · Đại Bác Hải Tặc", unit:"Xayah", tier:"A",
      equipment:"Gold Collector|Spear of Shojin|Infinity Edge",
      why:"Kỹ năng Xayah tận dụng kết liễu để lấy thêm vàng. Giữ Xayah sớm còn tích tiến độ cho ba quân Cổ Phong khác.",
      condition:"Dùng khi Xayah đã giữ được máu. Chuyển giảm giáp sang tank hoặc carry phụ nếu cần.",
      comp:"gu-feng", source:"https://tftflow.com/composition/set19/gu-feng"
    }
  ]
};

const newGuides = [
  "wukong-co-phong-lv8~Xayah – Ngộ Không · Cổ Phong cấp 8~Hỗn hợp~Xayah|Wukong|Janna~Ra Xayah sớm, đủ đồ AD và tank, cần ổn định ở 8 trước khi đẩy 9.~Cho Xayah 1★ vào ngay để tích 25.000 sát thương đồng minh. Dùng Lucian bật Hitmaker.~Roll cấp 8 lấy Xayah và Ngộ Không 2★. Khi chưa đủ 25 vàng lãi để mở Janna, giữ một quân tuyến sau 2★.~Lên 9 thêm Lee Sin nếu đã gây đủ 40 sát thương người chơi với Xayah. Đổi theo khung Cổ Phong 4 khi đủ quân.~Giữ vàng cho đợt roll Ngộ Không và Xayah ở 8 nếu đang mất máu.~gu-feng|cn-gu-feng-jazz|ionic-jazz",
  "rakan-bien-dao~Rakan – Ahri · Biên Đạo~AP~Rakan|Ahri|Garen~Mở được Rakan ở cấp 8+, có bộ AP cận chiến dư và bàn còn đủ máu lên 9.~Neeko hoặc Renata giữ AP. Dùng tuyến trước 2★ để giữ máu.~Ổn định bằng Ahri và Garen 2★ ở cấp 8. Giữ đủ máu để hoàn thành các chuỗi của Rakan.~Lên 9 chơi Rakan + Nidalee cùng Ahri + Garen bật 4 Biên Đạo. Rell và Mel nối R&B. Đặt Rakan và phân thân lệch cánh.~Nếu chưa mở Rakan, giữ Viego và đi theo Ahri Biên Đạo. Đồ AP cận chiến giữ lại cho Nidalee khi cần.~choreographer-ahri|legendary-nidalee-flex|alistar-aurora~Cần mở Rakan. Dùng Ahri 2★ giữ bàn trước khi đầu tư vào quân 7 vàng.",
  "baron-phi-thuong~Baron Nashor · Phi Thường~Hỗn hợp~Malzahar|Ekko|Baron Nashor~Có Malzahar sớm và Ấn Phi Thường, đã tích nhạc cụ. Kính Nhắm Ma Pháp nâng sức mạnh cuối trận.~Bật Phi Thường bằng Neeko, Lux hoặc Ekko. Mua đủ bộ 5 nhạc cụ qua cửa hàng.~Roll 7 ưu tiên Malzahar và Ekko 3★. Dùng 5 Phi Thường cho Malzahar khi đã đủ quân.~Thêm Baron ở 9 với 2 ô. Khi Baron mang Ấn, bạn có thể rút Lux để dùng Dr. Mundo mà vẫn có 5 Phi Thường.~Không có Ấn thì giữ Lux thay Dr. Mundo. Khi Baron chưa mở, tiếp tục chơi Malzahar Phi Thường.~malzahar-reroll-3|full-tanky-malzahar|choreographer-ahri~Bàn mẫu dùng Baron mang Ấn Phi Thường."
];
const book = window.PLAYBOOK;
book.guides = book.guides.map(row => row
  .replace("gu-feng~Xayah · Cổ Phong~", "gu-feng~Xayah – Ngộ Không · Cổ Phong~")
  .replace("Malzahar nhiều bản sao, có đồ mana hoặc Ấn Phi Thường.", "Malzahar nhiều bản sao, có đồ AP hoặc Ấn Phi Thường. Mốc 5 đã cấp mana.")
);
book.guides.push(...newGuides);
book.extra.push(
  {id:"wukong-co-phong-lv8",tier:"B",pace:"fast8",url:"https://tftflow.com/composition/set19/gu-feng",board:"Wukong@3:GargoyleStoneplate,WarmogsArmor,SpiritVisage|Leona@2|K'Sante@4|Swain@1|Galio@10|Xayah@21:SpearOfShojin,InfinityEdge,LastWhisper|Lucian@23|Janna@26:Morellonomicon,RabadonsDeathcap,SpearOfShojin"},
  {id:"rakan-bien-dao",tier:"B",pace:"fast9",url:"https://lacasitadeltft.com/en/tierlist/comps/19/legendary-nidalee-flex",board:"Garen@3:GargoyleStoneplate,Crownguard,WarmogsArmor|Leona@2|K'Sante@4|Rell@5|Swain@6|Rakan@14:EdgeOfNight,JeweledGauntlet,HandOfJustice|Nidalee@20:StrikersFlail,HandOfJustice|Ahri@21:SpearOfShojin,JeweledGauntlet,RabadonsDeathcap|Mel@27:Morellonomicon,BlueBuff"},
  {id:"baron-phi-thuong",tier:"B",pace:"reroll3",url:"https://tftflow.com/champions/set19/baron-nashor",board:"Ekko@3:GargoyleStoneplate,Crownguard,SpiritVisage|Braum@2|Leona@4|Dr. Mundo@5|Baron Nashor@12:Artifact_HorizonFocus,AdaptiveHelm|Malzahar@21:JeweledGauntlet,StrikersFlail,HextechGunblade|Neeko@23|Alune@27:Morellonomicon,AdaptiveHelm",emblems:{"Baron Nashor":"Prodigy"}}
);
book.flex.push(
  "emblem~Prodigy Emblem~Bật 5 Phi Thường sớm hoặc cho Baron cầm khi đã mở khóa.~baron-phi-thuong|full-tanky-malzahar",
  "artifact~Horizon Focus~Baron hất tung nhiều mục tiêu để kích sét. Kết hợp Ấn Phi Thường và Mũ Thích Nghi nếu đủ điều kiện.~baron-phi-thuong",
  "artifact~Lightshield Crest~Cho Ngộ Không hoặc Gragas cầm khi chơi tank giáp và kháng phép.~gu-feng|wukong-co-phong-lv8|k-da-reroll",
  "artifact~Dawncore~Hợp Neeko hoặc Seraphine khi cần tung kỹ năng nhiều lần.~k-da-reroll",
  "emblem~Choreographer Emblem~Gắn lên một quân trái hệ nếu giúp đạt mốc Biên Đạo mới.~rakan-bien-dao",
  "radiant~Radiant Jeweled Gauntlet~Rakan và phân thân cùng hưởng đồ Ánh Sáng sau khi mở được.~rakan-bien-dao|legendary-nidalee-flex",
  "augment~The Trait Tree~Ba Ấn ngẫu nhiên. Chọn hướng theo Ấn thật sự nhận được và mốc dễ đạt.~jazz-3-an|baron-phi-thuong",
  "augment~The Trait Tree+~Ba Ấn ngẫu nhiên và Búa Rèn để tìm mốc hữu dụng.~jazz-3-an|baron-phi-thuong",
  "augment~The Immortal Journey~Có Xayah và Shojin sớm để làm nhiệm vụ Cổ Phong.~gu-feng|wukong-co-phong-lv8|cn-gu-feng-jazz",
  "augment~Baron's Lair~Có thêm đồ tank và chỉ số trong giao tranh kéo dài.~baron-phi-thuong|malzahar-reroll-3",
  "augment~Axe Crescendo~Bật biến thể Olaf 3★.~axe-crescendo-olaf",
  "augment~Punch Line~Chọn để chơi Sett chủ lực 3★.~punch-line-sett",
  "augment~He's Electric~Điều kiện để Kennen làm sát thủ phép.~hes-electric-kennen",
  "augment~Tibbers! I Can't See the Stage~Điều kiện của biến thể Annie cầm AP.~tibbers-i-cant-see-the-stage"
);
book.unlockVi.Rakan = "Ở cấp 8 trở lên, hoàn thành cả chuỗi 4 trận thắng và chuỗi 3 trận thua liên tiếp.";
