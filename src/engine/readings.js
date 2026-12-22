"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

const PALACE_ORDER = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];

function byPalace(lines) {
    return Object.freeze(Object.fromEntries(PALACE_ORDER.map((name, index) => [name, lines[index]])));
}

exports.STAR_PALACE = {
    "tu-vi": byPalace([
        "Tử Vi thủ Mệnh, có số làm chủ, hợp vị trí lãnh đạo hoặc tự đứng ra làm riêng. Làm dưới quyền người khác lâu ngày dễ bất mãn.",
        "Tử Vi ở Phụ Mẫu, cha mẹ có uy tín hoặc địa vị, nghiêm với con. Được gia đình nâng đỡ, đổi lại phải nghe lời và chịu kỳ vọng lớn.",
        "Tử Vi ở Phúc Đức, họ hàng có người làm nên. Phúc khá dày, về già được an nhàn, tính tự trọng cao.",
        "Tử Vi ở Điền Trạch, có số ở nhà cao cửa rộng. Nhà đất thường tốt dần từ trung niên, ít khi phải ở tạm bợ lâu.",
        "Tử Vi ở Quan Lộc, có đường công danh, dễ giữ chức vụ quản lý. Càng được giao quyền càng làm tốt.",
        "Tử Vi ở Nô Bộc, bạn bè và cấp dưới nhiều người giỏi nhưng khó bảo. Quen được người có thế lực, nhờ cậy thì phải khéo.",
        "Tử Vi ở Thiên Di, ra ngoài được nể trọng, hay gặp quý nhân có chức vị. Làm ăn xa thuận hơn ở quê.",
        "Tử Vi ở Tật Ách, ít bệnh nặng, sức đề kháng khá. Dễ mệt do làm việc quá sức, hay gặp ở dạ dày và huyết áp.",
        "Tử Vi ở Tài Bạch, tiền bạc dồi dào, kiếm được nhờ chức vụ và uy tín. Chi tiêu rộng, nhất là khoản giữ thể diện.",
        "Tử Vi ở Tử Tức, con cái thông minh, có chí, sau này khá giả. Con bướng, cần dạy bằng lý lẽ.",
        "Tử Vi ở Phu Thê, người phối ngẫu có năng lực, tính cao ngạo. Nên lập gia đình muộn. Hai bên phải nhường nhau trong việc quyết định.",
        "Tử Vi ở Huynh Đệ, anh chị em có người thành đạt, giúp được mình. Trong nhà người ấy thường lấn quyền."
    ]),
    "liem-trinh": byPalace([
        "Liêm Trinh thủ Mệnh, đời nhiều cạnh tranh, phải tự lập sớm. Thành công nhờ kỷ luật và bản lĩnh, cần tránh việc dính đến kiện tụng, giấy tờ mập mờ.",
        "Liêm Trinh ở Phụ Mẫu, cha mẹ nghiêm khắc, ít nói lời tình cảm. Con cái và cha mẹ dễ bất đồng, nên ở riêng khi trưởng thành.",
        "Liêm Trinh ở Phúc Đức, tâm tính hay bực dọc, khó bỏ qua chuyện cũ. Trong họ có người nóng tính hoặc từng vướng pháp luật.",
        "Liêm Trinh ở Điền Trạch, nhà đất hay có tranh chấp hoặc rắc rối giấy tờ. Của tổ nghiệp khó giữ, tự mua mới bền.",
        "Liêm Trinh ở Quan Lộc, hợp nghề có kỷ luật như công an, quân đội, luật, kỹ thuật, quản lý. Công việc nhiều cạnh tranh, tiến nhanh nếu giữ mình ngay thẳng.",
        "Liêm Trinh ở Nô Bộc, bạn bè ít người thân thật sự. Dễ mất lòng nhau vì tiền bạc, không nên đứng tên hoặc bảo lãnh hộ.",
        "Liêm Trinh ở Thiên Di, ra ngoài sắc sảo, được việc nhưng dễ va chạm. Đi xa có lợi, cần giữ lời nói.",
        "Liêm Trinh ở Tật Ách, hay nóng trong, mất ngủ, dễ mụn nhọt hoặc bệnh về máu huyết. Cần giữ tâm lý ổn định.",
        "Liêm Trinh ở Tài Bạch, kiếm tiền vất vả lúc đầu, sau khá dần. Tiền đến từ cạnh tranh, tránh nguồn tiền không rõ ràng.",
        "Liêm Trinh ở Tử Tức, ít con hoặc con khó nuôi lúc nhỏ. Con có cá tính mạnh, không thích bị áp đặt.",
        "Liêm Trinh ở Phu Thê, vợ chồng hay tranh cãi đúng sai. Nên kết hôn muộn, chọn người điềm tĩnh thì bền.",
        "Liêm Trinh ở Huynh Đệ, anh chị em ít hợp tính, mỗi người một nơi. Chuyện tiền bạc trong nhà phải rõ ràng."
    ]),
    "thien-dong": byPalace([
        "Thiên Đồng thủ Mệnh, đời có phúc, ít gặp tai họa lớn. Lúc trẻ hay đổi việc, đổi chỗ ở, từ trung niên mới ổn định.",
        "Thiên Đồng ở Phụ Mẫu, cha mẹ hiền, thương con, không khí gia đình thoải mái. Ít được rèn tính tự lập.",
        "Thiên Đồng ở Phúc Đức, được hưởng phúc, sống thọ, tính vui vẻ. Thích an nhàn nên đôi khi thiếu chí tiến thủ.",
        "Thiên Đồng ở Điền Trạch, nhà cửa hay thay đổi, bán đi mua lại vài lần. Khởi đầu ít, về sau khá dần.",
        "Thiên Đồng ở Quan Lộc, hợp nghề dịch vụ, giáo dục, y tế, ẩm thực, du lịch. Hay thay đổi công việc, cần chọn một nghề và theo lâu.",
        "Thiên Đồng ở Nô Bộc, đông bạn, dễ kết thân, ít kẻ thù. Bạn bè vui chơi nhiều, giúp việc lớn thì ít.",
        "Thiên Đồng ở Thiên Di, đi đâu cũng được quý mến. Hay đi lại, đổi chỗ làm, ra ngoài thường gặp may.",
        "Thiên Đồng ở Tật Ách, bệnh thường nhẹ và mau khỏi. Cần để ý tiêu hóa, bàng quang và thói quen ăn uống.",
        "Thiên Đồng ở Tài Bạch, tay trắng làm nên, tiền tăng dần theo tuổi. Kiếm được đều nhưng tiêu cũng dễ dãi.",
        "Thiên Đồng ở Tử Tức, con ngoan, tình cảm, hòa thuận với cha mẹ. Dễ chiều con quá mức.",
        "Thiên Đồng ở Phu Thê, vợ chồng hòa hợp, thương yêu nhau. Người phối ngẫu hiền, hơi trẻ con. Nên chênh tuổi thì tốt.",
        "Thiên Đồng ở Huynh Đệ, anh chị em hòa thuận, đông người. Giúp nhau về tinh thần nhiều hơn tiền bạc."
    ]),
    "vu-khuc": byPalace([
        "Vũ Khúc thủ Mệnh, có số làm ra tiền, hợp kinh doanh, tài chính, kỹ thuật. Tuổi trẻ vất vả, ngoài ba mươi tuổi mới phát.",
        "Vũ Khúc ở Phụ Mẫu, cha mẹ chịu khó làm ăn, lo cho con đầy đủ vật chất. Tình cảm hơi xa cách, ít tâm sự.",
        "Vũ Khúc ở Phúc Đức, cả đời bận rộn, khó ngồi yên. Về già mới được nghỉ ngơi, có của để dành.",
        "Vũ Khúc ở Điền Trạch, giữ được nhà đất, có khả năng mua thêm. Của cha mẹ để lại nếu có thì biết làm cho tăng lên.",
        "Vũ Khúc ở Quan Lộc, hợp tài chính, ngân hàng, kinh doanh, cơ khí, quân sự. Thăng tiến nhờ thành tích thật.",
        "Vũ Khúc ở Nô Bộc, bạn ít nhưng đáng tin. Người dưới quyền làm được việc, quan hệ thiên về công việc.",
        "Vũ Khúc ở Thiên Di, đi xa làm ăn có tiền. Ra ngoài thẳng thắn, không khéo nói, cần mềm mỏng hơn.",
        "Vũ Khúc ở Tật Ách, thể chất khỏe, chịu đựng tốt. Cần để ý phổi, đường hô hấp và chấn thương tay chân.",
        "Vũ Khúc ở Tài Bạch, sao tài tinh ở đúng cung, có số giàu. Biết tính toán, giữ được tiền, làm ăn lâu dài thì có tích lũy lớn.",
        "Vũ Khúc ở Tử Tức, ít con, con tự lập và cứng cỏi. Cha mẹ dạy con nghiêm, nên gần gũi con hơn.",
        "Vũ Khúc ở Phu Thê, nên lập gia đình muộn. Người phối ngẫu giỏi làm ăn, tính cứng, vợ chồng ít nói lời ngọt ngào.",
        "Vũ Khúc ở Huynh Đệ, anh chị em ít, tính độc lập. Có việc thì giúp nhau tiền bạc, bình thường ít qua lại."
    ]),
    "thai-duong": byPalace([
        "Thái Dương thủ Mệnh, có danh tiếng, hợp việc công, giáo dục, truyền thông, đối ngoại. Lo cho người khác nhiều, bản thân vất vả.",
        "Thái Dương ở Phụ Mẫu, cha có ảnh hưởng lớn. Cha mẹ hào phóng, có tiếng trong họ hoặc trong nghề.",
        "Thái Dương ở Phúc Đức, bận rộn, thích hoạt động, ít khi nghỉ ngơi. Họ nội có người thành danh.",
        "Thái Dương ở Điền Trạch, hợp nhà thoáng, gần đường lớn hoặc nơi đông người. Có phần nhờ bên nội hoặc người cha.",
        "Thái Dương ở Quan Lộc, công danh rõ ràng, dễ nổi tiếng trong nghề. Hợp cơ quan nhà nước, giáo dục, chính trị, truyền thông.",
        "Thái Dương ở Nô Bộc, giúp bạn bè nhiều, được giúp lại ít. Quen người có danh tiếng.",
        "Thái Dương ở Thiên Di, ra ngoài dễ nổi bật, được chú ý. Lập nghiệp xa nhà có lợi về danh.",
        "Thái Dương ở Tật Ách, cần để ý mắt, đầu, tim mạch và huyết áp. Hay làm việc quá giờ.",
        "Thái Dương ở Tài Bạch, kiếm được tiền nhưng tiêu cũng nhiều. Có danh trước, có tiền sau.",
        "Thái Dương ở Tử Tức, con trai dễ thành đạt. Con hoạt bát, thích thể hiện, cần được khen đúng lúc.",
        "Thái Dương ở Phu Thê, người phối ngẫu rộng rãi, có sự nghiệp. Hay bận việc ngoài nên ít thời gian cho gia đình.",
        "Thái Dương ở Huynh Đệ, anh em có người thành danh, thường là anh trai. Bản thân cũng phải lo cho các em."
    ]),
    "thien-co": byPalace([
        "Thiên Cơ thủ Mệnh, sống bằng trí óc, hợp nghề tham mưu, kỹ thuật, nghiên cứu, giảng dạy. Đời nhiều thay đổi, nên có một nghề chuyên môn làm gốc.",
        "Thiên Cơ ở Phụ Mẫu, cha mẹ khéo léo, lo xa. Gia đình có lúc dời chỗ hoặc đổi nghề, có thể sống xa cha mẹ sớm.",
        "Thiên Cơ ở Phúc Đức, hay lo nghĩ, khó thư giãn. Thích tìm hiểu triết lý, tôn giáo, huyền học.",
        "Thiên Cơ ở Điền Trạch, nhà cửa hay thay đổi, tuổi trẻ khó ổn định. Từ trung niên mới có nhà vừa ý.",
        "Thiên Cơ ở Quan Lộc, hợp lập kế hoạch, công nghệ, tư vấn, giáo dục. Hay đổi việc, giỏi mưu tính hơn trực tiếp quản lý.",
        "Thiên Cơ ở Nô Bộc, bạn bè thông minh nhưng thay đổi luôn. Cấp dưới nhanh nhẹn, khó giữ lâu.",
        "Thiên Cơ ở Thiên Di, đi nhiều, ra ngoài xoay xở giỏi. Ở yên một chỗ thì khó phát triển.",
        "Thiên Cơ ở Tật Ách, dễ mất ngủ, căng thẳng, đau vai gáy. Cần để ý gan và hệ thần kinh.",
        "Thiên Cơ ở Tài Bạch, kiếm tiền bằng đầu óc, thu nhập không đều. Tiền vào ra liên tục, phải có kế hoạch để dành.",
        "Thiên Cơ ở Tử Tức, ít con, con lanh lợi, học nhanh. Con hay thay đổi sở thích.",
        "Thiên Cơ ở Phu Thê, người phối ngẫu thông minh, tính hay lo. Nên chọn người nhỏ tuổi hơn hoặc chênh tuổi nhiều.",
        "Thiên Cơ ở Huynh Đệ, anh chị em không đông, mỗi người theo một nghề. Hỏi ý kiến nhau thì tốt, chung vốn thì dễ bất đồng."
    ]),
    "thien-phu": byPalace([
        "Thiên Phủ thủ Mệnh, đời ổn định, không lo thiếu ăn mặc. Hợp quản lý, tài chính, hành chính. Tiến chậm nhưng chắc.",
        "Thiên Phủ ở Phụ Mẫu, cha mẹ khá giả hoặc biết vun vén. Được nhờ cha mẹ cả về vật chất lẫn tinh thần.",
        "Thiên Phủ ở Phúc Đức, phúc dày, sống yên ổn, thọ. Tính lạc quan, biết hưởng thụ vừa phải.",
        "Thiên Phủ ở Điền Trạch, có nhà đất, được thừa hưởng hoặc tự mua đều giữ được. Đây là cung tốt để tích lũy tài sản.",
        "Thiên Phủ ở Quan Lộc, công việc bền, hợp tài chính, kho quỹ, quản trị, cơ quan lớn. Ít biến động, thăng tiến đều.",
        "Thiên Phủ ở Nô Bộc, bạn bè tử tế, có người khá giả giúp đỡ. Người dưới quyền trung thành.",
        "Thiên Phủ ở Thiên Di, ra ngoài được tin cậy, gặp quý nhân giúp vốn. Đi xa vẫn yên ổn.",
        "Thiên Phủ ở Tật Ách, sức khỏe tốt, ít bệnh. Cần để ý dạ dày và cân nặng.",
        "Thiên Phủ ở Tài Bạch, giữ tiền giỏi, tích lũy tăng theo năm. Không giàu nhanh nhưng luôn có dự phòng.",
        "Thiên Phủ ở Tử Tức, con ngoan, hiếu thuận, sau này khá giả.",
        "Thiên Phủ ở Phu Thê, người phối ngẫu đảm đang, biết lo toan. Vợ chồng sống sung túc, ít biến động.",
        "Thiên Phủ ở Huynh Đệ, anh chị em có của ăn của để, nhờ cậy được. Quan hệ hòa thuận lâu dài."
    ]),
    "thai-am": byPalace([
        "Thái Âm thủ Mệnh, có duyên với nhà đất và tiền tích lũy. Hợp nghề cần tỉ mỉ, thẩm mỹ, chăm sóc. Được phái nữ trong nhà giúp đỡ.",
        "Thái Âm ở Phụ Mẫu, mẹ có ảnh hưởng lớn và gần gũi. Cha mẹ hiền, biết chăm lo.",
        "Thái Âm ở Phúc Đức, thích yên tĩnh, sống nội tâm. Được hưởng phúc bên ngoại, dễ buồn vô cớ.",
        "Thái Âm ở Điền Trạch, sao chủ nhà đất ở đúng cung, có số nhiều bất động sản. Hợp nơi yên tĩnh, gần nước hoặc cây xanh.",
        "Thái Âm ở Quan Lộc, hợp tài chính, bất động sản, thiết kế, y tế, giáo dục, văn hóa. Làm hậu phương tốt, ít phô trương.",
        "Thái Âm ở Nô Bộc, bạn bè hiền lành, bạn nữ giúp nhiều. Quan hệ bền, ít ồn ào.",
        "Thái Âm ở Thiên Di, ra ngoài được quý mến, hay gặp quý nhân là nữ. Đi xa có của tích góp.",
        "Thái Âm ở Tật Ách, cần để ý thận, nội tiết và giấc ngủ. Dễ mệt khi thời tiết thay đổi.",
        "Thái Âm ở Tài Bạch, tiền vào đều, biết để dành. Hợp đầu tư nhà đất và các khoản dài hạn.",
        "Thái Âm ở Tử Tức, con gái nhiều hoặc con gái thành đạt. Con dịu dàng, có năng khiếu nghệ thuật.",
        "Thái Âm ở Phu Thê, người phối ngẫu dịu dàng, chu đáo, ngoại hình ưa nhìn. Hai bên ít nói ra khi giận.",
        "Thái Âm ở Huynh Đệ, chị em gái giúp đỡ nhiều. Anh em hòa thuận, tính kín đáo."
    ]),
    "tham-lang": byPalace([
        "Tham Lang thủ Mệnh, đời nhiều cơ hội và nhiều cám dỗ. Hợp kinh doanh, ngoại giao, nghệ thuật. Thường phát sau ba mươi tuổi, trước đó hay thay đổi.",
        "Tham Lang ở Phụ Mẫu, cha mẹ khéo giao thiệp, có nhiều mối quan hệ. Tình cảm cha con, mẹ con không quá gần.",
        "Tham Lang ở Phúc Đức, ham vui, nhiều ham muốn, khó thấy đủ. Thích ăn uống, giải trí, đi lại.",
        "Tham Lang ở Điền Trạch, của tổ tiên khó giữ, trung niên tự mua được nhà. Nhà hay sửa sang, thích trang trí.",
        "Tham Lang ở Quan Lộc, hợp kinh doanh, giải trí, quảng cáo, du lịch, làm đẹp. Khéo quan hệ nên có nhiều cơ hội.",
        "Tham Lang ở Nô Bộc, quen biết rộng, nhiều bạn ăn chơi. Dễ tốn kém vì bạn bè.",
        "Tham Lang ở Thiên Di, ra ngoài hoạt bát, được lòng người. Nhiều tiệc tùng, cần tránh sa đà.",
        "Tham Lang ở Tật Ách, cần để ý gan, thận và chuyện sinh hoạt điều độ. Rượu bia, thức khuya ảnh hưởng rõ.",
        "Tham Lang ở Tài Bạch, có tài kiếm tiền, có lúc phát nhanh. Tiêu cho ăn chơi, sở thích nhiều nên khó tích lũy khi còn trẻ.",
        "Tham Lang ở Tử Tức, con lanh lợi, nhiều tài lẻ, thích giao du. Cần định hướng sớm.",
        "Tham Lang ở Phu Thê, người phối ngẫu có duyên, khéo giao tiếp. Dễ có chuyện người thứ ba, nên kết hôn muộn.",
        "Tham Lang ở Huynh Đệ, anh chị em nhiều sở thích, tính tình khác nhau. Vui chơi hợp hơn làm ăn chung."
    ]),
    "cu-mon": byPalace([
        "Cự Môn thủ Mệnh, sống bằng nghề ăn nói, chuyên môn. Hay gặp thị phi, trước khó sau dễ, thành công nhờ kiên trì học hỏi.",
        "Cự Môn ở Phụ Mẫu, cha mẹ và con hay bất đồng, dễ hiểu lầm vì lời nói. Có thể sống xa nhau từ sớm.",
        "Cự Môn ở Phúc Đức, hay lo nghĩ, đa nghi, tinh thần khó yên. Trong họ có chuyện bất hòa.",
        "Cự Môn ở Điền Trạch, nhà đất dễ có tranh cãi, với hàng xóm hoặc người thân. Giấy tờ phải làm kỹ.",
        "Cự Môn ở Quan Lộc, hợp luật, giáo dục, bán hàng, ngoại ngữ, báo chí, y dược. Công việc nhiều lời ra tiếng vào.",
        "Cự Môn ở Nô Bộc, bạn bè dễ bất hòa, trước thân sau sơ. Không nên kể chuyện riêng cho nhiều người.",
        "Cự Môn ở Thiên Di, ra ngoài hay bị hiểu lầm, tốn công giải thích. Có tài ăn nói thì vẫn được việc.",
        "Cự Môn ở Tật Ách, cần để ý dạ dày, tiêu hóa, răng miệng, cổ họng. Lúc nhỏ hay ốm vặt.",
        "Cự Môn ở Tài Bạch, kiếm tiền bằng lời nói và kiến thức, phải cạnh tranh. Dễ mất tiền vì thỏa thuận miệng.",
        "Cự Môn ở Tử Tức, con khó nuôi lúc nhỏ, lớn lên lý luận giỏi. Cha mẹ và con hay cãi nhau.",
        "Cự Môn ở Phu Thê, vợ chồng hay cãi vã. Nên chọn người hiểu tính mình và chênh tuổi, sống lâu thì đỡ dần.",
        "Cự Môn ở Huynh Đệ, anh chị em hay tranh cãi, ít hòa hợp. Nên ở riêng, giữ lời ăn tiếng nói."
    ]),
    "thien-tuong": byPalace([
        "Thiên Tướng thủ Mệnh, có số làm phó, làm người giúp việc đắc lực, được cấp trên tin dùng. Hợp hành chính, nhân sự, pháp lý, dịch vụ.",
        "Thiên Tướng ở Phụ Mẫu, cha mẹ đứng đắn, có uy tín. Được nuôi dạy cẩn thận, quan hệ hòa thuận.",
        "Thiên Tướng ở Phúc Đức, sống yên ổn, biết hưởng phúc. Trọng ăn mặc, thích mọi việc chỉnh tề.",
        "Thiên Tướng ở Điền Trạch, có nhà cửa ổn định, thích nhà gọn đẹp. Mua bán nhà thường có người giúp.",
        "Thiên Tướng ở Quan Lộc, công việc ổn định, hợp vai trò trợ lý, điều phối, quản lý cấp phó. Được cấp trên nâng đỡ.",
        "Thiên Tướng ở Nô Bộc, bạn bè tốt, biết giúp đỡ nhau. Cấp dưới đáng tin.",
        "Thiên Tướng ở Thiên Di, ra ngoài được tin tưởng, gặp quý nhân. Ăn nói đứng đắn, ít gây thù.",
        "Thiên Tướng ở Tật Ách, ít bệnh nặng. Cần để ý da, đường tiết niệu và dạ dày.",
        "Thiên Tướng ở Tài Bạch, tiền bạc ổn định, thu nhập chính đáng. Hợp làm công ăn lương cao hoặc góp vốn.",
        "Thiên Tướng ở Tử Tức, con hiền, lễ phép, biết giúp đỡ cha mẹ.",
        "Thiên Tướng ở Phu Thê, người phối ngẫu đứng đắn, có trách nhiệm. Thường quen qua bạn bè, họ hàng giới thiệu.",
        "Thiên Tướng ở Huynh Đệ, anh chị em hòa thuận, có người giúp được mình lúc khó."
    ]),
    "thien-luong": byPalace([
        "Thiên Lương thủ Mệnh, có số được che chở, gặp nạn thường qua. Hợp giáo dục, y dược, luật, công chức, tư vấn. Về già được kính trọng.",
        "Thiên Lương ở Phụ Mẫu, cha mẹ nhân hậu, sống thọ, che chở con. Hay khuyên dạy, đôi khi quá bao bọc.",
        "Thiên Lương ở Phúc Đức, phúc thọ dày, có duyên với tâm linh, nghiên cứu. Tính tình ôn hòa.",
        "Thiên Lương ở Điền Trạch, được hưởng nhà đất của cha ông. Hợp ở nhà cũ, nơi yên tĩnh.",
        "Thiên Lương ở Quan Lộc, hợp y tế, giáo dục, luật, kiểm tra, công tác xã hội. Có uy tín, thăng tiến nhờ thâm niên.",
        "Thiên Lương ở Nô Bộc, có bạn lớn tuổi, từng trải giúp đỡ. Bạn bè hay đến nhờ khuyên bảo.",
        "Thiên Lương ở Thiên Di, ra ngoài có quý nhân lớn tuổi giúp. Gặp việc xấu hay được giải.",
        "Thiên Lương ở Tật Ách, có bệnh thường gặp thầy gặp thuốc. Cần để ý dạ dày, lá lách.",
        "Thiên Lương ở Tài Bạch, tiền đến từ chuyên môn, không hợp đầu cơ. Hay giúp người, cho vay khó đòi.",
        "Thiên Lương ở Tử Tức, con hiếu thảo, biết nghĩ. Có con muộn thì tốt.",
        "Thiên Lương ở Phu Thê, người phối ngẫu chín chắn, thường lớn tuổi hơn hoặc tính già dặn. Biết chăm sóc, hay nhắc nhở.",
        "Thiên Lương ở Huynh Đệ, có anh hoặc chị lo lắng cho như cha mẹ. Anh em biết giúp nhau."
    ]),
    "that-sat": byPalace([
        "Thất Sát thủ Mệnh, đời nhiều biến động lớn, tự tay lập nghiệp. Hợp quân đội, kinh doanh, kỹ thuật, việc mạo hiểm. Tuổi trẻ vất vả, trung niên mới thành.",
        "Thất Sát ở Phụ Mẫu, sớm xa cha mẹ hoặc phải tự lập. Tính khắc nhau, ở riêng thì tình cảm tốt hơn.",
        "Thất Sát ở Phúc Đức, cả đời bôn ba, ít được nghỉ. Tính thích tự làm, khó nhờ họ hàng.",
        "Thất Sát ở Điền Trạch, nhà cửa thay đổi nhiều, khó giữ của cha ông. Tự mua được nhà sau khi lập nghiệp.",
        "Thất Sát ở Quan Lộc, hợp quân đội, công an, kinh doanh, xây dựng, kỹ thuật. Có quyền nhưng áp lực lớn, thăng trầm rõ.",
        "Thất Sát ở Nô Bộc, bạn bè ít, cấp dưới khó quản. Dễ bị người thân tín phản lại, cần chọn người kỹ.",
        "Thất Sát ở Thiên Di, ra ngoài có uy, hợp lập nghiệp xa quê. Đi lại cần cẩn thận.",
        "Thất Sát ở Tật Ách, lúc nhỏ khó nuôi, dễ bị thương. Cần để ý phổi, đường ruột và tai nạn va chạm.",
        "Thất Sát ở Tài Bạch, tiền đến từng đợt, có lúc lớn. Dám đầu tư nên lúc được lúc mất, cần giữ lại một phần.",
        "Thất Sát ở Tử Tức, ít con, con bướng, tự lập sớm. Không nên ép con quá.",
        "Thất Sát ở Phu Thê, yêu nhanh, cưới sớm dễ trắc trở. Người phối ngẫu mạnh mẽ, kết hôn muộn thì bền hơn.",
        "Thất Sát ở Huynh Đệ, anh chị em ít hoặc ở xa nhau. Tính ai cũng mạnh, khó làm chung."
    ]),
    "pha-quan": byPalace([
        "Phá Quân thủ Mệnh, đời nhiều thay đổi, phải bỏ cái cũ mới có cái mới. Khó nhờ cha ông, tự lập nghiệp. Trước khó sau khá.",
        "Phá Quân ở Phụ Mẫu, sớm xa gia đình hoặc nhà có biến động. Ý kiến thường trái với cha mẹ.",
        "Phá Quân ở Phúc Đức, vất vả, tâm không yên, hay tự làm khổ mình. Về già mới đỡ.",
        "Phá Quân ở Điền Trạch, của tổ tiên khó giữ, nhà hay bán đi mua lại hoặc sửa chữa lớn. Trung niên tự tạo được.",
        "Phá Quân ở Quan Lộc, hợp nghề khai phá, xây dựng, vận tải, kinh doanh mới, quân đội. Sự nghiệp thay đổi nhiều lần.",
        "Phá Quân ở Nô Bộc, bạn bè, cấp dưới không bền. Dễ hao tiền vì người khác, hùn vốn phải cẩn thận.",
        "Phá Quân ở Thiên Di, đi xa vất vả nhưng có cơ hội. Có tay nghề thì ra ngoài kiếm sống tốt.",
        "Phá Quân ở Tật Ách, dễ bị thương hoặc sức khỏe lên xuống. Cần để ý thận và đường sinh dục.",
        "Phá Quân ở Tài Bạch, tiền vào ra đều lớn. Hợp đầu tư cái mới, khó giữ tiền mặt.",
        "Phá Quân ở Tử Tức, con đầu khó nuôi hoặc có con muộn. Con phá cách, khó bảo, tự lập sớm.",
        "Phá Quân ở Phu Thê, hôn nhân dễ có đổ vỡ hoặc xa cách một thời gian. Kết hôn muộn thì giảm được.",
        "Phá Quân ở Huynh Đệ, anh chị em không hợp, mỗi người một nơi. Khó nhờ cậy lâu dài."
    ])
};

exports.EMPTY_PALACE = byPalace([
    "Mệnh vô chính diệu, tính cách chịu ảnh hưởng nhiều từ môi trường và người xung quanh. Tuổi trẻ chưa ổn định, nên đi xa hoặc có người dẫn dắt thì tốt.",
    "Phụ Mẫu vô chính diệu, ít nhờ được cha mẹ hoặc sớm sống xa nhà. Quan hệ lúc gần lúc xa.",
    "Phúc Đức vô chính diệu, tinh thần dễ thay đổi theo hoàn cảnh. Phúc phần phải tự vun đắp.",
    "Điền Trạch vô chính diệu, nhà cửa có muộn, phải tự mua. Tuổi trẻ hay chuyển chỗ ở.",
    "Quan Lộc vô chính diệu, nghề nghiệp lúc đầu không rõ hướng, đổi việc vài lần. Từ trung niên mới vững.",
    "Nô Bộc vô chính diệu, bạn bè thay đổi theo từng giai đoạn. Ít người gắn bó lâu.",
    "Thiên Di vô chính diệu, ra ngoài tùy hoàn cảnh mà tốt xấu. Dễ thích nghi, cần chọn nơi làm việc phù hợp.",
    "Tật Ách vô chính diệu, không có bệnh gì nổi bật. Sức khỏe phụ thuộc vào cách sinh hoạt.",
    "Tài Bạch vô chính diệu, thu nhập không cố định một nguồn. Tiền có lúc dư lúc thiếu, cần để dành đều.",
    "Tử Tức vô chính diệu, có con muộn hoặc ít con. Con chịu ảnh hưởng nhiều từ nếp nhà.",
    "Phu Thê vô chính diệu, duyên đến muộn hoặc qua vài mối mới thành. Kết hôn sau ba mươi tuổi thì ổn định hơn.",
    "Huynh Đệ vô chính diệu, anh chị em ít hoặc ít gần gũi. Có việc mới tìm đến nhau."
]);

exports.STAR_BORROW = {
    "tu-vi": "{opp} có Tử Vi chiếu về, thêm uy tín và quý nhân.",
    "liem-trinh": "{opp} có Liêm Trinh chiếu về, thêm phần cứng rắn, dễ có tranh chấp.",
    "thien-dong": "{opp} có Thiên Đồng chiếu về, thêm phúc, mọi việc bớt căng.",
    "vu-khuc": "{opp} có Vũ Khúc chiếu về, thêm tính quyết đoán và cơ hội tiền bạc.",
    "thai-duong": "{opp} có Thái Dương chiếu về, thêm danh tiếng và sự rộng rãi.",
    "thien-co": "{opp} có Thiên Cơ chiếu về, thêm mưu trí nhưng cũng thêm thay đổi.",
    "thien-phu": "{opp} có Thiên Phủ chiếu về, thêm sự ổn định và của cải.",
    "thai-am": "{opp} có Thái Âm chiếu về, thêm sự khéo léo và tích lũy.",
    "tham-lang": "{opp} có Tham Lang chiếu về, thêm giao thiệp và ham muốn.",
    "cu-mon": "{opp} có Cự Môn chiếu về, dễ có thị phi, cần giữ lời.",
    "thien-tuong": "{opp} có Thiên Tướng chiếu về, thêm người giúp đỡ.",
    "thien-luong": "{opp} có Thiên Lương chiếu về, thêm sự che chở của người lớn tuổi.",
    "that-sat": "{opp} có Thất Sát chiếu về, thêm biến động và áp lực.",
    "pha-quan": "{opp} có Phá Quân chiếu về, hay thay đổi, khó giữ nguyên lâu."
};

exports.STAR_BRIGHT = {
    "tu-vi": "Tử Vi sáng, uy quyền và quý nhân đều có thực lực.",
    "liem-trinh": "Liêm Trinh sáng, giữ được sự liêm chính, cứng rắn đúng chỗ.",
    "thien-dong": "Thiên Đồng sáng, phúc lộc tốt, ít sóng gió.",
    "vu-khuc": "Vũ Khúc sáng, làm ăn có kết quả, giữ được của.",
    "thai-duong": "Thái Dương sáng, danh tiếng tốt, công sức được ghi nhận.",
    "thien-co": "Thiên Cơ sáng, tính toán chính xác, thay đổi theo hướng tốt.",
    "thien-phu": "Thiên Phủ sáng, tài lộc vững, giữ của tốt.",
    "thai-am": "Thái Âm sáng, tiền tài và nhà đất đều thuận.",
    "tham-lang": "Tham Lang sáng, tài năng dùng đúng chỗ, dễ gặp thời.",
    "cu-mon": "Cự Môn sáng, lời nói có trọng lượng, thị phi giảm.",
    "thien-tuong": "Thiên Tướng sáng, được tin dùng, có người nâng đỡ.",
    "thien-luong": "Thiên Lương sáng, phúc thọ tốt, gặp khó có người giải.",
    "that-sat": "Thất Sát sáng, có uy, quyết đoán đúng lúc, dễ lập công.",
    "pha-quan": "Phá Quân sáng, thay đổi đem lại kết quả tốt hơn trước."
};

exports.STAR_DIM = {
    "tu-vi": "Tử Vi không sáng, có chí nhưng thiếu người phò tá, phải tự lo nhiều.",
    "liem-trinh": "Liêm Trinh hãm, dễ nóng giận, tranh chấp và vướng giấy tờ pháp lý.",
    "thien-dong": "Thiên Đồng hãm, hay thay đổi, thiếu quyết tâm, phúc giảm.",
    "vu-khuc": "Vũ Khúc hãm, làm nhiều nhưng khó giữ tiền, tính cứng nhắc.",
    "thai-duong": "Thái Dương hãm, vất vả, công nhiều mà ít được ghi nhận.",
    "thien-co": "Thiên Cơ hãm, tính nhiều mà quyết chậm, hay lỡ cơ hội.",
    "thien-phu": "Thiên Phủ yếu, giữ của kém hơn, hay lo thiếu.",
    "thai-am": "Thái Âm hãm, tiền khó tụ, hay buồn lo.",
    "tham-lang": "Tham Lang hãm, dễ ham vui, bỏ dở việc chính.",
    "cu-mon": "Cự Môn hãm, nhiều thị phi, nói đúng vẫn dễ mất lòng.",
    "thien-tuong": "Thiên Tướng hãm, cả nể, dễ chịu thiệt vì người khác.",
    "thien-luong": "Thiên Lương hãm, lo việc người nhiều, uy tín giảm.",
    "that-sat": "Thất Sát hãm, nóng vội, dễ thất bại hoặc bị thương vì liều.",
    "pha-quan": "Phá Quân hãm, hao tán nhiều, thay đổi hay gặp thất bại lúc đầu."
};

exports.TRANSFORM_PALACE = {
    "Hóa Lộc": byPalace(["Có Hóa Lộc, được nhiều người quý, tài lộc theo mình suốt đời.", "Có Hóa Lộc, được cha mẹ hoặc cấp trên giúp vốn, giúp việc.", "Có Hóa Lộc, đời sống sung túc, được hưởng thụ.", "Có Hóa Lộc, mua bán nhà đất có lời.", "Có Hóa Lộc, công việc đem lại thu nhập tốt, làm nghề nào cũng ra tiền.", "Có Hóa Lộc, nhờ bạn bè, đối tác mà có tiền.", "Có Hóa Lộc, đi xa có lộc, kiếm tiền bên ngoài dễ hơn ở nhà.", "Có Hóa Lộc, sức khỏe tốt, có bệnh cũng nhẹ. Dễ tăng cân.", "Có Hóa Lộc, tiền bạc dồi dào, có hơn một nguồn thu.", "Có Hóa Lộc, con cái đem lại may mắn, có con rồi làm ăn khá lên.", "Có Hóa Lộc, được nhờ vợ hoặc chồng, cưới xong khá hơn.", "Có Hóa Lộc, anh chị em khá giả, giúp được mình."]),
    "Hóa Quyền": byPalace(["Có Hóa Quyền, tính cứng, có tài chỉ huy, dễ nắm quyền.", "Có Hóa Quyền, cha mẹ quyết đoán, can thiệp nhiều vào việc của con.", "Có Hóa Quyền, tự đòi hỏi cao, khó nghỉ ngơi.", "Có Hóa Quyền, có quyền quyết định nhà đất trong gia đình.", "Có Hóa Quyền, dễ lên chức, nắm quyền thực tế trong công việc.", "Có Hóa Quyền, quen người có thế lực, cũng dễ bị họ lấn át.", "Có Hóa Quyền, ra ngoài có tiếng nói, được giao việc lớn.", "Có Hóa Quyền, sức mạnh nhưng dễ làm quá sức.", "Có Hóa Quyền, nắm được tiền, hợp tự kinh doanh.", "Có Hóa Quyền, con mạnh mẽ, có tài, khó bảo.", "Có Hóa Quyền, người phối ngẫu giỏi và nắm quyền trong nhà.", "Có Hóa Quyền, anh chị em có người nắm quyền, muốn mình theo ý."]),
    "Hóa Khoa": byPalace(["Có Hóa Khoa, học hành thi cử tốt, có danh tiếng, gặp nạn được giải.", "Có Hóa Khoa, cha mẹ có học, coi trọng việc học của con.", "Có Hóa Khoa, tinh thần thanh thản, có người trong họ đỗ đạt.", "Có Hóa Khoa, giấy tờ nhà đất rõ ràng, nơi ở văn minh.", "Có Hóa Khoa, có bằng cấp, uy tín nghề nghiệp tốt.", "Có Hóa Khoa, bạn bè có học thức, giúp bằng lời khuyên đúng.", "Có Hóa Khoa, ra ngoài có tiếng tốt, được giới thiệu.", "Có Hóa Khoa, là sao giải, có bệnh gặp thầy giỏi.", "Có Hóa Khoa, tiền đến từ chuyên môn, ổn định.", "Có Hóa Khoa, con học giỏi, có thành tích.", "Có Hóa Khoa, người phối ngẫu có học, cư xử đúng mực.", "Có Hóa Khoa, anh chị em có người học giỏi, thành danh."]),
    "Hóa Kỵ": byPalace(["Có Hóa Kỵ, hay lo nghĩ, dễ bị hiểu lầm, việc hay trắc trở lúc đầu.", "Có Hóa Kỵ, với cha mẹ có khúc mắc lâu ngày, khó nói với nhau.", "Có Hóa Kỵ, tinh thần khó yên, hay tự trách mình.", "Có Hóa Kỵ, nhà đất hay vướng thủ tục, tranh chấp.", "Có Hóa Kỵ, công việc hay thay đổi, bị ganh ghét, làm nhiều lần mới xong.", "Có Hóa Kỵ, hay phiền vì bạn bè, dễ mất tiền khi hợp tác.", "Có Hóa Kỵ, đi xa hay gặp trục trặc, nên chuẩn bị kỹ.", "Có Hóa Kỵ, dễ có bệnh kéo dài, tái phát khi lo nghĩ nhiều.", "Có Hóa Kỵ, tiền hay kẹt, bị nợ khó đòi.", "Có Hóa Kỵ, lo lắng nhiều về con, có con muộn.", "Có Hóa Kỵ, vợ chồng hay hiểu lầm, nên nói rõ mọi chuyện.", "Có Hóa Kỵ, anh chị em có bất hòa, thường vì tiền."])
};

exports.PAIR_PALACE = [
    { names: ["Địa Không", "Địa Kiếp"], tone: "challenge", lines: byPalace(["Gặp {s}, đời có lúc thất bại bất ngờ, được nhanh mất cũng nhanh.", "Gặp {s}, ít nhờ được cha mẹ về vật chất.", "Gặp {s}, hay thấy trống trải, hợp nghiên cứu, tâm linh.", "Gặp {s}, nhà đất dễ mất mát, không nên mua bán vội.", "Gặp {s}, sự nghiệp có lần gián đoạn, phải làm lại từ đầu.", "Gặp {s}, dễ bị bạn bè lừa hoặc làm hao tiền.", "Gặp {s}, ra ngoài hay gặp chuyện bất ngờ, mất đồ, hỏng việc.", "Gặp {s}, sức khỏe thất thường, lúc khỏe lúc yếu.", "Gặp {s}, tiền khó giữ, dễ mất vì đầu tư mạo hiểm.", "Gặp {s}, khó có con hoặc phải lo nhiều về con.", "Gặp {s}, tình duyên dễ dở dang, xa cách.", "Gặp {s}, anh chị em khó giúp nhau lâu dài."]) },
    { names: ["Kình Dương", "Đà La"], tone: "challenge", lines: byPalace(["Gặp {s}, tính cố chấp, dễ va chạm, có thể có sẹo hoặc thương tích.", "Gặp {s}, hay bất đồng với cha mẹ.", "Gặp {s}, trong lòng hay bực dọc, khó buông chuyện cũ.", "Gặp {s}, nhà đất hay tranh chấp, thủ tục chậm.", "Gặp {s}, công việc nhiều đối thủ, hay bị cản trở.", "Gặp {s}, có người ganh ghét hoặc nói xấu sau lưng.", "Gặp {s}, đi đường cần cẩn thận, dễ cãi vã với người lạ.", "Gặp {s}, dễ bị thương, đau xương khớp, bệnh lâu khỏi.", "Gặp {s}, kiếm tiền phải tranh giành, tiền về chậm.", "Gặp {s}, con khó dạy, cha mẹ và con hay to tiếng.", "Gặp {s}, vợ chồng hay xung khắc, không ai chịu nhường.", "Gặp {s}, anh chị em khắc khẩu."]) },
    { names: ["Hỏa Tinh", "Linh Tinh"], tone: "challenge", lines: byPalace(["Gặp {s}, tính nóng, làm việc vội.", "Gặp {s}, cha mẹ nóng tính, trong nhà hay to tiếng.", "Gặp {s}, tinh thần căng thẳng, khó ngủ.", "Gặp {s}, cần đề phòng cháy nổ, điện, đồ đạc hỏng.", "Gặp {s}, công việc gấp gáp, áp lực, thay đổi bất ngờ.", "Gặp {s}, bạn bè nóng nảy, quan hệ không bền.", "Gặp {s}, ra ngoài dễ gây gổ, cần kiềm chế.", "Gặp {s}, dễ sốt, viêm, bỏng, bệnh đến nhanh.", "Gặp {s}, tiêu tiền bốc đồng.", "Gặp {s}, con hiếu động, nóng tính.", "Gặp {s}, vợ chồng dễ cãi nhau vì nóng giận.", "Gặp {s}, anh chị em dễ cáu gắt với nhau."]) },
    { names: ["Tả Phù", "Hữu Bật"], tone: "support", lines: byPalace(["Có {s}, làm gì cũng có người giúp.", "Có {s}, cha mẹ và họ hàng giúp đỡ nhiều.", "Có {s}, lúc khó khăn có người an ủi, giúp đỡ.", "Có {s}, mua nhà có người hỗ trợ.", "Có {s}, có cộng sự tốt, hợp làm việc nhóm.", "Có {s}, bạn bè trung thành, giúp thật lòng.", "Có {s}, ra ngoài có người dẫn dắt.", "Có {s}, ốm đau có người chăm sóc.", "Có {s}, có người giúp vốn, giúp mối làm ăn.", "Có {s}, con được nhiều người quý, dễ nuôi.", "Có {s}, vợ chồng giúp nhau, nhưng người ngoài hay xen vào.", "Có {s}, anh chị em đoàn kết."]) },
    { names: ["Thiên Khôi", "Thiên Việt"], tone: "support", lines: byPalace(["Có {s}, hay gặp quý nhân, được người trên nâng đỡ.", "Có {s}, cha mẹ là người mở đường cho mình.", "Có {s}, có duyên gặp thầy tốt, bạn tốt.", "Có {s}, mua nhà gặp người tốt chỉ dẫn.", "Có {s}, được cấp trên để ý, cất nhắc.", "Có {s}, quen được người có vị trí.", "Có {s}, ra ngoài gặp quý nhân.", "Có {s}, có bệnh gặp được thầy giỏi.", "Có {s}, có người giới thiệu mối làm ăn.", "Có {s}, con được thầy cô quý mến, học khá.", "Có {s}, thường nên duyên nhờ người giới thiệu.", "Có {s}, anh chị em có người thành đạt giúp mình."]) },
    { names: ["Văn Xương", "Văn Khúc"], tone: "support", lines: byPalace(["Có {s}, thông minh, học giỏi, có khiếu văn chương nghệ thuật.", "Có {s}, cha mẹ có học, coi trọng giáo dục.", "Có {s}, thích đọc sách, âm nhạc, nghệ thuật.", "Có {s}, nhà cửa trang nhã, có nhiều sách vở.", "Có {s}, hợp nghề viết, dạy, văn phòng, nghệ thuật.", "Có {s}, bạn bè có học thức.", "Có {s}, ra ngoài ăn nói lưu loát, dễ được cảm tình.", "Có {s}, dễ mệt đầu óc, cần nghỉ ngơi.", "Có {s}, kiếm tiền bằng kiến thức, giấy tờ, hợp đồng.", "Có {s}, con thông minh, có năng khiếu.", "Có {s}, người phối ngẫu có học, khéo nói.", "Có {s}, anh chị em học hành tốt."]) }
];

exports.STAR_CLAUSE = {
    "Lộc Tồn": "giữ được tiền, có lộc lâu dài", "Tả Phù": "có người giúp sức", "Hữu Bật": "có người hỗ trợ", "Văn Xương": "lợi về học hành, giấy tờ", "Văn Khúc": "lợi về ăn nói, nghệ thuật", "Thiên Khôi": "có quý nhân bề trên", "Thiên Việt": "có quý nhân giúp đúng lúc", "Thiên Mã": "hay đi lại, thay đổi", "Quốc Ấn": "có chức danh, được tin cậy", "Đào Hoa": "có duyên với người khác phái", "Hồng Loan": "dễ có tin vui về tình cảm, cưới hỏi", "Thiên Hỷ": "có tin vui", "Thiên Giải": "gặp khó được giải", "Địa Giải": "giảm bớt tai họa", "Giải Thần": "hóa giải được bất hòa", "Ân Quang": "được giúp đỡ nhờ ơn nghĩa cũ", "Thiên Quý": "được người khác quý mến", "Thiên Thọ": "bền sức, điềm đạm", "Thiên Phúc": "có phúc che chở", "Thiên Quan": "được người có chức trách giúp", "Thiên Đức": "sống có đức, tránh được điều xấu", "Nguyệt Đức": "tính ôn hòa, bớt xung đột", "Bát Tọa": "vị trí vững", "Tam Thai": "tiến từng bước", "Thai Phụ": "lợi bằng cấp, giấy tờ", "Phong Cáo": "được khen thưởng, công nhận", "Long Trì": "được nể trọng", "Phượng Các": "có khiếu thẩm mỹ", "Hoa Cái": "thích cái đẹp, hơi kiêu", "Đường Phù": "nền nếp, đàng hoàng", "Thiên Tài": "nhanh trí", "Thiên Trù": "có lộc ăn uống", "Thiên Y": "gặp thầy gặp thuốc", "Lưu Niên Văn Tinh": "lợi việc học và viết", "Đẩu Quân": "tính kỹ, nghiêm", "Kình Dương": "dễ xung đột, tranh giành", "Đà La": "việc chậm trễ, dây dưa", "Địa Không": "dễ hụt việc đang tính", "Địa Kiếp": "dễ hao tốn, mất mát bất ngờ", "Hỏa Tinh": "nóng nảy, việc gấp", "Linh Tinh": "bực bội ngấm ngầm", "Thiên Hình": "nghiêm khắc, tránh phạm luật", "Thiên Khốc": "hay buồn phiền", "Thiên Hư": "lo lắng, dễ thất vọng", "Cô Thần": "hay một mình, khó chia sẻ", "Quả Tú": "dễ cô đơn", "Kiếp Sát": "có việc bất ngờ, gấp gáp", "Phá Toái": "hao tốn lặt vặt", "Thiên Không": "việc gần xong dễ hỏng", "Lưu Hà": "dễ gặp rủi ro khi đi lại, sông nước", "Thiên La": "bị ràng buộc, khó bứt ra", "Địa Võng": "vướng trách nhiệm cũ", "Thiên Riêu": "đa nghi, dễ vướng tình cảm phức tạp", "Thiên Sứ": "phải giải quyết việc tồn đọng", "Thiên Thương": "hao sức vì người khác", "Hóa Lộc": "có lộc, có cơ hội kiếm tiền", "Hóa Quyền": "có quyền, nhiều trách nhiệm", "Hóa Khoa": "có danh tiếng, được giải nạn", "Hóa Kỵ": "dễ trắc trở, hiểu lầm", "Thái Tuế": "chú ý lời nói, giấy tờ", "Tang Môn": "dễ có chuyện buồn trong nhà", "Bạch Hổ": "dễ có tranh chấp, thương tích", "Nguyệt": "là nơi tập trung việc của tháng", "Nhật": "là nơi tập trung việc của ngày", "Thời": "là nơi tập trung việc của giờ"
};

exports.PORTRAIT = {
    "tu-vi": "Người này có tư cách, tự trọng cao, thích nắm quyền quyết định. Rộng rãi với người dưới, biết lo việc lớn. Nhược điểm là chủ quan, thích được khen, ít chịu nghe góp ý.",
    "liem-trinh": "Người này thẳng tính, có nguyên tắc, trọng danh dự. Làm việc nghiêm túc, chịu được cạnh tranh. Nhược điểm là nóng, cố chấp, giận lâu và dễ làm mất lòng người khác.",
    "thien-dong": "Người này tính hiền, dễ gần, được nhiều người quý. Thích thoải mái, không thích tranh giành. Nhược điểm là hay thay đổi, thiếu kiên trì, việc khó dễ bỏ giữa chừng.",
    "vu-khuc": "Người này thực tế, chăm làm, quyết đoán, giữ lời. Giỏi tính toán và quản lý tiền bạc. Nhược điểm là cứng nhắc, ít tình cảm, nói năng khô khan.",
    "thai-duong": "Người này nhiệt tình, hào phóng, ngay thẳng, thích giúp người. Có chí tiến thủ và muốn có danh tiếng. Nhược điểm là nóng vội, ôm việc, thích thể hiện.",
    "thien-co": "Người này thông minh, nhanh trí, khéo tay, giỏi tính toán. Thích học cái mới, biết lo xa. Nhược điểm là nghĩ quá nhiều, hay do dự, dễ thay đổi ý định.",
    "thien-phu": "Người này điềm đạm, cẩn thận, bao dung, biết giữ của. Được tin cậy, hợp giao việc lâu dài. Nhược điểm là bảo thủ, ngại mạo hiểm, đôi khi tính toán quá kỹ.",
    "thai-am": "Người này dịu dàng, tinh tế, kín đáo, sống tình cảm. Có khiếu thẩm mỹ, biết chăm lo cho gia đình. Nhược điểm là hay buồn, đa cảm, giận thì để trong lòng.",
    "tham-lang": "Người này hoạt bát, khéo giao tiếp, nhiều tài lẻ, ham học hỏi. Dễ thích nghi với mọi hoàn cảnh. Nhược điểm là ham vui, tham nhiều việc, thiếu tập trung.",
    "cu-mon": "Người này có tài ăn nói, giỏi phân tích, nghiên cứu kỹ. Không dễ tin người. Nhược điểm là đa nghi, hay tranh cãi, nói thẳng nên dễ gây mất lòng.",
    "thien-tuong": "Người này đứng đắn, lịch sự, trung thành, hay giúp đỡ người khác. Làm việc cẩn thận, giữ chữ tín. Nhược điểm là cả nể, thiếu quyết đoán, dễ bị người khác chi phối.",
    "thien-luong": "Người này nhân hậu, chính trực, chín chắn, thích giúp đỡ và khuyên bảo. Được người khác tôn trọng. Nhược điểm là bảo thủ, hay lo việc người, thích dạy bảo.",
    "that-sat": "Người này mạnh mẽ, gan dạ, quyết đoán, chịu được áp lực. Thích tự lập, không muốn bị quản. Nhược điểm là nóng nảy, liều lĩnh, ít chia sẻ với người thân.",
    "pha-quan": "Người này dám nghĩ dám làm, thích đổi mới, không ngại khó. Có sức sáng tạo và khả năng làm lại từ đầu. Nhược điểm là bướng, thiếu kiên nhẫn, làm việc theo cảm hứng."
};
exports.EMPTY_PORTRAIT = "Mệnh vô chính diệu, người này linh hoạt, dễ thích nghi, học hỏi nhanh. Tính cách thay đổi theo môi trường và người ở gần. Nhược điểm là thiếu chủ kiến, dễ bị người khác tác động.";

exports.STRESS = {
    "tu-vi": "Gặp khó thường tự mình gánh, không muốn nhờ ai. Nên có người thân tín để bàn bạc trước khi quyết.",
    "liem-trinh": "Gặp khó dễ nóng giận và phản ứng gay gắt. Bình tĩnh lại vài ngày rồi giải quyết thì tốt hơn.",
    "thien-dong": "Gặp khó hay né tránh, để việc kéo dài. Có người thúc đẩy thì làm được.",
    "vu-khuc": "Gặp khó thì lao vào làm việc, không nói với ai. Người nhà dễ hiểu lầm là lạnh nhạt.",
    "thai-duong": "Gặp khó vẫn lo cho người khác trước, sau mới đến mình. Dễ kiệt sức rồi nổi nóng.",
    "thien-co": "Gặp khó thì nghĩ quá nhiều, tính nhiều cách nhưng chậm làm. Nên đặt hạn để quyết.",
    "thien-phu": "Gặp khó thì thu mình, giữ những gì đang có. An toàn nhưng dễ lỡ dịp tốt.",
    "thai-am": "Gặp khó thường im lặng, tự buồn một mình. Nói ra sớm thì nhẹ hơn.",
    "tham-lang": "Gặp khó hay tìm thú vui để quên. Kéo dài thì việc càng khó giải quyết.",
    "cu-mon": "Gặp khó hay tranh cãi, trách móc. Bớt lời thì việc dễ xong hơn.",
    "thien-tuong": "Gặp khó hay chịu thiệt để yên chuyện. Lâu dài dễ ấm ức.",
    "thien-luong": "Gặp khó thì giữ nguyên tắc, phân tích đúng sai. Cần mềm mỏng hơn với người nhà.",
    "that-sat": "Gặp khó thì đối đầu ngay, quyết rất nhanh. Dễ được việc nhưng cũng dễ làm hỏng quan hệ.",
    "pha-quan": "Gặp khó hay muốn bỏ hết để làm lại. Nên tính kỹ phần mất trước khi bỏ."
};
exports.EMPTY_STRESS = "Gặp khó hay hỏi ý kiến nhiều người nên khó quyết. Nên chọn một, hai người đáng tin để nghe theo.";

exports.BODY = {
    "Mệnh": "Thân cư Mệnh, trước sau tính tình không đổi nhiều. Cuộc đời do mình tự quyết là chính, tốt hay xấu đều rõ rệt.",
    "Phúc Đức": "Thân cư Phúc Đức, sau ba mươi tuổi chịu ảnh hưởng nhiều của gia đình, dòng họ và phúc phần. Coi trọng sự bình yên hơn danh lợi.",
    "Quan Lộc": "Thân cư Quan Lộc, sau ba mươi tuổi dồn sức cho sự nghiệp. Công việc thuận thì mọi mặt khác cũng thuận theo.",
    "Thiên Di": "Thân cư Thiên Di, hay đi xa, làm việc bên ngoài nhiều. Hậu vận chịu ảnh hưởng lớn của môi trường xã hội và nơi sinh sống.",
    "Tài Bạch": "Thân cư Tài Bạch, sau ba mươi tuổi coi trọng việc kiếm tiền và quản lý tài sản. Các quyết định lớn thường gắn với tiền bạc.",
    "Phu Thê": "Thân cư Phu Thê, cuộc đời chịu ảnh hưởng lớn của vợ hoặc chồng. Hôn nhân tốt thì hậu vận tốt, nên chọn người kỹ."
};
exports.BUREAU = {
    "same": "Mệnh và Cục cùng hành, bản thân hợp với hoàn cảnh, đời ít trắc trở lớn.",
    "source-generates-target": "Mệnh sinh Cục, phải bỏ nhiều công sức cho hoàn cảnh và người khác, thành quả đến chậm.",
    "target-generates-source": "Cục sinh Mệnh, được hoàn cảnh nâng đỡ, gặp khó thường có người giúp. Đây là thế tốt.",
    "source-controls-target": "Mệnh khắc Cục, phải phấn đấu nhiều nhưng làm chủ được hoàn cảnh.",
    "target-controls-source": "Cục khắc Mệnh, hoàn cảnh gây nhiều trở ngại, nhất là tuổi trẻ. Càng về sau càng đỡ.",
    "neutral": "Mệnh và Cục không sinh khắc rõ, tốt xấu do các cung khác quyết định."
};

exports.BEST = byPalace(["Cung tốt nhất là Mệnh. Bản thân có năng lực, tự lập được, đi đâu làm gì cũng xoay xở tốt.", "Cung tốt nhất là Phụ Mẫu. Được cha mẹ và người trên nâng đỡ, đây là chỗ dựa lâu dài.", "Cung tốt nhất là Phúc Đức. Phúc nhà dày, gặp khó thường qua, hậu vận yên ổn.", "Cung tốt nhất là Điền Trạch. Có số mua được nhà đất và giữ được tài sản.", "Cung tốt nhất là Quan Lộc. Đường sự nghiệp thuận, có chức vụ hoặc uy tín trong nghề.", "Cung tốt nhất là Nô Bộc. Bạn bè, cộng sự giúp đỡ nhiều, hợp làm ăn chung.", "Cung tốt nhất là Thiên Di. Ra ngoài gặp quý nhân, đi xa làm ăn thuận lợi.", "Cung tốt nhất là Tật Ách. Sức khỏe tốt, ít bệnh nặng, gặp nạn dễ qua.", "Cung tốt nhất là Tài Bạch. Đường tiền bạc tốt, kiếm được và có dư.", "Cung tốt nhất là Tử Tức. Con cái ngoan, thành đạt, về già được nhờ.", "Cung tốt nhất là Phu Thê. Hôn nhân tốt, vợ chồng giúp nhau làm ăn.", "Cung tốt nhất là Huynh Đệ. Anh chị em hòa thuận, giúp được nhau."]);
exports.WORST = byPalace(["Cung yếu nhất là Mệnh. Tuổi trẻ vất vả, phải sửa tính nóng vội hoặc hay lo thì mới khá.", "Cung yếu nhất là Phụ Mẫu. Ít nhờ được cha mẹ, hoặc có bất đồng lâu ngày.", "Cung yếu nhất là Phúc Đức. Hay lo nghĩ, tinh thần khó yên, phải tự vun đắp phúc.", "Cung yếu nhất là Điền Trạch. Nhà đất có trắc trở, mua bán phải cẩn thận giấy tờ.", "Cung yếu nhất là Quan Lộc. Sự nghiệp nhiều thay đổi, thành công đến muộn.", "Cung yếu nhất là Nô Bộc. Dễ bị bạn bè, cấp dưới làm phiền hoặc làm hao tiền.", "Cung yếu nhất là Thiên Di. Ra ngoài hay gặp trở ngại, đi xa cần chuẩn bị kỹ.", "Cung yếu nhất là Tật Ách. Sức khỏe cần giữ gìn, tránh làm quá sức.", "Cung yếu nhất là Tài Bạch. Tiền khó giữ, tránh đầu cơ và cho vay lớn.", "Cung yếu nhất là Tử Tức. Đường con cái chậm hoặc phải lo nhiều.", "Cung yếu nhất là Phu Thê. Tình duyên trắc trở, nên lập gia đình muộn.", "Cung yếu nhất là Huynh Đệ. Anh chị em ít giúp được nhau, dễ bất hòa."]);

exports.JOB = { "tu-vi": "việc quản lý, lãnh đạo", "liem-trinh": "nghề kỷ luật, cạnh tranh", "thien-dong": "dịch vụ, giáo dục, y tế", "vu-khuc": "tài chính, kinh doanh, kỹ thuật", "thai-duong": "việc công, giáo dục, truyền thông", "thien-co": "kế hoạch, công nghệ, tư vấn", "thien-phu": "quản trị, kho quỹ, tài chính", "thai-am": "bất động sản, thiết kế, chăm sóc", "tham-lang": "kinh doanh, ngoại giao, nghệ thuật", "cu-mon": "luật, giảng dạy, bán hàng", "thien-tuong": "hành chính, nhân sự, trợ lý", "thien-luong": "y dược, giáo dục, luật", "that-sat": "quân đội, xây dựng, kinh doanh", "pha-quan": "nghề khai phá, vận tải, xây dựng" };
exports.MONEY = { "tu-vi": "tiền đến theo chức vụ", "liem-trinh": "tiền đến từ cạnh tranh", "thien-dong": "tiền tăng dần, tiêu dễ dãi", "vu-khuc": "giỏi làm ra tiền và giữ tiền", "thai-duong": "kiếm được nhưng tiêu nhiều", "thien-co": "thu nhập không đều", "thien-phu": "giữ tiền tốt, tích lũy chắc", "thai-am": "tiền vào đều, có của để dành", "tham-lang": "nhiều nguồn thu, chi tiêu cũng lớn", "cu-mon": "kiếm tiền bằng chuyên môn, lời nói", "thien-tuong": "thu nhập ổn định", "thien-luong": "tiền đến chậm nhưng bền", "that-sat": "tiền đến từng đợt", "pha-quan": "tiền vào ra đều lớn" };
exports.LOVE = { "tu-vi": "tự trọng cao, chọn người có năng lực", "liem-trinh": "yêu mạnh, hay ghen", "thien-dong": "tình cảm, dễ chiều", "vu-khuc": "ít lời, có trách nhiệm", "thai-duong": "rộng rãi, chủ động", "thien-co": "hay lo, hay đoán ý", "thien-phu": "thực tế, coi trọng ổn định", "thai-am": "dịu dàng, kín đáo", "tham-lang": "đào hoa, có duyên", "cu-mon": "hay tranh cãi", "thien-tuong": "đứng đắn, giữ nghĩa", "thien-luong": "chín chắn, hay lo cho nhau", "that-sat": "dứt khoát, nóng tính", "pha-quan": "thất thường, thích đổi mới" };
exports.BODYSTYLE = { "tu-vi": "sức khá, dễ làm quá sức", "liem-trinh": "nóng trong, khó ngủ", "thien-dong": "bệnh nhẹ, mau khỏi", "vu-khuc": "khỏe, chịu đựng tốt", "thai-duong": "hay mỏi mắt, đau đầu", "thien-co": "thần kinh căng, dễ mất ngủ", "thien-phu": "sức khỏe tốt, dễ tăng cân", "thai-am": "nhạy với thời tiết, giấc ngủ kém", "tham-lang": "dễ yếu vì sinh hoạt thất thường", "cu-mon": "yếu đường tiêu hóa", "thien-tuong": "ít bệnh nặng", "thien-luong": "gặp thầy gặp thuốc", "that-sat": "dễ bị thương, va chạm", "pha-quan": "sức khỏe lên xuống" };

exports.TOPIC = {
    career: {
        "tu-vi": "Có năng lực tổ chức, làm việc có tầm nhìn. Nên phấn đấu lên vị trí quản lý, làm nhân viên lâu thì khó phát huy.",
        "liem-trinh": "Làm việc có trách nhiệm, chịu được áp lực cạnh tranh. Phải giữ đúng quy định, sai một lần thì mất nhiều công gây dựng.",
        "thien-dong": "Hợp môi trường thoải mái, có tiếp xúc với nhiều người. Lúc trẻ hay nhảy việc, chọn được nghề yêu thích thì mới bền.",
        "vu-khuc": "Làm việc thực tế, coi trọng kết quả. Có thể tự kinh doanh hoặc phụ trách tài chính, càng về sau càng vững.",
        "thai-duong": "Có uy tín, dễ được giao việc trước đám đông. Danh đến trước, chức vụ và thu nhập theo sau.",
        "thien-co": "Mạnh ở việc suy tính, sáng kiến. Nên làm tham mưu hoặc chuyên gia, học sâu một nghề để tránh thay đổi mãi.",
        "thien-phu": "Làm việc chắc chắn, được giao giữ tiền, giữ người. Hợp cơ quan lớn, ổn định, không hợp nơi biến động nhiều.",
        "thai-am": "Làm việc tỉ mỉ, có trách nhiệm, thiên về hậu cần. Nên mạnh dạn nói về thành tích của mình để được ghi nhận.",
        "tham-lang": "Có duyên buôn bán, mở rộng quan hệ nhanh. Cần tập trung một hướng, làm nhiều việc cùng lúc thì khó thành.",
        "cu-mon": "Thành công nhờ kiến thức chuyên môn và tài nói. Lúc đầu nhiều người phản đối, làm lâu mới được công nhận.",
        "thien-tuong": "Được cấp trên tin dùng, làm cầu nối giữa các bên. Hợp vị trí cấp phó hơn là người đứng đầu.",
        "thien-luong": "Có uy tín về đạo đức và chuyên môn. Thăng tiến theo thâm niên, càng lớn tuổi càng có vị thế.",
        "that-sat": "Dám nhận việc khó, lập công nhanh. Sự nghiệp có lúc lên cao, có lúc xuống mạnh, cần tính đường lui.",
        "pha-quan": "Giỏi mở đầu, làm cái mới. Đổi nghề hoặc đổi hướng vài lần, thành công thường đến sau một lần làm lại."
    },
    money: {
        "tu-vi": "Có chức vụ thì có tiền. Trung niên thu nhập tăng rõ, cần bớt chi cho hình thức.",
        "liem-trinh": "Lúc đầu kiếm tiền khó, sau có thể khá nhanh. Không nên nhận tiền thiếu minh bạch.",
        "thien-dong": "Tuổi trẻ ít tích lũy, sau bốn mươi tuổi mới có dư. Nên để dành đều hằng tháng.",
        "vu-khuc": "Có số làm giàu bằng công sức. Hợp kinh doanh, đầu tư lâu dài, không cần chạy theo người khác.",
        "thai-duong": "Tiền kiếm được không ít nhưng hay chi cho người khác. Nên có khoản riêng không động tới.",
        "thien-co": "Tiền đến từ ý tưởng, nghề tay trái. Thay đổi hướng đầu tư liên tục thì dễ lỗ.",
        "thien-phu": "Tài chính vững, ít khi túng thiếu. Hợp gửi tiết kiệm, mua nhà đất, giữ tài sản chắc chắn.",
        "thai-am": "Tích lũy âm thầm, về sau có của. Hợp nhà đất và khoản đầu tư ít biến động.",
        "tham-lang": "Có vận phát tài bất ngờ. Tiền đến nhanh thì đi cũng nhanh, cần giữ lại ngay một phần.",
        "cu-mon": "Tiền kiếm bằng chuyên môn, tăng theo tay nghề. Mọi thỏa thuận nên có giấy tờ.",
        "thien-tuong": "Thu nhập đều, ít mạo hiểm. Khó giàu nhanh nhưng không thiếu.",
        "thien-luong": "Không hợp đầu cơ, làm nghề chuyên môn thì tiền bền. Hạn chế cho vay.",
        "that-sat": "Tiền lên xuống mạnh theo từng giai đoạn. Lúc có phải dự phòng cho lúc không.",
        "pha-quan": "Dám bỏ vốn lớn, có lần lỗ nặng rồi mới có lãi. Không nên dồn hết tiền vào một chỗ."
    },
    love: {
        "tu-vi": "Cần người tôn trọng mình, khó chịu khi bị coi thường. Hai người đều muốn quyết thì dễ mâu thuẫn.",
        "liem-trinh": "Tình cảm mãnh liệt nhưng hay ghen và để bụng. Cần tin nhau và nói rõ từ đầu.",
        "thien-dong": "Dễ yêu, dễ tha thứ, sống tình cảm. Hôn nhân êm ấm nếu có một người biết lo việc lớn.",
        "vu-khuc": "Đường tình đến muộn, ít lãng mạn. Hai người hợp nhau khi cùng làm ăn, cùng lo kinh tế.",
        "thai-duong": "Chủ động, chăm lo cho người yêu. Dễ buồn khi công sức không được để ý.",
        "thien-co": "Cần người hợp suy nghĩ, nói chuyện được với nhau. Hay nghi ngờ, tự đoán rồi giận.",
        "thien-phu": "Chọn người để sống lâu dài, coi trọng kinh tế gia đình. Hôn nhân ổn định, ít sóng gió.",
        "thai-am": "Yêu sâu sắc, chu đáo, dễ tủi thân. Người kia vô tâm thì buồn lâu.",
        "tham-lang": "Có nhiều người theo đuổi, trải qua vài mối tình. Kết hôn rồi cần giữ khoảng cách với người khác phái.",
        "cu-mon": "Thương nhau nhưng hay cãi vì lời nói. Bớt tranh phần đúng thì sống được lâu dài.",
        "thien-tuong": "Tình cảm đứng đắn, có trách nhiệm với hai bên gia đình. Hôn nhân khá thuận, ít điều tiếng.",
        "thien-luong": "Hợp người lớn tuổi hoặc chín chắn. Vợ chồng chăm sóc nhau tốt, nên bớt khuyên răn.",
        "that-sat": "Yêu ghét rõ ràng, gặp là quyết. Dễ xung khắc, sống xa nhau một thời gian lại tốt.",
        "pha-quan": "Tình duyên thay đổi, có lần đổ vỡ rồi mới gặp người hợp. Không nên cưới vội."
    },
    health: {
        "tu-vi": "Thể trạng khá, bệnh chủ yếu do làm việc nhiều và ăn uống thất thường.",
        "liem-trinh": "Hay nóng trong người, khó ngủ. Giận dữ kéo dài ảnh hưởng đến sức khỏe.",
        "thien-dong": "Ít bệnh nặng. Ăn uống không điều độ thì dễ đau bụng, tăng cân.",
        "vu-khuc": "Sức chịu đựng tốt nên hay bỏ qua dấu hiệu nhỏ. Yếu nhất là đường hô hấp.",
        "thai-duong": "Hao sức vì làm nhiều, nghỉ ít. Mắt và đầu dễ mệt trước.",
        "thien-co": "Bệnh thường do lo nghĩ mà ra, giấc ngủ kém. Vai gáy hay đau mỏi.",
        "thien-phu": "Nền sức khỏe tốt, mau hồi phục. Ít vận động thì dễ béo.",
        "thai-am": "Thể chất hơi yếu, hay mệt khi trái gió trở trời. Ngủ đủ thì khỏe lên rõ.",
        "tham-lang": "Khỏe hay yếu do lối sống. Thức khuya, tiệc tùng nhiều thì xuống sức nhanh.",
        "cu-mon": "Hệ tiêu hóa là chỗ yếu. Lo buồn hay làm ăn uống kém đi.",
        "thien-tuong": "Ít bệnh nặng, chủ yếu mệt mỏi do ôm việc của người khác.",
        "thien-luong": "Có sao giải nên bệnh thường qua. Tuổi thọ tốt.",
        "that-sat": "Dễ bị va chạm, thương tích. Ít ốm vặt nhưng khi bệnh thì nặng hơn người.",
        "pha-quan": "Sức khỏe lên xuống theo từng thời kỳ. Làm quá sức thì lâu hồi phục."
    }
};

exports.RELATED = {
    career: {
        "Thiên Di": { good: "Thiên Di tốt, ra ngoài gặp quý nhân, đi xa có lợi cho sự nghiệp.", mixed: "Thiên Di trung bình, đổi chỗ làm có được có mất.", hard: "Thiên Di xấu, chuyển việc hoặc đi xa hay gặp trở ngại, nên tính kỹ." },
        "Tài Bạch": { good: "Tài Bạch cũng tốt, công việc và tiền bạc đi cùng nhau.", mixed: "Tài Bạch trung bình, thu nhập tương xứng với công sức.", hard: "Tài Bạch yếu, có danh nhưng tiền chưa nhiều." }
    },
    money: {
        "Quan Lộc": { good: "Quan Lộc tốt, nghề nghiệp ổn định nên nguồn thu vững.", mixed: "Quan Lộc trung bình, đổi việc thì thu nhập cũng thay đổi.", hard: "Quan Lộc yếu, công việc trục trặc thường kéo theo thiếu tiền." },
        "Điền Trạch": { good: "Điền Trạch tốt, nên chuyển tiền thành nhà đất để giữ.", mixed: "Điền Trạch trung bình, mua nhà được nhưng tốn thêm chi phí sửa sang, giấy tờ.", hard: "Điền Trạch yếu, mua bán nhà đất dễ lỗ hoặc vướng thủ tục." }
    },
    love: {
        "Phúc Đức": { good: "Phúc Đức tốt, hôn nhân được phúc nhà che chở.", mixed: "Phúc Đức trung bình, tâm trạng thất thường ảnh hưởng đến tình cảm.", hard: "Phúc Đức yếu, hay buồn phiền, dễ mang chuyện cũ vào hôn nhân." },
        "Mệnh": { good: "Mệnh tốt, bản thân có sức hút và biết giữ gìn quan hệ.", mixed: "Mệnh có tốt có xấu, tính tình lúc dễ lúc khó.", hard: "Mệnh nhiều sao xấu, tính nóng hoặc cố chấp, cần nhường nhịn hơn." }
    },
    family: {
        "Phụ Mẫu": { good: "Phụ Mẫu tốt, được cha mẹ thương và giúp đỡ.", mixed: "Phụ Mẫu trung bình, với cha mẹ có lúc bất đồng nhưng vẫn quan tâm nhau.", hard: "Phụ Mẫu xấu, xa cách cha mẹ hoặc phải tự lập sớm." },
        "Huynh Đệ": { good: "Huynh Đệ tốt, anh chị em giúp được nhau.", mixed: "Huynh Đệ trung bình, anh chị em ít qua lại nhưng có việc vẫn có mặt.", hard: "Huynh Đệ xấu, anh chị em dễ bất hòa, khó nhờ cậy." },
        "Nô Bộc": { good: "Nô Bộc tốt, có bạn bè thân thiết giúp đỡ.", mixed: "Nô Bộc trung bình, bạn bè có người tốt người xấu, nên chọn lọc.", hard: "Nô Bộc xấu, dễ bị bạn bè làm phiền, không nên tin vội." }
    },
    health: {
        "Mệnh": { good: "Mệnh tốt, thể chất bẩm sinh khá.", mixed: "Mệnh trung bình, sức khỏe tùy cách giữ gìn.", hard: "Mệnh nhiều sao xấu, dễ căng thẳng và hao sức." },
        "Phúc Đức": { good: "Phúc Đức tốt, tinh thần yên ổn, sống thọ.", mixed: "Phúc Đức trung bình, có lúc lo nghĩ nhiều.", hard: "Phúc Đức yếu, hay lo buồn, tinh thần ảnh hưởng đến sức khỏe." }
    }
};

exports.VERDICT = {
    career: { good: "Quan Lộc có {s}, tính chung là tốt. Sự nghiệp thuận, có cơ hội thăng tiến, làm lâu trong một nghề thì có vị trí.", mixed: "Quan Lộc có tốt có xấu. Sự nghiệp có lúc lên lúc xuống, từ trung niên ổn định hơn.", hard: "Quan Lộc gặp {c}, tính chung là vất vả. Công việc hay thay đổi, bị cản trở, sau bốn mươi tuổi mới vững." },
    money: { good: "Tài Bạch có {s}, tính chung là tốt. Có số giữ được tiền, về sau khá giả.", mixed: "Tài Bạch có tốt có xấu. Tiền đủ dùng, có năm dư có năm thiếu.", hard: "Tài Bạch gặp {c}, tiền khó tụ. Tránh đầu cơ, cho vay và bảo lãnh cho người khác." },
    love: { good: "Phu Thê có {s}, tính chung là tốt. Gặp được người hợp, hôn nhân bền.", mixed: "Phu Thê có tốt có xấu. Vợ chồng có lúc cãi vã, biết nhường nhau thì ở được lâu dài.", hard: "Phu Thê gặp {c}, tình duyên trắc trở. Mối đầu khó thành, kết hôn muộn thì tốt hơn." },
    family: { good: "Phúc Đức có {s}, phúc nhà dày. Họ hàng hòa thuận, có người làm nên.", mixed: "Phúc Đức có tốt có xấu. Họ hàng có người giúp được, có người phải lo cho họ.", hard: "Phúc Đức gặp {c}, họ hàng ít nhờ cậy được. Bản thân phải tự lập và tự vun đắp phúc." },
    health: { good: "Tật Ách có {s}, tính chung là tốt. Ít bệnh nặng, đau ốm mau khỏi.", mixed: "Tật Ách có tốt có xấu. Sức khỏe trung bình, giữ nếp sinh hoạt đều thì ổn.", hard: "Tật Ách gặp {c}, dễ đau ốm hoặc bị thương. Không nên làm quá sức." }
};
exports.OVERVIEW_TOPIC = {
    career: { good: "Đường công danh thuận, lên đều.", mixed: "Sự nghiệp có lên có xuống, trung niên mới vững.", hard: "Sự nghiệp vất vả, thành công muộn." },
    money: { good: "Tiền bạc khá, có tích lũy.", mixed: "Tiền đủ dùng, có năm dư năm thiếu.", hard: "Tiền khó giữ, dễ hao bất ngờ." },
    love: { good: "Hôn nhân thuận, vợ chồng giúp nhau.", mixed: "Hôn nhân bình thường, có lúc va chạm.", hard: "Tình duyên trắc trở, nên cưới muộn." },
    family: { good: "Phúc nhà dày, họ hàng hòa thuận.", mixed: "Họ hàng bình thường, có tốt có xấu.", hard: "Ít nhờ được họ hàng, phải tự lập." }
};

exports.DECADE_LONG = byPalace(["Giai đoạn thơ ấu, chịu ảnh hưởng chính từ gia đình và người nuôi dạy.", "Giai đoạn này gắn với cha mẹ, việc học và người dạy dỗ. Chưa tự quyết được nhiều, hay bất đồng với người lớn.", "Giai đoạn này chú trọng đời sống tinh thần và chuyện gia đình, dòng họ. Hay suy nghĩ về hướng đi của mình.", "Giai đoạn này có việc nhà cửa như mua, xây, sửa hoặc chuyển chỗ. Dễ phải chi khoản lớn cho nhà đất.", "Giai đoạn này sự nghiệp là chính. Có thay đổi về chức vụ, vai trò hoặc nơi làm việc.", "Giai đoạn này gặp nhiều người, có cộng sự và cấp dưới mới. Tốt xấu phụ thuộc vào việc chọn người.", "Giai đoạn này hay đi xa, đổi chỗ ở hoặc môi trường làm việc. Quan hệ xã hội mở rộng.", "Giai đoạn này cần giữ sức khỏe. Công việc nên giảm bớt, tránh ôm nhiều.", "Giai đoạn này tập trung kiếm tiền và quản lý tài sản. Thu chi đều tăng.", "Giai đoạn này phải lo cho con cái hoặc một công việc gây dựng lâu dài.", "Giai đoạn này có chuyện yêu đương, kết hôn hoặc hợp tác lâu dài. Vợ chồng, đối tác ảnh hưởng lớn đến công việc.", "Giai đoạn này gắn với anh chị em, bạn bè cùng lứa. Có hợp tác và cũng có cạnh tranh."]);
exports.DECADE_SHORT = byPalace(["Tuổi nhỏ, tính cách hình thành. Chịu ảnh hưởng nhiều của gia đình và người nuôi dạy.", "Lo học hành, còn phụ thuộc cha mẹ. Có lúc bất đồng với người lớn trong nhà.", "Hay suy nghĩ về hướng đi của mình. Có việc liên quan đến gia đình, dòng họ.", "Có việc mua, sửa hoặc chuyển nhà. Bắt đầu tích lũy tài sản, chi khoản lớn.", "Sự nghiệp là chính. Có thay đổi về chức vụ, vai trò hoặc nơi làm việc.", "Có nhiều quan hệ mới. Việc tốt hay xấu phần lớn do chọn cộng sự.", "Hay đi xa, đổi môi trường sống hoặc làm việc. Quan hệ xã hội mở rộng.", "Cần giữ sức khỏe. Nên giảm bớt công việc, không ôm nhiều trách nhiệm.", "Tập trung kiếm tiền và quản lý tài sản. Thu chi đều tăng so với trước.", "Lo cho con cái hoặc một việc gây dựng lâu dài. Phải bỏ nhiều thời gian.", "Có chuyện yêu đương, kết hôn hoặc hợp tác lâu dài. Việc riêng ảnh hưởng đến công việc.", "Gắn với anh chị em, bạn cùng lứa. Có hợp tác làm ăn và cũng có cạnh tranh."]);
exports.CHILD = { "tu-vi": "Tử Vi: từ nhỏ đã có chủ kiến, tự ái cao, thích được khen.", "liem-trinh": "Liêm Trinh: thẳng tính, hay cãi khi thấy bất công, khó nuôi lúc nhỏ.", "thien-dong": "Thiên Đồng: ngoan, ham chơi, được nhiều người chiều.", "vu-khuc": "Vũ Khúc: cứng cỏi, ít khóc, sớm biết tự làm.", "thai-duong": "Thái Dương: hiếu động, nhiệt tình, hay bênh bạn.", "thien-co": "Thiên Cơ: thông minh, tò mò, hay hỏi, khó ngủ.", "thien-phu": "Thiên Phủ: điềm đạm, dễ nuôi, biết giữ đồ.", "thai-am": "Thái Âm: nhút nhát, tình cảm, gần mẹ, dễ tủi thân.", "tham-lang": "Tham Lang: lanh lợi, thích văn nghệ, ham vui.", "cu-mon": "Cự Môn: hay lý sự, nói nhiều với người quen, lúc nhỏ hay ốm vặt.", "thien-tuong": "Thiên Tướng: lễ phép, sạch sẽ, hòa đồng với bạn.", "thien-luong": "Thiên Lương: già dặn trước tuổi, biết nghe lời, có người lớn che chở.", "that-sat": "Thất Sát: gan, bướng, dễ bị ngã, bị thương.", "pha-quan": "Phá Quân: nghịch, hay phá đồ, có thể phải chuyển chỗ ở hoặc chuyển trường." };
exports.EMPTY_CHILD = "Mệnh vô chính diệu nên lúc nhỏ hay thay đổi theo người nuôi dạy, sức khỏe chưa vững.";
exports.STAR_DECADE = { "tu-vi": "Tử Vi chủ quyền lực, dễ lên chức hoặc tự đứng ra làm chủ, có quý nhân giúp.", "liem-trinh": "Liêm Trinh chủ cạnh tranh, công việc tiến nhanh nhưng dễ vướng tranh chấp, giấy tờ.", "thien-dong": "Thiên Đồng chủ sự thay đổi nhẹ nhàng, đời sống dễ chịu, dễ sinh lười.", "vu-khuc": "Vũ Khúc chủ tiền bạc, làm nhiều có của, ít thời gian cho gia đình.", "thai-duong": "Thái Dương chủ danh tiếng, có vị trí, nhưng việc nhiều và vất vả.", "thien-co": "Thiên Cơ chủ thay đổi, dễ đổi việc, đổi kế hoạch, phải tính toán nhiều.", "thien-phu": "Thiên Phủ chủ tích lũy, ổn định, tài sản tăng dần.", "thai-am": "Thái Âm chủ nhà đất và tiền để dành, mọi việc đi chậm mà chắc.", "tham-lang": "Tham Lang chủ giao thiệp, nhiều cơ hội và nhiều cám dỗ, dễ có chuyện tình cảm.", "cu-mon": "Cự Môn chủ thị phi, được việc nhờ ăn nói, cũng dễ bị hiểu lầm.", "thien-tuong": "Thiên Tướng chủ sự giúp đỡ, được tin dùng, công việc ổn định.", "thien-luong": "Thiên Lương chủ che chở, gặp khó có người giúp, uy tín tăng.", "that-sat": "Thất Sát chủ biến động, có bước ngoặt lớn, thành bại đều nhanh.", "pha-quan": "Phá Quân chủ thay đổi, bỏ cái cũ làm cái mới, hao tiền trước rồi mới có lại." };
exports.EMPTY_DECADE = ["Cung vô chính diệu, vận chưa ổn định, tốt xấu theo hoàn cảnh bên ngoài.", "Không có chính tinh, công việc hay thay đổi, nên giữ mức vừa phải.", "Vô chính diệu nên khó đoán trước, cần có người đáng tin giúp đỡ.", "Cung trống chính tinh, nên đi chậm, không quyết việc lớn vội vàng."];
exports.ELDER = byPalace(["Tuổi già tính tình ít thay đổi. Sống theo ý mình, ít nhờ con cháu.", "Tuổi già hay nhớ cha mẹ, quê hương. Lo việc thờ cúng, giỗ chạp trong họ.", "Tuổi già nhờ phúc con cháu. Tinh thần thoải mái thì sức khỏe cũng tốt.", "Tuổi già lo việc nhà đất. Nên sắp xếp sớm phần để lại cho con cháu.", "Tuổi già đã nghỉ việc nhưng vẫn được người trong nghề kính trọng, hỏi ý kiến.", "Tuổi già vui với bạn bè cùng lứa. Có người qua lại thăm hỏi thường xuyên.", "Tuổi già vẫn thích đi lại, thăm hỏi người quen. Đi xa cần có người đi cùng.", "Tuổi già cần chú ý sức khỏe. Sinh hoạt điều độ, tránh lao lực và lo nghĩ.", "Tuổi già lo sắp xếp tiền bạc, tài sản cho gia đình. Nên giữ phần dưỡng già.", "Tuổi già gần gũi con cháu. Được con cháu chăm sóc, trong nhà đông vui.", "Tuổi già nặng tình nghĩa vợ chồng. Hai người nương tựa nhau là chính.", "Tuổi già gần lại với anh chị em trong nhà. Chuyện bất hòa cũ dễ bỏ qua."]);
exports.NOUN = byPalace(["bản thân", "cha mẹ, gia đình", "tinh thần, họ hàng", "nhà cửa", "sự nghiệp", "bạn bè, cộng sự", "việc bên ngoài, đi lại", "sức khỏe", "tiền bạc", "con cái", "tình cảm, hôn nhân", "anh chị em"]);
exports.YEAR_PALACE = byPalace(["Tiểu hạn vào Mệnh, năm có thay đổi về bản thân như công việc, chỗ ở hoặc cách sống.", "Tiểu hạn vào Phụ Mẫu, năm có việc liên quan đến cha mẹ, cấp trên hoặc giấy tờ.", "Tiểu hạn vào Phúc Đức, năm có việc họ hàng, giỗ chạp, mồ mả. Tinh thần cần được nghỉ ngơi.", "Tiểu hạn vào Điền Trạch, năm có việc nhà cửa như mua, bán, sửa hoặc chuyển nhà.", "Tiểu hạn vào Quan Lộc, năm công việc có thay đổi, dễ nhận thêm trách nhiệm hoặc đổi vị trí.", "Tiểu hạn vào Nô Bộc, năm nhiều quan hệ mới. Cẩn thận khi hợp tác và cho mượn tiền.", "Tiểu hạn vào Thiên Di, năm hay đi xa, đi công tác hoặc đổi chỗ làm.", "Tiểu hạn vào Tật Ách, năm cần giữ sức khỏe, tránh làm quá sức.", "Tiểu hạn vào Tài Bạch, năm tiền bạc vào ra nhiều, có khoản thu và khoản chi lớn.", "Tiểu hạn vào Tử Tức, năm có việc về con cái, hoặc khởi đầu một công việc riêng.", "Tiểu hạn vào Phu Thê, năm có chuyện tình cảm, cưới hỏi, hoặc việc giữa hai vợ chồng.", "Tiểu hạn vào Huynh Đệ, năm có việc của anh chị em, bạn bè cần giúp."]);
exports.MONTH_PALACE = byPalace(["có việc riêng của bản thân, dễ thay đổi ý định.", "có việc với cha mẹ, cấp trên hoặc giấy tờ.", "có việc gia đình, họ hàng, tinh thần cần nghỉ ngơi.", "có việc nhà cửa, sửa chữa hoặc mua sắm.", "công việc nhiều, có việc mới được giao.", "nhiều gặp gỡ, bạn bè nhờ vả.", "hay đi lại, có việc ở xa.", "sức khỏe kém hơn thường ngày, nên nghỉ ngơi.", "tiền vào ra nhiều, cần tính toán chi tiêu.", "có việc của con cái hoặc kế hoạch riêng.", "có chuyện tình cảm, vợ chồng cần bàn bạc.", "có việc của anh chị em, đồng nghiệp."]);
exports.MOVE_TILT = {
    good: ["Tháng này thuận.", "Có người giúp, việc dễ xong.", "Hợp làm việc đã định sẵn.", "Có tin tốt.", "Cầu việc dễ được."],
    hard: ["Tháng này có trở ngại, nên cẩn thận.", "Không nên quyết việc lớn.", "Dễ bực mình, cần giữ bình tĩnh.", "Việc hay chậm, nên kiên nhẫn.", "Hạn chế tranh cãi."],
    mixed: ["Tốt xấu ngang nhau.", "Có người giúp nhưng cũng có người cản.", "Việc xong nhưng tốn công.", "Được việc này, mất việc kia.", "Nên làm từng việc một."]
};
exports.QUIET_MOVE = {
    good: ["Không có sao lưu xấu, cung gốc tốt, mọi việc yên ổn.", "Cung gốc tốt, ít biến động.", "Tháng bình yên, làm việc thuận.", "Không có việc gì đáng lo.", "Yên ổn, có thể tính việc dài hạn."],
    hard: ["Không có sao lưu, nhưng cung gốc xấu nên vẫn cần cẩn thận.", "Cung gốc yếu, việc cũ dễ trở lại.", "Ít việc mới, còn việc tồn đọng phải lo.", "Nên giữ mức cũ, không mở thêm việc.", "Cẩn thận trong lời nói và tiền bạc."],
    mixed: ["Không có sao lưu đáng kể, tháng bình thường.", "Ít biến động, không tốt không xấu.", "Công việc đều đều.", "Bình thường, hợp thu xếp việc nhỏ.", "Không có việc lớn."]
};
exports.YEAR_TOPIC = {
    "Quan Lộc": { good: "Năm nay công việc thuận, có quý nhân, dễ được đề bạt hoặc có việc mới tốt hơn.", hard: "Năm nay công việc nhiều trở ngại, dễ bất đồng với cấp trên, đồng nghiệp. Không nên đổi việc vội.", mixed: "Năm nay công việc có cơ hội nhưng áp lực cũng tăng, phải cạnh tranh mới được.", quiet: "Quan Lộc không có sao lưu, công việc năm nay ít thay đổi. Nên giữ việc đang làm, chưa phải lúc mở rộng." },
    "Tài Bạch": { good: "Năm nay tài lộc tốt, thu nhập tăng, có khoản để dành.", hard: "Năm nay dễ hao tiền vì việc bất ngờ. Tránh đầu tư lớn và cho vay.", mixed: "Năm nay tiền vào nhiều nhưng chi cũng nhiều, cuối năm khó dư.", quiet: "Tài Bạch không có sao lưu, tiền bạc năm nay như mọi năm. Thu nhập theo công sức, ít có khoản bất ngờ." },
    "Phu Thê": { good: "Năm nay tình cảm thuận, người độc thân dễ gặp duyên, vợ chồng hòa hợp.", hard: "Năm nay tình cảm dễ cãi vã, xa cách. Người đang yêu không nên quyết định vội.", mixed: "Năm nay tình cảm có vui có buồn, giận nhau rồi lại hòa.", quiet: "Phu Thê không có sao lưu, tình cảm năm nay ít thay đổi. Người độc thân chưa có duyên rõ, vợ chồng sống như cũ." },
    "Tật Ách": { good: "Năm nay sức khỏe tốt, bệnh cũ thuyên giảm.", hard: "Năm nay dễ mệt mỏi, đau ốm hoặc va chạm khi đi lại. Cần giữ gìn hơn mọi năm.", mixed: "Năm nay sức khỏe lúc tốt lúc kém, mệt khi nhiều việc.", quiet: "Tật Ách không có sao lưu, sức khỏe năm nay bình thường. Giữ nếp ăn ngủ như cũ là được, ít lo bệnh mới." }
};
exports.YEAR_HIT = { "Lưu Lộc Tồn": "Lưu Lộc Tồn ở cung {p}, có lộc về {n}.", "Lưu Hóa Lộc": "Lưu Hóa Lộc ở {p}, thêm cơ hội về {n}.", "Lưu Hóa Quyền": "Lưu Hóa Quyền ở {p}, thêm quyền và trách nhiệm về {n}.", "Lưu Hóa Khoa": "Lưu Hóa Khoa ở {p}, có tiếng tốt, có người giúp về {n}.", "Lưu Hóa Kỵ": "Lưu Hóa Kỵ ở {p}, dễ trắc trở về {n}.", "Lưu Thiên Mã": "Lưu Thiên Mã ở {p}, có thay đổi, di chuyển liên quan đến {n}.", "Lưu Kình Dương": "Lưu Kình Dương ở {p}, dễ xung đột về {n}.", "Lưu Đà La": "Lưu Đà La ở {p}, việc chậm trễ về {n}." };
exports.YEAR_NATURE = {
    "Quan Lộc": { good: "Cung gốc tốt, năm xấu cũng không ảnh hưởng nhiều đến công việc.", mixed: "Cung gốc trung bình, công việc tốt xấu theo vận từng năm.", hard: "Cung gốc yếu, gặp năm xấu thì công việc vất vả hơn." },
    "Tài Bạch": { good: "Cung gốc tốt, tiền bạc có nền vững.", mixed: "Cung gốc trung bình, tiền bạc lên xuống theo từng năm.", hard: "Cung gốc yếu, năm nào cũng nên giữ khoản dự phòng." },
    "Phu Thê": { good: "Cung gốc tốt, có bất hòa cũng dễ qua.", mixed: "Cung gốc trung bình, tình cảm thay đổi theo từng năm.", hard: "Cung gốc yếu, gặp năm xấu dễ mâu thuẫn." },
    "Tật Ách": { good: "Cung gốc tốt, ít lo bệnh nặng.", mixed: "Cung gốc trung bình, cần giữ sinh hoạt điều độ.", hard: "Cung gốc yếu, gặp năm xấu dễ đau ốm." }
};
