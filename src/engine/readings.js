"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

const PALACE_ORDER = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];

function byPalace(lines) {
    return Object.freeze(Object.fromEntries(PALACE_ORDER.map((name, index) => [name, lines[index]])));
}

exports.STAR_PALACE = {
    "tu-vi": byPalace([
        "Tử Vi thủ Mệnh, bạn quen đứng ở vị trí người quyết. Ai xếp chỗ hộ bạn thường thấy khó chịu, còn khi được giao toàn quyền thì bạn làm đâu ra đấy.",
        "Tử Vi ở cung cha mẹ là hình ảnh người bề trên có uy, nói một là một. Bạn được che chở nhiều, nhưng cũng lớn lên với cảm giác phải xứng đáng.",
        "Tử Vi vào Phúc Đức cho bạn lòng tự trọng cao. Bạn chịu được vất vả, chịu thiếu thốn cũng được, nhưng khó chịu nhất là bị xem thường.",
        "Tử Vi ở Điền Trạch hợp với nhà cửa đàng hoàng, vị trí tốt. Bạn thà đợi lâu hơn để có chỗ ở ưng ý chứ không mua tạm cho xong.",
        "Tử Vi ở Quan Lộc sinh ra để gánh vai trò đứng đầu. Làm lính lâu quá bạn dễ chán, phải có phần việc do chính mình cầm lái mới bền.",
        "Tử Vi nằm ở Nô Bộc nên bạn bè, cộng sự của bạn nhiều người giỏi và cũng nhiều người có cái tôi lớn. Nhờ được họ thì tốt, sai khiến họ thì khó.",
        "Tử Vi ở Thiên Di khiến bạn ra ngoài được nể hơn ở nhà. Người lạ thường tin bạn ngay từ lần gặp đầu, và quý nhân hay là người có chức vị.",
        "Tử Vi ở Tật Ách là tướng người có sức đề kháng khá. Chỗ hao sức nhất là gánh trách nhiệm quá lâu mà không chịu để ai đỡ một tay.",
        "Tử Vi ở Tài Bạch kiếm tiền bằng vị thế: có chức danh, có uy tín thì tiền theo sau. Bạn cũng tiêu sang, nhất là những khoản liên quan đến thể diện.",
        "Tử Vi ở Tử Tức báo con cái có chủ kiến từ nhỏ. Dạy bằng mệnh lệnh ít tác dụng, nói lý lẽ và cho con quyền chọn thì con nghe hơn.",
        "Tử Vi ở Phu Thê đưa đến người bạn đời có bản lĩnh, quen được tôn trọng. Hai người cùng muốn làm chủ thì cần chia rõ việc nào ai quyết.",
        "Tử Vi ở Huynh Đệ cho thấy trong nhà có người anh hoặc chị nổi trội. Bạn nhờ được người ấy, đôi khi cũng phải sống dưới cái bóng của họ."
    ]),
    "liem-trinh": byPalace([
        "Liêm Trinh thủ Mệnh, bạn sòng phẳng và có vạch giới hạn rất rõ. Bình thường dễ gần, nhưng ai bước qua vạch ấy thì bạn cắt nhanh và ít khi nối lại.",
        "Liêm Trinh ở Phụ Mẫu là nếp nhà nghiêm, đúng sai phân minh. Tình cảm có đủ nhưng ít được nói ra, nên lúc nhỏ bạn dễ thấy mình bị xét nét.",
        "Liêm Trinh vào Phúc Đức làm lòng bạn khó yên khi có chuyện chưa công bằng. Một câu nói từ lâu bạn vẫn nhớ, và nhớ cả giọng điệu.",
        "Liêm Trinh ở Điền Trạch đi cùng giấy tờ, ranh giới và thủ tục. Nhà đất của bạn càng rõ ràng trên văn bản thì càng nhẹ đầu về sau.",
        "Liêm Trinh ở Quan Lộc hợp nơi có kỷ luật và cạnh tranh thật. Bạn làm tốt khi luật chơi rõ, và bực bội khi người khác được châm chước.",
        "Liêm Trinh ở Nô Bộc cho những mối quan hệ khá phân cực: thân thì rất thân, mất lòng thì khó cứu. Chuyện tiền nong với bạn bè là chỗ dễ sứt mẻ nhất.",
        "Liêm Trinh ở Thiên Di khiến bạn ra ngoài sắc sảo hơn hẳn. Người ta nể cách bạn làm việc, cũng có người ngại vì bạn nói thẳng.",
        "Liêm Trinh ở Tật Ách là người nén bực bội vào trong. Cơn nóng không nói ra thường chuyển thành mất ngủ, căng người hoặc mệt mà không rõ lý do.",
        "Liêm Trinh ở Tài Bạch kiếm tiền nhờ cạnh tranh và biết giữ nguyên tắc. Tiền vào có lúc rất nhanh, nên thứ cần nhất là kỷ luật khi chi.",
        "Liêm Trinh ở Tử Tức cho con cái cá tính, nhạy với sự công bằng. Con sẽ cãi nếu thấy bị xử oan, và cũng rất giữ lời nếu được tin.",
        "Liêm Trinh ở Phu Thê làm tình cảm vừa nồng vừa căng. Hai bên để ý lẽ phải trái nhiều, nên có khi thắng một cuộc cãi nhau mà mất cả buổi tối.",
        "Liêm Trinh ở Huynh Đệ là kiểu anh em rạch ròi. Mỗi người một tính, giúp nhau thật lòng nhưng không thích ai can thiệp vào việc mình."
    ]),
    "thien-dong": byPalace([
        "Thiên Đồng thủ Mệnh, bạn hiền tính, dễ chan hòa và ngại va chạm. Bạn đổi ý không hẳn vì thiếu lập trường, phần nhiều vì thấy cách khác nhẹ nhàng hơn cho mọi người.",
        "Thiên Đồng ở Phụ Mẫu cho không khí gia đình thoải mái, cha mẹ thương nhiều hơn ép. Bù lại, bạn ít khi được nhắc rằng đời có lúc phải gồng.",
        "Thiên Đồng vào Phúc Đức là phúc biết vui với những thứ nhỏ. Buồn thì có buồn, nhưng một bữa ăn ngon hay vài ngày đi chơi là bạn gượng lại được.",
        "Thiên Đồng ở Điền Trạch hay đổi chỗ ở hoặc sửa sang nhà cửa. Bạn chọn nhà theo cảm giác dễ chịu trước, tính đến chuyện lời lỗ sau.",
        "Thiên Đồng ở Quan Lộc hợp việc có con người và có đổi mới. Công việc quá cứng nhắc làm bạn nản sớm, nhiều khi đổi nghề vài lần mới thấy chỗ của mình.",
        "Thiên Đồng ở Nô Bộc đông bạn, dễ kết thân, ít kẻ thù. Bạn vui thì nhiều, bạn cùng gánh việc lúc khó thì cần thời gian mới lọc ra.",
        "Thiên Đồng ở Thiên Di đi đâu cũng dễ hòa nhập. Người ta quý bạn vì cảm giác nhẹ nhõm, nhờ vậy cơ hội thường đến qua một lời giới thiệu.",
        "Thiên Đồng ở Tật Ách là cơ thể phản ứng theo tâm trạng. Vui thì khỏe, buồn thì ăn uống thất thường, sinh hoạt lệch giờ là thấy mệt ngay.",
        "Thiên Đồng ở Tài Bạch tiền đến từ nhiều nguồn nhỏ và hay đổi cách kiếm. Bạn không quá tham, nhưng tay cũng rộng, tiêu cho niềm vui là chính.",
        "Thiên Đồng ở Tử Tức cho con hiền, tình cảm, thích được chơi cùng hơn được dạy. Bạn dễ chiều con, và biết rõ là mình đang chiều.",
        "Thiên Đồng ở Phu Thê mong một mái ấm nhẹ nhàng, có tiếng cười. Người bạn đời dễ thương nhưng đôi lúc trẻ con, chuyện lớn vẫn cần một người chịu ngồi xuống tính.",
        "Thiên Đồng ở Huynh Đệ là anh em hòa thuận, chơi với nhau như bạn. Giận nhau không lâu, có điều việc khó thì hay đùn qua đẩy lại."
    ]),
    "vu-khuc": byPalace([
        "Vũ Khúc thủ Mệnh, bạn thực tế, làm nhiều hơn nói và quý sự rõ ràng. Lời hứa của bạn chắc, chỉ là cách bạn quan tâm hơi khô nên người thân có lúc tưởng bạn lạnh.",
        "Vũ Khúc ở Phụ Mẫu là cha mẹ chăm lo bằng việc làm. Cơm áo học hành không thiếu, còn những câu hỏi han thì bạn phải tự hiểu ngầm.",
        "Vũ Khúc vào Phúc Đức khiến bạn khó ngồi yên. Nghỉ một ngày đã thấy có lỗi, và chỉ thật sự an tâm khi trong tay còn khoản để dành.",
        "Vũ Khúc ở Điền Trạch có tay giữ của. Bạn tính kỹ từng khoản khi mua nhà đất, mua rồi thì ít khi chịu bán rẻ.",
        "Vũ Khúc ở Quan Lộc hợp việc đo được bằng con số và kết quả. Bạn không giỏi lấy lòng cấp trên, bạn để thành quả nói thay.",
        "Vũ Khúc ở Nô Bộc chọn bạn theo sự đáng tin. Vòng bạn bè không rộng, nhưng người ở lại đều là người từng cùng làm hoặc cùng vượt qua việc khó.",
        "Vũ Khúc ở Thiên Di ra ngoài thẳng thắn, bàn việc vào ngay trọng tâm. Bạn đi xa để làm ăn hợp hơn đi để giao du.",
        "Vũ Khúc ở Tật Ách là người lì đòn, mệt cũng ít kêu. Chính vì thế khi cơ thể lên tiếng thì thường đã quá sức được một thời gian.",
        "Vũ Khúc ở Tài Bạch là sao tiền đóng đúng chỗ. Bạn có đầu óc tính toán, tiền làm ra bằng công sức thật và giữ được nhờ không tiêu theo cảm hứng.",
        "Vũ Khúc ở Tử Tức cho con tính độc lập, ít mè nheo. Bạn dạy con bằng kỷ luật; đứa trẻ sẽ cần nghe thêm rằng bạn thương nó.",
        "Vũ Khúc ở Phu Thê là hôn nhân xây trên trách nhiệm. Hai người cùng lo làm ăn rất hợp, chỉ cần nhớ rằng nhà không phải nơi họp giao ban.",
        "Vũ Khúc ở Huynh Đệ là anh em ít lời, ai lo phần nấy. Khi có việc lớn thì góp tiền góp sức rất nhanh, xong việc lại ai về nhà nấy."
    ]),
    "thai-duong": byPalace([
        "Thái Dương thủ Mệnh, bạn rộng rãi, nhiệt tình và không giấu được cảm xúc. Bạn hay nhận việc vì thấy mình nên làm, rồi mới nhận ra không ai chia với mình.",
        "Thái Dương ở Phụ Mẫu cho thấy vai trò người cha rất đậm trong đời bạn, dù theo nghĩa nương tựa hay khoảng cách. Bạn học được cách sống ngay thẳng từ đó.",
        "Thái Dương vào Phúc Đức khiến bạn vui khi thấy mình có ích. Giúp được người khác thì khỏe ra, còn bị gạt sang bên thì xuống tinh thần rất nhanh.",
        "Thái Dương ở Điền Trạch hợp nhà thoáng, sáng, gần đường lớn hoặc chỗ đông người. Của cải nhà cửa hay có dấu tay của người cha hoặc bên nội.",
        "Thái Dương ở Quan Lộc cần sân khấu. Bạn hợp việc đứng trước người khác: giảng dạy, quản lý, truyền thông, việc công, và làm tốt nhất khi được ghi nhận.",
        "Thái Dương ở Nô Bộc hay cho đi trước. Bạn bè nhờ bạn được nhiều, vì vậy cũng có lúc bạn tủi vì lúc mình cần lại ít người có mặt.",
        "Thái Dương ở Thiên Di ra ngoài là sáng. Bạn dễ được chú ý, có tiếng nói ở nơi xa quê, và thường khá lên nhờ dám xuất hiện.",
        "Thái Dương ở Tật Ách là người hay làm quá giờ. Đầu, mắt và giấc ngủ thường báo mệt trước tiên, nhất là vào những đợt phải lo cho nhiều người.",
        "Thái Dương ở Tài Bạch kiếm được nhưng tay tiêu cũng thoáng. Danh thường đến trước tiền, và bạn hay chi cho người khác nhiều hơn cho mình.",
        "Thái Dương ở Tử Tức cho con hoạt bát, thích thể hiện. Con cần được khen đúng lúc; bạn là khán giả quan trọng nhất của nó.",
        "Thái Dương ở Phu Thê đưa đến người bạn đời rộng lượng, bận bịu việc ngoài. Tình cảm ấm khi cả hai có thời gian cho nhau, nguội đi khi chỉ còn báo cáo lịch làm việc.",
        "Thái Dương ở Huynh Đệ là có người trong nhà đứng ra lo cho các em, và người đó rất có thể là bạn. Cho nhiều thành quen, nên đôi lúc cũng cần nói mình mệt."
    ]),
    "thien-co": byPalace([
        "Thiên Cơ thủ Mệnh, đầu óc bạn luôn chạy trước một bước. Bạn nhìn ra vấn đề rất sớm, cũng vì vậy mà đêm nằm còn tính, quyết xong rồi vẫn muốn tính lại.",
        "Thiên Cơ ở Phụ Mẫu là cha mẹ lanh lợi, hay lo xa. Nhà có thể từng thay đổi chỗ ở hoặc cách làm ăn, nên bạn quen thích nghi từ nhỏ.",
        "Thiên Cơ vào Phúc Đức làm tâm trí ít khi nghỉ hẳn. Bạn cần một việc cho tay làm, như nấu ăn, trồng cây, sửa đồ, thì đầu mới chịu yên.",
        "Thiên Cơ ở Điền Trạch hay có chuyện dời đổi. Nhà cửa thời trẻ khó cố định, càng về sau càng biết chọn, và mua bán có tính toán chứ không theo phong trào.",
        "Thiên Cơ ở Quan Lộc sống bằng cái đầu: phân tích, lập kế hoạch, kỹ thuật, giảng dạy, tư vấn. Việc lặp đi lặp lại là cách nhanh nhất để mất bạn.",
        "Thiên Cơ ở Nô Bộc quen người lanh trí, nhiều ý tưởng. Quan hệ thay đổi theo từng giai đoạn, mỗi chỗ làm lại có một nhóm bạn khác.",
        "Thiên Cơ ở Thiên Di ra ngoài rất biết xoay. Bạn đọc tình huống nhanh, hợp đi nhiều, và thường tìm được đường vòng khi đường chính bị tắc.",
        "Thiên Cơ ở Tật Ách mệt vì nghĩ trước khi mệt vì làm. Suy nghĩ dồn lại hay lộ ra ở giấc ngủ, vai gáy hoặc cái dạ dày.",
        "Thiên Cơ ở Tài Bạch kiếm tiền bằng ý tưởng và khả năng xoay xở. Thu nhập lên xuống theo từng dự án, nên quen ghi chép thì đỡ hụt hơn.",
        "Thiên Cơ ở Tử Tức cho con thông minh, hỏi nhiều, chóng chán. Con học nhanh khi được tự mày mò, và chán ngay khi phải chép lại.",
        "Thiên Cơ ở Phu Thê cần người nói chuyện được. Đẹp hay giàu đều đứng sau việc hai người có hiểu ý nhau không, và im lặng kéo dài là dấu hiệu đáng lo nhất.",
        "Thiên Cơ ở Huynh Đệ là anh em khéo léo, mỗi người một hướng. Hỏi nhau lời khuyên thì hay, làm ăn chung thì dễ rối vì ai cũng có kế hoạch riêng."
    ]),
    "thien-phu": byPalace([
        "Thiên Phủ thủ Mệnh, bạn điềm tĩnh, biết giữ và biết lo xa. Người ta tin giao của, giao việc cho bạn; đổi lại bạn ngại liều, có dịp tốt vẫn đứng ngắm thêm một lúc.",
        "Thiên Phủ ở Phụ Mẫu là nền nhà vững, cha mẹ biết thu vén. Bạn có chỗ để quay về, và cũng thừa hưởng luôn tính cẩn thận.",
        "Thiên Phủ vào Phúc Đức cho tâm tính ổn định. Bạn chỉ cần biết trong nhà còn đủ và việc ngày mai đã xếp xong là ngủ được.",
        "Thiên Phủ ở Điền Trạch là kho đặt đúng nhà. Bạn có duyên tích lũy bất động sản, hợp mua để ở và để dành hơn là lướt sóng.",
        "Thiên Phủ ở Quan Lộc hợp vị trí quản lý, tài chính, vận hành, những chỗ cần người đáng tin. Bạn lên chậm nhưng ít khi phải lùi.",
        "Thiên Phủ ở Nô Bộc có bạn bè chững chạc, vài người khá giả. Bạn đối đãi tử tế nên lúc cần nhờ, người ta không nề hà.",
        "Thiên Phủ ở Thiên Di đi xa vẫn có chỗ tựa. Dáng vẻ đàng hoàng giúp bạn dễ được tin, nhất là trong chuyện hợp tác và tiền bạc.",
        "Thiên Phủ ở Tật Ách là nền sức khỏe khá, hồi phục tốt. Điểm yếu nằm ở ăn uống và ít vận động, vì bạn thích sự dễ chịu.",
        "Thiên Phủ ở Tài Bạch giữ tiền giỏi hơn kiếm tiền nhanh. Của cải dày lên theo năm tháng, và bạn khó chịu khi thấy tài khoản tụt dưới mức mình đã định.",
        "Thiên Phủ ở Tử Tức cho con ngoan, chắc chắn, biết giữ đồ. Con không ồn ào khoe thành tích, để ý kỹ mới thấy nó làm được nhiều.",
        "Thiên Phủ ở Phu Thê đưa đến người bạn đời biết lo toan. Cuộc sống chung no đủ, đều đặn; cái cần thêm là đôi lúc làm điều gì đó không nằm trong kế hoạch.",
        "Thiên Phủ ở Huynh Đệ là anh em có của ăn của để, đỡ nhau được khi túng. Tình nghĩa bền vì ít ai đòi hỏi quá phần."
    ]),
    "thai-am": byPalace([
        "Thái Âm thủ Mệnh, bạn tinh ý và kín đáo. Có chuyện buồn bạn thường im trước, đợi người khác nhận ra, rồi buồn thêm vì họ không nhận ra.",
        "Thái Âm ở Phụ Mẫu là bóng dáng người mẹ rất đậm. Bạn được nuôi bằng sự chăm chút, và đến giờ vẫn để ý xem mẹ vui hay buồn.",
        "Thái Âm vào Phúc Đức cho đời sống nội tâm phong phú. Bạn cần những buổi tối ở một mình để lòng lắng lại; đông người quá lâu là cạn sức.",
        "Thái Âm ở Điền Trạch rất có duyên với nhà đất. Bạn thích nhà yên, có cây, có nước, và của cải thường tích dần chứ không đến một lúc.",
        "Thái Âm ở Quan Lộc hợp việc cần sự tỉ mỉ, thẩm mỹ hoặc chăm sóc con người. Bạn làm tốt ở phía sau, và nhiều khi người khác lên nhận lời khen.",
        "Thái Âm ở Nô Bộc có những người bạn âm thầm mà bền, đặc biệt là bạn nữ. Họ giúp bạn bằng cách lắng nghe nhiều hơn bằng lời khuyên.",
        "Thái Âm ở Thiên Di ra ngoài nhẹ nhàng, tạo cảm giác an tâm. Bạn đi xa thì nhớ nhà, nhưng chính nơi xa lại hay cho bạn cơ hội tích góp.",
        "Thái Âm ở Tật Ách nhạy với thời tiết, giấc ngủ và cảm xúc. Bạn thường mệt theo đợt, và mỗi đợt đều có một chuyện chưa nói ra ở phía sau.",
        "Thái Âm ở Tài Bạch tiền vào lặng lẽ mà đều. Bạn có khiếu để dành, ít khoe, và người ngoài thường đoán bạn có ít hơn thực tế.",
        "Thái Âm ở Tử Tức cho con dịu dàng, nhạy cảm, có khiếu nghệ thuật. Một câu nặng lời con nhớ rất lâu, dù ngoài mặt chỉ thấy nó im.",
        "Thái Âm ở Phu Thê mong được hiểu mà không phải giải thích. Người bạn đời tinh tế, chu đáo; hai bên cùng giữ ý thì chuyện nhỏ dễ thành khoảng lặng.",
        "Thái Âm ở Huynh Đệ là anh chị em thương nhau kín đáo, chị em gái thường gần hơn. Có giận cũng không nói thẳng, phải để ý mới biết."
    ]),
    "tham-lang": byPalace([
        "Tham Lang thủ Mệnh, bạn ham sống, ham biết và có duyên với người khác. Cái gì cũng muốn thử, nên biết nhiều thứ trước khi thật sự giỏi một thứ.",
        "Tham Lang ở Phụ Mẫu là cha mẹ khéo giao thiệp, nhiều mối quan tâm. Bạn học được sự hoạt bát từ nhà, có lúc cũng thèm được chú ý nhiều hơn.",
        "Tham Lang vào Phúc Đức khiến bạn chóng chán khi đời quá phẳng. Bạn cần cái mới để thấy mình đang sống, và cần một điểm dừng để khỏi mệt vì nó.",
        "Tham Lang ở Điền Trạch hay thay đổi, thích nhà đẹp, chỗ sầm uất. Tài sản đến phần nhiều do tự tay gây dựng hơn là được để lại.",
        "Tham Lang ở Quan Lộc hợp kinh doanh, giải trí, đối ngoại, sáng tạo. Bạn bán được ý tưởng, thuyết phục được người; việc phải kiên trì một mình mới là chỗ thử sức.",
        "Tham Lang ở Nô Bộc quen biết rất rộng. Tiệc nào cũng có người gọi, chỉ cần nhớ rằng số người cùng vui luôn nhiều hơn số người cùng làm.",
        "Tham Lang ở Thiên Di ra ngoài như cá gặp nước. Bạn bắt chuyện nhanh, nắm cơ hội nhanh, và cũng dễ bị kéo vào những cuộc vui ngoài dự tính.",
        "Tham Lang ở Tật Ách là sức khỏe tùy thuộc vào mức điều độ. Bạn vui quá đà, thức quá khuya là hôm sau cơ thể tính sổ ngay.",
        "Tham Lang ở Tài Bạch thấy cơ hội kiếm tiền ở nhiều nơi. Tiền vào có duyên, tiền ra cũng có duyên, nhất là với những thứ mới và lạ.",
        "Tham Lang ở Tử Tức cho con lanh, đa tài, thích được chú ý. Con thử nhiều môn một lúc; việc của bạn là giúp nó chọn ra một môn để đi xa.",
        "Tham Lang ở Phu Thê cần sức hút và sự mới mẻ. Yêu nhanh thì dễ, giữ lửa khi cuộc sống thành nếp mới là phần hai người phải cùng cố gắng.",
        "Tham Lang ở Huynh Đệ là anh em vui tính, nhiều sở thích. Rủ nhau đi chơi thì hợp, hùn vốn thì nên nói rõ từ đầu."
    ]),
    "cu-mon": byPalace([
        "Cự Môn thủ Mệnh, bạn hay hỏi vì sao và không dễ tin ngay. Lời nói là thế mạnh của bạn, cũng là thứ khiến bạn mất lòng người khác lúc không ngờ nhất.",
        "Cự Môn ở Phụ Mẫu là nhà có nhiều điều không nói thẳng. Bạn và cha mẹ thương nhau nhưng dễ hiểu lầm vì cách nói, nhiều khi phải lớn rồi mới gỡ được.",
        "Cự Môn vào Phúc Đức khiến bạn hay tự tranh luận trong đầu. Chuyện đã qua vẫn lật lại xem mình nói thế có đúng không, nên lòng ít khi yên hẳn.",
        "Cự Môn ở Điền Trạch dễ có bàn cãi quanh nhà cửa, từ hàng xóm đến người trong nhà. Mọi thỏa thuận viết ra giấy sẽ đỡ được nhiều lời qua tiếng lại.",
        "Cự Môn ở Quan Lộc kiếm sống bằng lời: dạy học, luật, tư vấn, bán hàng, nghiên cứu, báo chí. Bạn giỏi tìm ra lỗ hổng, chỉ cần chọn lúc để chỉ nó ra.",
        "Cự Môn ở Nô Bộc hay gặp chuyện lời ra tiếng vào. Bạn thân của bạn là người chịu được sự thẳng thắn, số còn lại nên giữ ở mức lịch sự.",
        "Cự Môn ở Thiên Di ra ngoài hay phải giải thích về mình. Lần đầu gặp người ta có thể hiểu sai, làm việc cùng một thời gian thì họ mới thấy bạn có lý.",
        "Cự Môn ở Tật Ách là chuyện từ miệng mà ra: ăn uống, tiêu hóa, cổ họng. Lời phải nuốt vào cũng làm bạn mệt không kém.",
        "Cự Môn ở Tài Bạch tiền làm ra nhờ kiến thức và tài ăn nói. Chỗ dễ mất tiền là những thỏa thuận miệng mà mỗi người nhớ một kiểu.",
        "Cự Môn ở Tử Tức cho con hay lý sự, hỏi đến cùng. Trả lời qua loa là con biết ngay; chịu khó giải thích thì con lại rất nể.",
        "Cự Môn ở Phu Thê thương nhau mà hay cãi. Hai người đều có lý, nên cái cần giữ là giọng nói chứ đúng sai thì hiếm khi phân được.",
        "Cự Môn ở Huynh Đệ là anh em hay tranh luận, dễ giận vì một câu nói. Người ngoài tưởng bất hòa, thật ra việc chung vẫn lo cho nhau."
    ]),
    "thien-tuong": byPalace([
        "Thiên Tướng thủ Mệnh, bạn chỉn chu, trọng chữ tín và hay đứng ra hòa giải. Bạn thấy được cái khó của cả hai phía, nên đến lượt mình phải chọn thì lại chậm.",
        "Thiên Tướng ở Phụ Mẫu là cha mẹ tử tế, trọng thể diện và phép tắc. Bạn được dạy cách cư xử từ sớm, kể cả việc phải giữ ý khi không vui.",
        "Thiên Tướng vào Phúc Đức khiến bạn yên lòng khi mọi người quanh mình yên ổn. Nhà có người giận nhau là bạn ăn không ngon.",
        "Thiên Tướng ở Điền Trạch thích nhà gọn, đồ nào chỗ nấy. Của cải có được thường nhờ làm ăn đứng đắn hoặc có người đứng ra giúp.",
        "Thiên Tướng ở Quan Lộc là cánh tay phải mà ai cũng muốn có. Bạn hợp vai trò phó, trợ lý, điều phối, pháp chế, và lên cao nhờ uy tín tích từng năm.",
        "Thiên Tướng ở Nô Bộc có bạn bè lịch sự, biết điều. Bạn hay được mời làm người đứng giữa, nên cũng dễ mang việc của người khác về nhà mình.",
        "Thiên Tướng ở Thiên Di ra ngoài được tin nhờ cách ăn nói đúng mực. Gặp khó thường có người bênh, vì bạn đã từng bênh họ.",
        "Thiên Tướng ở Tật Ách ít bệnh nặng nhưng hay mệt vì cả nể. Cơ thể bạn thường phản đối trước cả khi bạn dám nói lời từ chối.",
        "Thiên Tướng ở Tài Bạch tiền bạc rõ ràng, có vay có trả. Thu nhập thiên về lương, hoa hồng, phần chia chính đáng; những khoản mập mờ làm bạn mất ngủ.",
        "Thiên Tướng ở Tử Tức cho con lễ phép, biết nghĩ cho người khác. Con ngoan đến mức dễ bị bỏ quên, nên thỉnh thoảng cần hỏi con thật sự muốn gì.",
        "Thiên Tướng ở Phu Thê cần sự tôn trọng trước tình cảm. Người bạn đời đứng đắn, biết lo cho hai bên gia đình; cãi nhau cũng ít khi nói lời nặng.",
        "Thiên Tướng ở Huynh Đệ là anh em biết nhường nhau. Nhà có việc thì bàn được, và bạn hay là người cầm trịch cho cuộc bàn ấy."
    ]),
    "thien-luong": byPalace([
        "Thiên Lương thủ Mệnh, bạn già dặn hơn tuổi và hay được hỏi ý kiến. Lòng tốt của bạn là thật, chỉ có điều nó thường đi kèm một bài giảng.",
        "Thiên Lương ở Phụ Mẫu là phúc có bề trên che chở. Lời cha mẹ dạy có thể nghe cũ, nhưng nhiều năm sau bạn vẫn dùng đến.",
        "Thiên Lương vào Phúc Đức cho bạn chỗ dựa về đạo lý. Gặp chuyện xấu bạn vẫn tin rồi sẽ qua, và thường nó qua thật, có khi vào phút chót.",
        "Thiên Lương ở Điền Trạch hợp nhà cũ, đất cũ, của ông bà. Bạn quý chỗ ở có ký ức, và ít khi bán đi thứ đã gắn với gia đình.",
        "Thiên Lương ở Quan Lộc hợp giáo dục, y tế, luật, công tác xã hội, thanh tra, những việc cần lương tâm nghề. Bạn khó làm lâu ở nơi bắt mình nói khác điều mình nghĩ.",
        "Thiên Lương ở Nô Bộc có bạn lớn tuổi hoặc chín chắn. Bạn bè tìm đến khi gặp chuyện, đến mức có lúc bạn thấy mình là phòng tư vấn miễn phí.",
        "Thiên Lương ở Thiên Di ra ngoài hay gặp người đi trước nâng đỡ. Gặp nạn thường có lối thoát, nhờ từng giúp ai đó mà chính bạn đã quên.",
        "Thiên Lương ở Tật Ách là sao giải, bệnh hay gặp thầy gặp thuốc. Bạn cũng hay để ý sức khỏe của cả nhà mà quên mất phần mình.",
        "Thiên Lương ở Tài Bạch không hợp kiếm tiền kiểu chụp giật. Tiền đến từ chuyên môn và uy tín, chậm mà sạch, cho vay thì hay ngại đòi.",
        "Thiên Lương ở Tử Tức cho con hiểu chuyện sớm. Con nhìn bạn sống thế nào nhiều hơn nghe bạn dạy, nên lời nói và việc làm lệch nhau là nó nhận ra.",
        "Thiên Lương ở Phu Thê hợp người chín chắn, có khi hơn tuổi hoặc cách nghĩ già dặn. Hai người chăm nhau như bạn đồng hành, chỉ cần bớt vai thầy trò.",
        "Thiên Lương ở Huynh Đệ có người anh, người chị ra dáng cha mẹ. Được lo thì nhiều, bị khuyên cũng nhiều."
    ]),
    "that-sat": byPalace([
        "Thất Sát thủ Mệnh, bạn quyết nhanh, chịu đòn giỏi và không thích bị hối. Việc càng khó bạn càng tỉnh, còn những ngày bình yên quá lại làm bạn bứt rứt.",
        "Thất Sát ở Phụ Mẫu là tình thân có khoảng cách, hoặc bạn ra ở riêng, tự lo từ sớm. Thương cha mẹ nhưng sống gần thì dễ va nhau.",
        "Thất Sát vào Phúc Đức khiến bạn khó chịu ngồi không. Bạn quen giải tỏa bằng hành động, và ít ai biết có lúc bạn cô đơn vì tỏ ra quá cứng.",
        "Thất Sát ở Điền Trạch nhà cửa có vài phen dời đổi mạnh. Bạn tự tay làm nên chỗ ở của mình, mua cũng dứt khoát mà bỏ cũng dứt khoát.",
        "Thất Sát ở Quan Lộc hợp việc áp lực cao, nơi cần người dám quyết: khởi nghiệp, kinh doanh, kỹ thuật, quân ngũ, cứu hộ. Bạn đi lên bằng vài trận lớn hơn là từng bậc nhỏ.",
        "Thất Sát ở Nô Bộc ít bạn mà chất. Bạn thử người bằng việc khó, ai ở lại qua lần đó thì bạn coi như người nhà.",
        "Thất Sát ở Thiên Di ra ngoài có khí thế, người lạ thấy bạn hơi khó gần. Bạn hợp lập nghiệp xa nhà, càng ở chỗ lạ càng bật lên.",
        "Thất Sát ở Tật Ách là khỏe theo kiểu bất cần. Hay va quệt, làm quá sức rồi đổ một trận, nên những lần phải nằm nghỉ thường đến đột ngột.",
        "Thất Sát ở Tài Bạch tiền đến từng đợt lớn chứ ít khi rỉ rả. Bạn dám xuống tay khi thấy cửa, vì vậy có năm rất khá và cũng có năm phải làm lại.",
        "Thất Sát ở Tử Tức cho con bướng, gan và tự lập. Càng ép con càng cứng, giao việc và để con chịu kết quả thì con lớn rất nhanh.",
        "Thất Sát ở Phu Thê đến nhanh, mạnh và nhiều va chạm. Người bạn đời có cá tính; lập gia đình muộn một chút, khi cả hai đã bớt góc cạnh, thường êm hơn.",
        "Thất Sát ở Huynh Đệ là anh em ai cũng mạnh. Nhà ít người hoặc mỗi người một nơi, xa thì thương, ở gần lại dễ đụng."
    ]),
    "pha-quan": byPalace([
        "Phá Quân thủ Mệnh, bạn không chịu được sự cũ kỹ. Thấy sai là muốn đập đi làm lại, nên đời bạn có nhiều lần bắt đầu và ít khi hối tiếc.",
        "Phá Quân ở Phụ Mẫu là gia đình từng có biến động, hoặc bạn đi con đường khác hẳn mong đợi của cha mẹ. Khoảng cách ấy thường ngắn lại khi bạn đã tự đứng được.",
        "Phá Quân vào Phúc Đức khiến lòng khó yên một chỗ. Bạn cần thấy đời mình đang đi tới đâu đó, dừng lâu quá sẽ tự tìm chuyện để thay đổi.",
        "Phá Quân ở Điền Trạch hay sửa nhà, đổi nhà, bán rồi mua lại. Của cũ khó giữ nguyên, cái tự làm ra ở nửa sau cuộc đời mới bền.",
        "Phá Quân ở Quan Lộc hợp mở đường, dọn đống đổ nát, dựng cái mới. Bạn giỏi giai đoạn đầu, còn khi việc đã vào nếp thì bạn bắt đầu nhìn ra cửa sổ.",
        "Phá Quân ở Nô Bộc bạn bè đến và đi theo từng chặng. Có người giúp bạn rất lớn, cũng có người khiến bạn trả giá, nên chọn người hùn vốn phải chậm lại.",
        "Phá Quân ở Thiên Di đi xa là đổi vận. Bạn không ngại chỗ lạ, chỉ là đường đi ít khi thẳng, kế hoạch thường phải viết lại giữa chừng.",
        "Phá Quân ở Tật Ách dễ hao sức vì sống theo từng đợt cao trào. Dốc hết rồi cạn, cơ thể cần nhịp đều hơn mức bạn đang cho nó.",
        "Phá Quân ở Tài Bạch tiền vào mạnh, ra cũng mạnh. Bạn dám bỏ vốn cho cái mới, có tiền mà để yên lại thấy phí.",
        "Phá Quân ở Tử Tức cho con phá cách, không theo khuôn. Nuôi con kiểu này mệt hơn, nhưng đứa trẻ thường làm được điều bạn không nghĩ tới.",
        "Phá Quân ở Phu Thê dễ có những lần hợp tan hoặc phải làm lại từ đầu, có khi với chính người cũ. Hôn nhân bền khi hai người cho phép nhau thay đổi.",
        "Phá Quân ở Huynh Đệ là anh em khác tính, khác đường. Có thể từng xích mích lớn, sau này mỗi người yên phận rồi lại dễ nói chuyện hơn."
    ])
};

exports.EMPTY_PALACE = byPalace([
    "Mệnh không có chính tinh, nghĩa là bạn không bị đóng khung vào một mẫu tính cách. Bạn chịu ảnh hưởng của môi trường nhiều hơn người khác, ở với ai lâu thì giống người ấy một phần.",
    "Cung Phụ Mẫu để trống chính tinh: quan hệ với cha mẹ không theo một khuôn cố định, gần hay xa tùy từng giai đoạn. Bạn phải tự tìm nhiều thứ mà nhà khác có sẵn.",
    "Phúc Đức không có chính tinh nên tâm trạng bạn dễ đổi theo hoàn cảnh. Ở chỗ yên thì yên, vào chỗ rối là rối theo, vì thế chọn nơi sống và người ở cạnh rất quan trọng.",
    "Điền Trạch trống chính tinh: nhà cửa đến muộn hoặc qua vài lần thay đổi mới định. Của ông bà để lại không phải chỗ dựa chính.",
    "Quan Lộc không có chính tinh, đường nghề nghiệp vì vậy ít khi rõ từ đầu. Bạn thường đi qua vài công việc rồi mới biết mình hợp gì, và điều đó không phải là chậm.",
    "Nô Bộc trống chính tinh: bạn bè thay đổi theo từng chặng đời. Bạn thích nghi được với nhiều kiểu người, bù lại khó gọi tên ai là tri kỷ.",
    "Thiên Di không có chính tinh, ra ngoài bạn khá linh hoạt, người ta nhìn bạn mỗi nơi một kiểu. Gặp môi trường tốt thì lên rất nhanh, gặp chỗ không hợp cũng nhạt đi nhanh.",
    "Tật Ách trống chính tinh lại là điều nhẹ nhõm, vì không có khuynh hướng nào quá nặng. Sức khỏe tốt hay kém chủ yếu theo nếp sống bạn đang có.",
    "Tài Bạch không có chính tinh: tiền không đến từ một nguồn duy nhất. Có giai đoạn dư, có giai đoạn chỉ vừa đủ, và cách bạn quản lý quyết định nhiều hơn cách bạn kiếm.",
    "Tử Tức trống chính tinh: chuyện con cái ít theo dự tính, có thể muộn hoặc đến lúc bạn chưa sẵn sàng. Con chịu ảnh hưởng của nếp nhà rất mạnh.",
    "Phu Thê không có chính tinh nên bạn khó nói trước mình hợp kiểu người nào. Tình cảm định hình dần qua va chạm, và người đến sau thường khác hẳn người đến trước.",
    "Huynh Đệ trống chính tinh: anh em không quá gắn, cũng không hẳn xa. Có việc thì tìm đến nhau, bình thường mỗi người sống đời mình."
]);

exports.STAR_BORROW = {
    "tu-vi": "Tử Vi từ {opp} chiếu sang, nên tuy cung trống mà vẫn có nét tự trọng, không chịu lép vế.",
    "liem-trinh": "Liêm Trinh từ {opp} chiếu sang thêm vào sự rạch ròi, có lúc hơi gắt.",
    "thien-dong": "Thiên Đồng từ {opp} chiếu sang làm mọi chuyện mềm đi, dễ thương lượng và cũng dễ đổi ý.",
    "vu-khuc": "Vũ Khúc từ {opp} chiếu sang đem theo tính thực tế, đã làm là muốn thấy kết quả.",
    "thai-duong": "Thái Dương từ {opp} chiếu sang cho thêm hơi ấm và sự hào phóng, kèm một chút thích được công nhận.",
    "thien-co": "Thiên Cơ từ {opp} chiếu sang khiến bạn tính toán nhiều phương án trước khi chọn.",
    "thien-phu": "Thiên Phủ từ {opp} chiếu sang giữ cho mọi thứ không đi quá xa, có gì cũng chừa lại một phần.",
    "thai-am": "Thái Âm từ {opp} chiếu sang đưa vào sự tinh tế, nhiều điều cảm thấy mà không nói.",
    "tham-lang": "Tham Lang từ {opp} chiếu sang làm chỗ này thêm màu sắc, nhiều cơ hội và cũng nhiều cám dỗ.",
    "cu-mon": "Cự Môn từ {opp} chiếu sang nên lời ăn tiếng nói ở đây có sức nặng, nói khéo thì được việc, nói hớ thì mất công gỡ.",
    "thien-tuong": "Thiên Tướng từ {opp} chiếu sang cho sự đứng đắn, việc gì cũng muốn vẹn cả đôi bên.",
    "thien-luong": "Thiên Lương từ {opp} chiếu sang như có người lớn đứng sau lưng, khó thì khó nhưng hay có lối ra.",
    "that-sat": "Thất Sát từ {opp} chiếu sang thêm sự quyết liệt, đã đến lúc là làm chứ không chờ.",
    "pha-quan": "Phá Quân từ {opp} chiếu sang khiến chỗ này hay thay đổi, cái mới đến khi cái cũ còn chưa dọn xong."
};

exports.STAR_BRIGHT = {
    "tu-vi": "Tử Vi sáng nên cái uy của bạn là uy thật, người ta nghe vì phục.",
    "liem-trinh": "Liêm Trinh sáng thì sự cứng rắn trở thành bản lĩnh, ít khi quá lời.",
    "thien-dong": "Thiên Đồng sáng cho thấy sự mềm mỏng này là phúc, đi đến đâu cũng có người thương.",
    "vu-khuc": "Vũ Khúc sáng nên công sức bỏ ra thường thu lại được thành của cải thấy rõ.",
    "thai-duong": "Thái Dương sáng nên lòng nhiệt tình được đáp lại, danh tiếng lên cùng công việc.",
    "thien-co": "Thiên Cơ sáng thì cái tính toán ấy sắc bén, nhiều việc bạn đoán được trước khi nó tới.",
    "thien-phu": "Thiên Phủ sáng là kho đầy, tính cẩn thận của bạn có thành quả đi kèm.",
    "thai-am": "Thái Âm sáng nên sự nhạy cảm thành trực giác tốt, ít khi nhìn lầm người.",
    "tham-lang": "Tham Lang sáng giúp cái ham muốn có đích đến, tài lẻ cũng dùng được vào việc lớn.",
    "cu-mon": "Cự Môn sáng thì lời nói có trọng lượng, tranh luận mà người nghe vẫn nể.",
    "thien-tuong": "Thiên Tướng sáng nên sự tử tế này có lực, bạn bênh ai là bênh được.",
    "thien-luong": "Thiên Lương sáng là phúc ấm dày, trong rủi thường có may.",
    "that-sat": "Thất Sát sáng nên sự liều lĩnh có tính toán, đánh đâu ra đấy.",
    "pha-quan": "Phá Quân sáng thì phá rồi dựng được, sau mỗi lần thay đổi bạn đều khá hơn trước."
};

exports.STAR_DIM = {
    "tu-vi": "Tử Vi ở đây không được sáng, nên có lúc bạn muốn quyền mà thiếu người theo, phải tự làm nhiều hơn chỉ đạo.",
    "liem-trinh": "Liêm Trinh hãm khiến sự thẳng thắn dễ thành gay gắt, chuyện nhỏ cũng có thể đi tới chỗ phân thắng thua.",
    "thien-dong": "Thiên Đồng yếu thế nên sự dễ tính đôi khi thành buông xuôi, việc cần quyết lại cứ để đó.",
    "vu-khuc": "Vũ Khúc hãm nghĩa là làm nhiều mà giữ khó, có những năm công một đằng tiền một nẻo.",
    "thai-duong": "Thái Dương không sáng nên bạn làm ơn mà ít được nhắc tới, mệt vì cho đi nhiều hơn nhận.",
    "thien-co": "Thiên Cơ hãm thì tính nhiều mà quyết không kịp, cơ hội đi qua trong lúc còn đang cân nhắc.",
    "thien-phu": "Thiên Phủ yếu nên sự cẩn thận dễ thành lo thiếu, có rồi vẫn thấy chưa đủ.",
    "thai-am": "Thái Âm hãm khiến nỗi buồn ở lại lâu hơn bình thường, và bạn hay tự đoán ý người khác theo hướng xấu.",
    "tham-lang": "Tham Lang hãm nên dễ bị cái vui trước mắt kéo đi, việc chính phải làm bù vào ban đêm.",
    "cu-mon": "Cự Môn hãm thì thị phi nhiều hơn, có khi mình nói đúng mà vẫn mang tiếng.",
    "thien-tuong": "Thiên Tướng hãm khiến sự cả nể thành gánh nặng, bênh người mà chính mình chịu thiệt.",
    "thien-luong": "Thiên Lương yếu thế nên lời khuyên của bạn ít người nghe, còn việc người khác thì bạn vẫn cứ lo.",
    "that-sat": "Thất Sát hãm thì nóng vội thắng tính toán, vài lần vấp đau mới học được cách chờ.",
    "pha-quan": "Phá Quân hãm khiến việc đập bỏ dễ hơn việc dựng lại, có lúc bạn trắng tay rồi mới thấy mình hơi vội."
};

exports.TRANSFORM_PALACE = {
    "Hóa Lộc": byPalace([
        "Hóa Lộc ngay tại Mệnh là lộc đi theo người: bạn dễ được yêu mến, đói kém mấy cũng có người đưa tay ra.",
        "Hóa Lộc ở đây cho bạn hưởng được từ cha mẹ, không hẳn là tiền, có khi là một mối quan hệ hay một nghề.",
        "Hóa Lộc vào Phúc Đức là người biết hưởng. Của ngon vật lạ, chuyến đi vui, bạn đều có duyên gặp.",
        "Hóa Lộc ở Điền Trạch là lộc về nhà, mua bán đất đai có lời hoặc nhà càng ở càng khá.",
        "Hóa Lộc làm công việc sinh tiền thật sự, nghề chọn đúng thì thu nhập lên nhanh.",
        "Hóa Lộc ở cung bạn bè nghĩa là bạn khá lên nhờ người khác, và cũng hay chi tiền cho họ.",
        "Hóa Lộc ở ngoài đường: càng đi, càng gặp gỡ, càng có tiền. Ngồi nhà chờ thì lộc này không tới.",
        "Hóa Lộc ở Tật Ách đỡ cho sức khỏe, có bệnh cũng gặp may, chỉ hơi dễ lên cân vì ăn ngon.",
        "Hóa Lộc đóng ngay cung tiền là điều nhiều người mong, tiền đến khá tự nhiên và thường từ hơn một nguồn.",
        "Hóa Lộc ở Tử Tức cho con có lộc, nhà thường khá lên từ khi có con.",
        "Hóa Lộc ở Phu Thê là được nhờ bạn đời, cưới xong làm ăn dễ thở hơn.",
        "Hóa Lộc ở Huynh Đệ cho anh em làm ăn được và không tính toán với bạn."
    ]),
    "Hóa Quyền": byPalace([
        "Hóa Quyền tại Mệnh làm bạn cứng cỏi hơn vẻ ngoài. Đã nhận là làm tới, và rất khó chịu nếu phải xin phép từng việc.",
        "Hóa Quyền cho cha mẹ tiếng nói lớn trong đời bạn, kể cả khi bạn đã trưởng thành.",
        "Hóa Quyền vào Phúc Đức khiến bạn khắt khe với chính mình, chưa làm xong thì chưa cho phép vui.",
        "Hóa Quyền ở Điền Trạch là bạn nắm quyền quyết trong chuyện nhà cửa, và thường quyết đúng.",
        "Hóa Quyền nằm đúng cung công việc, chức vụ và trách nhiệm của bạn tăng cùng nhau, khó có cái này mà thiếu cái kia.",
        "Hóa Quyền ở Nô Bộc đưa bạn đến cạnh những người có thế lực; nhờ được, nhưng họ cũng muốn bạn theo ý họ.",
        "Hóa Quyền ở Thiên Di khiến bạn ra ngoài mạnh dạn hẳn, dám nhận việc lớn trước mặt người lạ.",
        "Hóa Quyền ở Tật Ách là kiểu cố thêm chút nữa. Sức có thật, nhưng bị dùng quá tay.",
        "Hóa Quyền cho bạn quyền quyết về tiền, hợp tự cầm vốn hơn là chờ người khác chia phần.",
        "Hóa Quyền ở Tử Tức thì con mạnh mẽ, có lúc nắm quyền cả nhà.",
        "Hóa Quyền ở Phu Thê cho người bạn đời giỏi giang và có tiếng nói, hai người cần thống nhất ai quyết việc gì.",
        "Hóa Quyền ở Huynh Đệ là có người anh em rất có bản lĩnh, giúp bạn nhưng muốn bạn nghe."
    ]),
    "Hóa Khoa": byPalace([
        "Hóa Khoa tại Mệnh cho bạn cái danh sáng sủa, học hành thi cử có duyên, gặp nạn cũng có người gỡ giúp.",
        "Hóa Khoa cho thấy cha mẹ coi trọng việc học, và tên tuổi gia đình có lúc giúp bạn mở cửa.",
        "Hóa Khoa vào Phúc Đức làm bạn thanh thản hơn nhờ hiểu biết, đọc một cuốn sách hay cũng đủ nguôi.",
        "Hóa Khoa giúp giấy tờ nhà đất sáng rõ, nhà gần trường học hoặc nơi dân trí cao thì hợp.",
        "Hóa Khoa đưa tên bạn đi trước công việc, bằng cấp và chuyên môn là thứ mở cửa thăng tiến.",
        "Hóa Khoa ở Nô Bộc cho bạn quen người có học, một lời giới thiệu của họ đáng giá hơn tiền.",
        "Hóa Khoa ở Thiên Di để lại tiếng tốt ở nơi bạn đi qua, người ta nhớ bạn như một người đàng hoàng.",
        "Hóa Khoa ở Tật Ách là sao giải, có chuyện thì gặp đúng người đúng lúc.",
        "Hóa Khoa ở Tài Bạch cho tiền từ chuyên môn, không ào ạt nhưng sạch sẽ và ổn định.",
        "Hóa Khoa ở Tử Tức thì con sáng dạ, có thành tích để cha mẹ nở mày nở mặt.",
        "Hóa Khoa ở Phu Thê đem lại người bạn đời hiểu biết, giận nhau vẫn giữ được phép lịch sự.",
        "Hóa Khoa ở Huynh Đệ là anh em có người học giỏi, làm gương hoặc chỉ đường cho bạn."
    ]),
    "Hóa Kỵ": byPalace([
        "Hóa Kỵ tại Mệnh khiến bạn hay tự làm khó mình. Người khác quên rồi bạn vẫn còn nghĩ, và ít khi thấy mình làm đủ tốt.",
        "Hóa Kỵ ở Phụ Mẫu để lại một nút thắt với cha mẹ, thường là chuyện kỳ vọng mà không bên nào nói hẳn ra.",
        "Hóa Kỵ vào Phúc Đức làm lòng khó thảnh thơi, đang vui vẫn thấp thỏm sợ có chuyện.",
        "Hóa Kỵ ở Điền Trạch hay vướng thủ tục hoặc bất đồng về nhà cửa, việc này đáng làm chậm và kỹ.",
        "Hóa Kỵ ở Quan Lộc là chỗ gai nhất của đường công việc: có năng lực nhưng hay gặp thay đổi nhân sự, hiểu lầm, việc làm rồi phải làm lại.",
        "Hóa Kỵ ở Nô Bộc nhắc bạn từng hoặc sẽ có lúc buồn vì bạn bè, phần nhiều do tiền hoặc do nói hộ nhau.",
        "Hóa Kỵ ở Thiên Di khiến việc bên ngoài hay trục trặc phút chót, đi lại và thỏa thuận nên chừa phần dự phòng.",
        "Hóa Kỵ ở Tật Ách là những mệt mỏi dai dẳng, không nặng nhưng cứ trở lại khi bạn lo nghĩ.",
        "Hóa Kỵ ở Tài Bạch làm tiền hay kẹt đúng lúc cần, hoặc kiếm được mà lo âu nhiều hơn vui.",
        "Hóa Kỵ ở Tử Tức là nỗi lo về con, thường nhiều hơn mức thực tế cần lo.",
        "Hóa Kỵ ở Phu Thê báo có những điều nghẹn lại giữa hai người, để lâu thì nặng, nói ra sớm thì nhẹ.",
        "Hóa Kỵ ở Huynh Đệ có chuyện khó nói trong nhà, hay dính tới tiền bạc hoặc cảm giác bên trọng bên khinh."
    ])
};

exports.PAIR_PALACE = [
    { names: ["Địa Không", "Địa Kiếp"], tone: "challenge", lines: byPalace([
        "{s} khiến đời bạn có những khúc rẽ không báo trước. Được mất đều nhanh, nên bạn sớm hiểu chẳng có gì là giữ được mãi.",
        "{s} làm sự giúp đỡ từ cha mẹ lúc có lúc không, có những việc bạn phải tự xoay một mình.",
        "{s} đem lại những lúc trống rỗng khó gọi tên. Cũng nhờ vậy bạn nghĩ sâu và hợp với những thứ thuộc về tinh thần.",
        "{s} cảnh báo chuyện nhà đất dễ hụt, thứ tưởng nắm chắc có thể tuột vào phút cuối.",
        "{s} làm đường công danh có lần đứt gánh, đang yên lại phải bắt đầu ở chỗ khác. Việc sáng tạo, công nghệ thì đỡ bị ảnh hưởng hơn.",
        "{s} nhắc chuyện tin nhầm người. Cho mượn tiền và hùn vốn là hai cửa hao nhất.",
        "{s} làm chuyến đi, chuyến chuyển chỗ hay có biến, kế hoạch A thường phải nhường cho kế hoạch B.",
        "{s} khiến sức khỏe lên xuống thất thường, những lúc mệt hay đến khi bạn chủ quan nhất.",
        "{s} là túi thủng: tiền vào rồi ra lúc nào không hay. Những khoản đầu tư hứa lời nhanh là chỗ mất nặng nhất.",
        "{s} làm chuyện con cái có lúc hụt hẫng, hoặc kế hoạch bạn đặt cho con không đi như ý.",
        "{s} để lại khoảng trống trong tình cảm, có người đi rồi mà mãi sau bạn mới hiểu vì sao.",
        "{s} khiến anh em khó nhờ nhau lâu dài, có giúp cũng từng lúc."
    ]) },
    { names: ["Kình Dương", "Đà La"], tone: "challenge", lines: byPalace([
        "{s} làm tính bạn có góc cạnh. Bị ép là phản ứng, còn đã giận thì giận lâu hơn mình muốn.",
        "{s} tạo va chạm với cha mẹ, nhất là những năm bạn muốn tự quyết.",
        "{s} khiến bạn khó tha cho mình, chuyện cũ như cái dằm, thỉnh thoảng lại nhói.",
        "{s} làm việc nhà đất chậm và lắm tranh cãi, ít khi suôn sẻ ngay lần đầu.",
        "{s} đưa cạnh tranh vào công việc. Bạn có đối thủ thật, có việc bị trì hoãn thật, và cũng nhờ vậy mà lì hơn người.",
        "{s} cho thấy trong đám bạn có người ganh ngầm hoặc hứa rồi để đó.",
        "{s} khiến ra ngoài dễ đụng chạm, đi đường và lời ăn tiếng nói đều cần chậm một nhịp.",
        "{s} hay để lại dấu vết nhỏ: va quệt, đau mỏi, chỗ đau cũ gặp trời trở là nhắc.",
        "{s} làm đồng tiền phải giành mới có, và hay bị chậm trả.",
        "{s} khiến cha mẹ con cái dễ gắt nhau, thương mà nói câu nào cũng thành trách.",
        "{s} là những trận cãi nhau không ai chịu nhường, hoặc im lặng kéo cả tuần.",
        "{s} làm anh em khắc khẩu, bàn chuyện chung là dễ to tiếng."
    ]) },
    { names: ["Hỏa Tinh", "Linh Tinh"], tone: "challenge", lines: byPalace([
        "{s} cho bạn cái nóng bên trong. Có người thấy ngay, có người chỉ biết khi nó đã bùng.",
        "{s} làm không khí với cha mẹ lúc ấm lúc gắt, chuyện nhỏ cũng bốc lên nhanh.",
        "{s} khiến tâm trạng chuyển rất nhanh, sáng hăng hái mà tối đã muốn bỏ hết.",
        "{s} ở Điền Trạch nhắc chuyện điện, lửa, đồ đạc hư hỏng bất ngờ, và những lần chuyển nhà gấp.",
        "{s} đẩy công việc thành từng đợt cháy hạn, bạn làm được nhưng cái giá là kiệt sức sau đó.",
        "{s} làm quan hệ bạn bè nóng lạnh thất thường, thân nhanh mà cạch mặt cũng nhanh.",
        "{s} khiến ra ngoài dễ nóng nảy, một câu khó nghe là đủ hỏng cả buổi.",
        "{s} hay gây những cơn mệt, sốt, viêm đến nhanh đi nhanh, nhất là khi thiếu ngủ.",
        "{s} làm bạn tiêu tiền theo cơn, mua lúc bực hoặc lúc vui đều khó dừng.",
        "{s} cho con hiếu động, nóng tính, dỗ thì được chứ dọa thì càng hăng.",
        "{s} làm tình yêu bùng lên rất nhanh và cũng hay cháy sém vì một phút nóng giận.",
        "{s} khiến anh em dễ cáu với nhau rồi lại thôi, chỉ sợ câu nói lúc nóng."
    ]) },
    { names: ["Tả Phù", "Hữu Bật"], tone: "support", lines: byPalace([
        "{s} bên cạnh nên bạn hiếm khi phải làm một mình, có việc là tự nhiên có người ghé vai.",
        "{s} cho cha mẹ hoặc họ hàng đứng sau đỡ bạn, có khi họ giúp mà không kể.",
        "{s} giúp bạn lúc xuống tinh thần vẫn có người để gọi.",
        "{s} làm chuyện nhà cửa có người góp tay, từ góp vốn đến trông nom.",
        "{s} cho bạn cộng sự tốt, làm nhóm hơn hẳn làm lẻ.",
        "{s} đóng ở Nô Bộc là đúng chỗ nhất: bạn bè giúp thật, giúp cả khi không có lợi gì.",
        "{s} khiến đi đâu cũng có người dẫn đường, chỗ lạ thành quen rất nhanh.",
        "{s} đỡ cho lúc đau ốm, luôn có người chăm và đưa đi khám.",
        "{s} giúp tiền bạc có người mách nước, lúc kẹt xoay được.",
        "{s} khiến việc nuôi con có nhiều tay đỡ, con cũng dễ được người ngoài quý.",
        "{s} làm hai người biết đỡ việc cho nhau; mặt khác, người ngoài góp ý vào chuyện của hai bạn hơi nhiều.",
        "{s} cho anh em biết đùm bọc, một người có chuyện là cả nhà xúm vào."
    ]) },
    { names: ["Thiên Khôi", "Thiên Việt"], tone: "support", lines: byPalace([
        "{s} là quý nhân đi cùng Mệnh. Ở những khúc khó nhất thường có một người lớn hơn, giỏi hơn chìa tay ra.",
        "{s} cho cha mẹ hoặc thầy cô là người mở đường đầu tiên của bạn.",
        "{s} khiến bạn hay gặp đúng cuốn sách, đúng người thầy vào lúc cần.",
        "{s} giúp mua nhà gặp mối tốt, có người đáng tin chỉ chỗ.",
        "{s} cho bạn được cấp trên để mắt, đề bạt đến từ việc có người nhắc tên bạn.",
        "{s} đưa vào danh bạ của bạn vài người có tầm, giữ quan hệ tử tế là đủ.",
        "{s} làm ra ngoài hay gặp quý nhân, đôi khi chỉ là người ngồi cạnh trên một chuyến đi.",
        "{s} giúp có bệnh thì gặp thầy giỏi.",
        "{s} đem đến cơ hội kiếm tiền qua người giới thiệu, ít phải tự đi gõ cửa.",
        "{s} cho con được thầy cô quý, học hành có người dìu.",
        "{s} khiến duyên thường đến qua mai mối, bạn bè hoặc người lớn giới thiệu.",
        "{s} là trong anh em có người làm nên, kéo được bạn lên cùng."
    ]) },
    { names: ["Văn Xương", "Văn Khúc"], tone: "support", lines: byPalace([
        "{s} cho bạn khiếu chữ nghĩa, nói viết có duyên, học cái gì cũng vào.",
        "{s} là nếp nhà quý sự học, bạn được khuyến khích đọc và nói lên ý mình.",
        "{s} khiến bạn tìm thấy sự yên lòng trong âm nhạc, sách vở hoặc một môn nghệ thuật.",
        "{s} làm nhà cửa có gu, thế nào cũng có một góc sách hoặc vài món đồ đẹp.",
        "{s} hợp nghề dùng chữ, dùng lời, dùng giấy tờ. Một bản trình bày tốt có thể thay đổi vị trí của bạn.",
        "{s} đưa đến những người bạn hay chữ, nói chuyện mãi không hết.",
        "{s} giúp bạn ra ngoài ăn nói lưu loát, dễ ghi điểm khi phỏng vấn hoặc thuyết trình.",
        "{s} cho thấy bạn nhạy cảm, đầu óc mệt trước chân tay.",
        "{s} đưa tiền đến từ kiến thức, hợp đồng, bản quyền, dạy học.",
        "{s} cho con sáng, có năng khiếu ngôn ngữ hoặc nghệ thuật.",
        "{s} làm tình cảm có chữ nghĩa, thư từ, những câu nói nhớ lâu.",
        "{s} là anh em có học, nói chuyện hợp."
    ]) }
];

exports.STAR_CLAUSE = {
    "Lộc Tồn": "giữ phần lộc chắc, đến chậm nhưng ở lại",
    "Tả Phù": "đưa người tới giúp",
    "Hữu Bật": "cho thêm một người đỡ việc",
    "Văn Xương": "giúp giấy tờ, học hành sáng sủa",
    "Văn Khúc": "cho lời nói có duyên",
    "Thiên Khôi": "mang tới quý nhân lớn tuổi",
    "Thiên Việt": "cho gặp quý nhân đúng lúc",
    "Thiên Mã": "thúc phải đi, phải đổi chỗ",
    "Quốc Ấn": "đem lại sự tin cậy và danh phận chính thức",
    "Đào Hoa": "tăng duyên và sức hút",
    "Hồng Loan": "đánh thức chuyện tình cảm, cưới hỏi",
    "Thiên Hỷ": "báo tin vui",
    "Thiên Giải": "gỡ bớt việc rắc rối",
    "Địa Giải": "làm nhẹ những chuyện nặng nề",
    "Giải Thần": "mở đường hòa giải",
    "Ân Quang": "cho ơn nghĩa được đáp lại",
    "Thiên Quý": "đem tới người quý mến mà giúp",
    "Thiên Thọ": "cho sức bền và sự điềm đạm",
    "Thiên Phúc": "để lại phúc đỡ lúc khó",
    "Thiên Quan": "cho người có chức trách đỡ lời",
    "Thiên Đức": "giữ mọi chuyện trong lẽ phải",
    "Nguyệt Đức": "làm dịu những lúc căng",
    "Bát Tọa": "giữ được chỗ ngồi vững",
    "Tam Thai": "giúp lên dần từng bậc",
    "Thai Phụ": "giúp giấy tờ, bằng cấp trọn vẹn",
    "Phong Cáo": "đem lại lời khen và sự công nhận",
    "Long Trì": "thêm vẻ sang và sự nể trọng",
    "Phượng Các": "thêm nét đẹp và khiếu thẩm mỹ",
    "Hoa Cái": "cho gu riêng và chút kiêu hãnh",
    "Đường Phù": "làm mọi thứ đường hoàng, có nền nếp",
    "Thiên Tài": "cho tài ứng biến",
    "Thiên Trù": "thêm lộc ăn uống",
    "Thiên Y": "giúp chăm sóc và hồi phục",
    "Lưu Niên Văn Tinh": "khơi chuyện học và viết lách",
    "Đẩu Quân": "khiến việc gì cũng phải kỹ càng, chắc chắn",
    "Kình Dương": "gây va chạm trực diện",
    "Đà La": "kéo mọi việc chậm lại",
    "Địa Không": "làm hụt điều đang tính",
    "Địa Kiếp": "gây hao tổn bất ngờ",
    "Hỏa Tinh": "châm vào chỗ nóng nảy",
    "Linh Tinh": "để cơn bực âm ỉ bên trong",
    "Thiên Hình": "đòi kỷ luật và đúng luật lệ",
    "Thiên Khốc": "gợi chuyện buồn cũ",
    "Thiên Hư": "gây cảm giác lo hão, được rồi vẫn thấy thiếu",
    "Cô Thần": "khiến bạn hay thu mình",
    "Quả Tú": "khiến bạn giữa đông người vẫn thấy lẻ",
    "Kiếp Sát": "đưa tới việc gấp không kịp trở tay",
    "Phá Toái": "gây hao vặt, đổ vỡ nhỏ",
    "Thiên Không": "khiến việc sắp xong lại đổi",
    "Lưu Hà": "cuốn vào những chuyện trôi nổi khó giữ",
    "Thiên La": "tạo cảm giác bị vây, muốn bung ra mà chưa được",
    "Địa Võng": "níu lại bởi trách nhiệm cũ",
    "Thiên Riêu": "làm lòng dễ xao động, đa nghi",
    "Thiên Sứ": "để lại việc tồn phải dọn",
    "Thiên Thương": "gây mệt vì chuyện của người khác",
    "Hóa Lộc": "mở đường cho tiền bạc và cơ hội",
    "Hóa Quyền": "trao thêm quyền và thêm việc",
    "Hóa Khoa": "cho tiếng tốt và người gỡ rối",
    "Hóa Kỵ": "gây vướng mắc, nói một đằng người ta hiểu một nẻo",
    "Thái Tuế": "khiến lời nói và giấy tờ phải cẩn thận hơn",
    "Tang Môn": "dễ đem lại chuyện buồn lo trong nhà",
    "Bạch Hổ": "gây căng thẳng, tranh chấp",
    "Nguyệt": "đánh dấu nơi việc của tháng tụ về",
    "Nhật": "đánh dấu nơi việc của ngày tụ về",
    "Thời": "đánh dấu nơi việc của giờ này tụ về"
};

exports.PORTRAIT = {
    "tu-vi": "Bạn là người có trục riêng. Trong một nhóm, dù không ai bầu, người ta vẫn quay sang nhìn bạn khi cần quyết. Bạn thích điều đó hơn bạn thừa nhận, và cũng mệt vì điều đó hơn bạn thừa nhận.",
    "liem-trinh": "Bạn sống có nguyên tắc và không giấu chuyện đó. Người hợp thì quý sự thẳng thắn, người không hợp thì thấy bạn khó. Sau vẻ cứng ấy là một người rất để tâm chuyện mình có bị đối xử công bằng không.",
    "thien-dong": "Bạn là người dễ thương theo đúng nghĩa: ở gần thấy nhẹ. Bạn biết lùi, biết làm hòa, biết tìm niềm vui trong ngày thường. Cái khó là khi bạn bực thật thì ít ai nhận ra, vì bạn vẫn cười.",
    "vu-khuc": "Bạn tin vào việc làm hơn lời nói. Hứa ít, giữ lời nhiều, và đánh giá người khác cũng theo cách ấy. Người ở cạnh lâu mới biết bạn sống tình cảm, vì bạn thể hiện bằng cách lo cho họ chứ ít khi nói.",
    "thai-duong": "Bạn sống hướng ra ngoài và cho đi khá tự nhiên. Ai nhờ cũng khó từ chối, thấy chuyện bất bình thì lên tiếng. Bạn cần được ghi nhận, và chẳng có gì phải ngại khi thừa nhận điều đó.",
    "thien-co": "Bạn là người nghĩ nhiều, nghĩ nhanh và nghĩ trước. Trong khi người khác còn hỏi chuyện gì xảy ra, bạn đã có ba phương án. Phương án nào cũng có lý, nên cái khó nhất của bạn là chọn.",
    "thien-phu": "Bạn cho người ta cảm giác yên tâm. Việc giao cho bạn thì không phải nhắc, tiền gửi bạn thì không phải đếm. Bạn không thích mạo hiểm, và thường đúng, trừ vài lần đáng ra nên bước sớm hơn.",
    "thai-am": "Bạn để ý những điều người khác bỏ qua: một thoáng đổi giọng, một ánh mắt. Bạn ít nói ra mình thấy gì, chỉ lặng lẽ điều chỉnh. Vì vậy ai cũng thấy bạn dịu, còn bạn thì nhiều hôm mệt mà không kể.",
    "tham-lang": "Bạn có sức sống và có duyên. Chỗ có bạn thường vui hơn chỗ không có bạn. Bạn tò mò với gần như mọi thứ, và lần nào bắt đầu cũng hào hứng thật, dù không phải lần nào cũng đi tới cùng.",
    "cu-mon": "Bạn có con mắt nhìn ra chỗ chưa ổn. Nghe ai nói xong, trong đầu bạn tự động có câu hỏi thứ hai. Đó là tài, và cũng là lý do người mới quen hay nghĩ bạn khó tính.",
    "thien-tuong": "Bạn là người tử tế có chừng mực. Ăn mặc, lời nói, cách làm việc đều muốn cho tươm tất. Người ta tìm đến bạn khi cần một người công bằng, và bạn ít khi kể rằng đứng giữa thật ra rất mệt.",
    "thien-luong": "Bạn có vẻ chín chắn của người từng trải, kể cả khi còn trẻ. Bạn lo cho người khác theo bản năng và khó làm ngơ trước chuyện sai. Có điều bạn cũng hay mang chuyện của họ về nghĩ tiếp.",
    "that-sat": "Bạn là người của những lúc khó. Khi mọi người hoảng thì bạn bình tĩnh, việc cần quyết thì bạn quyết. Đổi lại, bạn không giỏi chờ, không giỏi vòng vo, và ít khi nói rằng mình cũng cần được đỡ.",
    "pha-quan": "Bạn không sợ bắt đầu lại, thậm chí thích thế. Cái gì đã hết hợp thì bạn bỏ, kể cả khi người khác tiếc hộ. Đời bạn vì vậy nhiều chương, mỗi chương gần như một người khác."
};

exports.EMPTY_PORTRAIT = "Bạn khó gói trong một câu. Với người này bạn sôi nổi, với người kia bạn trầm, và cả hai đều thật. Bạn học nhanh từ những người ở quanh mình, nên chọn ở cạnh ai chính là chọn mình sẽ thành người thế nào.";

exports.STRESS = {
    "tu-vi": "Lúc bị dồn, bạn thu quyền về tay mình và tự làm hết. Việc vẫn xong, nhưng người xung quanh thấy mình thừa.",
    "liem-trinh": "Lúc bị dồn, bạn trở nên lạnh và rất chính xác. Bạn nói đúng chỗ đau của người khác, rồi về nhà lại nghĩ mãi về câu đó.",
    "thien-dong": "Lúc bị dồn, phản xạ đầu tiên của bạn là tránh đi cho qua chuyện. Chỉ khi không tránh được nữa bạn mới ngồi xuống giải quyết, và thường giải quyết khá ổn.",
    "vu-khuc": "Lúc bị dồn, bạn vùi vào việc. Bận rộn giúp bạn khỏi phải nói mình đang buồn, còn người thân thì chỉ thấy bạn đi sớm về muộn.",
    "thai-duong": "Lúc bị dồn, bạn càng tỏ ra ổn và càng lo cho người khác. Đến khi kiệt thì nổi nóng một lần, làm ai cũng bất ngờ.",
    "thien-co": "Lúc bị dồn, bạn nghĩ vòng quanh. Mỗi phương án lại mở ra một nỗi lo mới, và thứ kéo bạn ra thường là một hạn chót.",
    "thien-phu": "Lúc bị dồn, bạn co lại, giữ chắc những gì đang có và không quyết gì thêm. Cách đó an toàn, nhưng có việc càng để càng đắt.",
    "thai-am": "Lúc bị dồn, bạn im. Trong đầu thì đã nói cả một cuộc đối thoại dài, chỉ có người kia là không được nghe.",
    "tham-lang": "Lúc bị dồn, bạn tìm chỗ vui để quên. Vài hôm thì tốt, lâu hơn thì chuyện cũ vẫn nằm nguyên đó chờ.",
    "cu-mon": "Lúc bị dồn, lời của bạn sắc hẳn lên. Bạn thắng lý, nhưng cái bạn thật sự muốn là được hiểu thì lại xa thêm.",
    "thien-tuong": "Lúc bị dồn, bạn cố làm vừa lòng tất cả. Đến khi không thể, bạn chọn cách tự nhận phần thiệt rồi buồn một mình.",
    "thien-luong": "Lúc bị dồn, bạn quay sang phân tích đúng sai. Lý lẽ giúp bạn đứng vững, có điều người bên cạnh lúc ấy có khi chỉ cần một cái ôm.",
    "that-sat": "Lúc bị dồn, bạn đánh thẳng. Nhiều lần nhờ vậy mà thoát, cũng vài lần cắt luôn cả những thứ đáng giữ.",
    "pha-quan": "Lúc bị dồn, bạn muốn bỏ hết để làm lại. Có khi đó là quyết định đúng nhất đời, có khi chỉ cần ngủ một giấc là thấy chưa đến mức ấy."
};

exports.EMPTY_STRESS = "Lúc bị dồn, bạn hay hỏi ý nhiều người và càng hỏi càng rối, vì ai nói cũng có phần đúng. Khi được ở yên một mình vài hôm, bạn thường tự biết phải làm gì.";

exports.BODY = {
    "Mệnh": "Mệnh và Thân ở cùng một cung nên trong ngoài của bạn khá thống nhất. Bạn nghĩ sao sống vậy, trước sau ít đổi. Ưu điểm rõ mà nhược điểm cũng rõ, và những bài học lớn thường lặp lại cho tới khi bạn chịu sửa đúng chỗ.",
    "Phúc Đức": "Thân đóng ở Phúc Đức: càng có tuổi, bạn càng sống theo điều làm mình yên lòng. Tiền và chức nhìn cũng thích, nhưng cái giữ bạn lại sau cùng là gia đình, gốc rễ và cảm giác sống không hổ thẹn.",
    "Quan Lộc": "Thân đóng ở Quan Lộc: từ khoảng ngoài ba mươi, công việc trở thành nơi bạn định nghĩa mình. Bạn khó vui nếu nghề nghiệp đứng yên, và người thân sẽ phải quen với việc đầu bạn luôn để một phần ở chỗ làm.",
    "Thiên Di": "Thân đóng ở Thiên Di: đời bạn mở ra nhờ đi. Ở nhà lâu thì bí, ra ngoài gặp người gặp việc là sáng ra. Nửa sau cuộc đời, bạn chịu ảnh hưởng của nơi mình đến nhiều hơn nơi mình sinh.",
    "Tài Bạch": "Thân đóng ở Tài Bạch: về sau, chuyện tiền chiếm một chỗ lớn trong các quyết định của bạn. Chưa hẳn vì tham, mà vì bạn thấy có tiền thì mới có quyền chọn. Bạn yên tâm về đời mình khi yên tâm về túi tiền.",
    "Phu Thê": "Thân đóng ở Phu Thê: người bạn đời ảnh hưởng tới bạn nhiều hơn bạn tưởng. Lấy đúng người, bạn khá lên trông thấy; ở với người không hợp, mọi mặt khác cũng ì theo. Nửa sau cuộc đời xoay quanh chuyện hai người."
};

exports.BUREAU = {
    "same": "Mệnh và Cục cùng hành, bạn với hoàn cảnh của mình khá hợp nhau. Bạn ít có cảm giác sinh nhầm chỗ, việc gì tới thì xử lý việc ấy.",
    "source-generates-target": "Mệnh sinh Cục, nghĩa là bạn cho đời nhiều hơn đời cho bạn. Làm gì cũng phải bỏ công trước, thành quả tới sau, và thường tới tay người khác một phần.",
    "target-generates-source": "Cục sinh Mệnh, hoàn cảnh đứng về phía bạn. Những lúc tưởng hết đường lại có một cửa mở, và bạn nên biết đó là may chứ không chỉ do mình giỏi.",
    "source-controls-target": "Mệnh khắc Cục, bạn phải vật lộn với hoàn cảnh nhưng là người thắng thế. Những gì có được đều do tự tay làm, nên bạn cũng khó thông cảm với người hay than.",
    "target-controls-source": "Cục khắc Mệnh, hoàn cảnh hay làm khó bạn. Nửa đầu cuộc đời vất vả hơn bạn bè cùng tuổi, đổi lại bạn chịu đòn tốt và ít khi bị chuyện nhỏ quật ngã.",
    "neutral": "Mệnh và Cục không sinh cũng không khắc nhau rõ, hoàn cảnh ít đẩy mà cũng ít cản. Đi nhanh hay chậm phần lớn do bạn."
};

exports.BEST = byPalace([
    "Chỗ thuận nhất của lá số nằm ngay ở chính bạn. Tính cách và khả năng tự xoay là vốn lớn nhất, đặt ở đâu cũng dùng được.",
    "Chỗ thuận nhất là cung Phụ Mẫu. Bạn có người đi trước đỡ lưng, và lời dạy từ nhà là thứ dùng được cả đời.",
    "Chỗ thuận nhất là cung Phúc Đức. Phúc nhà dày và nội tâm bền, nên bạn ngã được mà cũng đứng dậy được.",
    "Chỗ thuận nhất là cung Điền Trạch. Nhà cửa, tài sản lâu dài là nơi công sức của bạn đọng lại rõ nhất.",
    "Chỗ thuận nhất là cung Quan Lộc. Công việc là nơi bạn sáng nhất, đầu tư vào nghề gần như không phí.",
    "Chỗ thuận nhất là cung Nô Bộc. Bạn hơn người ở chỗ có người: bạn bè, cộng sự là của để dành thật sự.",
    "Chỗ thuận nhất là cung Thiên Di. Bạn hợp đi ra ngoài, vận may thường chờ ở nơi lạ hơn là nơi quen.",
    "Chỗ thuận nhất là cung Tật Ách. Có sức, hồi phục tốt là cái nền mà nhiều người phải ghen.",
    "Chỗ thuận nhất là cung Tài Bạch. Bạn có duyên với tiền, lúc túng cũng không túng lâu.",
    "Chỗ thuận nhất là cung Tử Tức. Con cái, học trò hoặc những thứ bạn tự tay gây dựng sẽ là niềm vui bền nhất.",
    "Chỗ thuận nhất là cung Phu Thê. Bạn có duyên gặp người biết sống cùng, và hai người đi với nhau thì khá hơn đi một mình.",
    "Chỗ thuận nhất là cung Huynh Đệ. Anh em ruột thịt hoặc người thân như ruột thịt là chỗ dựa thật khi có chuyện."
]);

exports.WORST = byPalace([
    "Chỗ phải để tâm nhất lại là chính mình. Phần lớn cái khó trong đời bạn bắt đầu từ việc bạn đòi hỏi ở mình quá nhiều hoặc phản ứng quá nhanh.",
    "Chỗ phải để tâm nhất là cung Phụ Mẫu. Có những điều với cha mẹ mà bạn hiểu bằng lý trí rồi nhưng lòng vẫn chưa xong.",
    "Chỗ phải để tâm nhất là cung Phúc Đức. Bạn lo nhiều hơn mức cần, và khó cho phép mình được nghỉ.",
    "Chỗ phải để tâm nhất là cung Điền Trạch. Nhà cửa, giấy tờ là việc sẽ lấy của bạn nhiều công sức hơn dự tính.",
    "Chỗ phải để tâm nhất là cung Quan Lộc. Đường nghề có những đoạn gãy khúc, năng lực có mà thời điểm chưa chiều.",
    "Chỗ phải để tâm nhất là cung Nô Bộc. Bạn tốt với bạn bè, nhưng những lần thiệt lớn cũng thường từ đó mà ra.",
    "Chỗ phải để tâm nhất là cung Thiên Di. Ra ngoài bạn hay gặp trục trặc và phải chứng minh mình nhiều lần hơn người khác.",
    "Chỗ phải để tâm nhất là cung Tật Ách. Bạn dễ dùng sức khỏe để trả cho những việc khác, đến lúc cơ thể đòi lại thì đòi một lần khá nặng.",
    "Chỗ phải để tâm nhất là cung Tài Bạch. Kiếm được là một chuyện, giữ được mới là bài khó của bạn.",
    "Chỗ phải để tâm nhất là cung Tử Tức. Chuyện con cái, hoặc những dự án bạn coi như con, cần nhiều kiên nhẫn hơn bạn nghĩ.",
    "Chỗ phải để tâm nhất là cung Phu Thê. Tình cảm là nơi bạn học nhiều nhất, và phần lớn học bằng cách vấp.",
    "Chỗ phải để tâm nhất là cung Huynh Đệ. Chuyện anh em có chỗ khó nói, để lâu thành thói quen tránh nhau."
]);

exports.JOB = {
    "tu-vi": "việc có quyền quyết định", "liem-trinh": "nơi kỷ luật rõ, cạnh tranh sòng phẳng", "thien-dong": "việc gần gũi con người, có đổi mới", "vu-khuc": "việc gắn với con số và kết quả", "thai-duong": "việc đứng trước đông người", "thien-co": "việc cần suy tính và kỹ thuật", "thien-phu": "vị trí quản lý, giữ của, giữ sổ", "thai-am": "việc tỉ mỉ, thẩm mỹ hoặc chăm sóc", "tham-lang": "việc giao thiệp, buôn bán, sáng tạo", "cu-mon": "nghề dùng lời nói và lý lẽ", "thien-tuong": "vai trò điều phối, trợ lực", "thien-luong": "nghề cần uy tín và lương tâm", "that-sat": "việc khó, áp lực cao, phải dám quyết", "pha-quan": "việc khai phá, làm mới"
};
exports.MONEY = {
    "tu-vi": "tiền đi theo vị thế", "liem-trinh": "tiền đến từ cạnh tranh", "thien-dong": "tiền đến nhẹ nhàng, tiêu cũng nhẹ tay", "vu-khuc": "tiền làm ra bằng công sức và giữ khá chắc", "thai-duong": "kiếm được và rộng tay với người khác", "thien-co": "tiền lên xuống theo ý tưởng, theo dự án", "thien-phu": "giỏi giữ hơn giỏi kiếm", "thai-am": "tiền tích lặng lẽ mà đều", "tham-lang": "nhiều cửa kiếm, nhiều cửa tiêu", "cu-mon": "tiền từ kiến thức và lời nói", "thien-tuong": "tiền bạc rõ ràng, có vay có trả", "thien-luong": "tiền đến chậm, từ chuyên môn", "that-sat": "tiền đến từng đợt lớn", "pha-quan": "tiền vào mạnh ra mạnh"
};
exports.LOVE = {
    "tu-vi": "cần được nể trọng", "liem-trinh": "yêu nồng nhưng rạch ròi", "thien-dong": "thích êm ấm, ngại cãi vã", "vu-khuc": "thương bằng trách nhiệm, ít lời", "thai-duong": "cho đi nhiều và mong được thấy", "thien-co": "cần người nói chuyện hợp", "thien-phu": "tìm sự ổn định, no đủ", "thai-am": "sâu và kín, mong được hiểu ngầm", "tham-lang": "mê sự mới mẻ và sức hút", "cu-mon": "hay lý sự với người mình thương", "thien-tuong": "trọng nghĩa, giữ thể diện cho nhau", "thien-luong": "hợp người chín chắn", "that-sat": "đến nhanh, va chạm nhiều", "pha-quan": "nhiều thay đổi, có lần phải làm lại"
};
exports.BODYSTYLE = {
    "tu-vi": "hao vì gánh vác", "liem-trinh": "hao vì nén giận", "thien-dong": "khỏe hay yếu theo tâm trạng", "vu-khuc": "quen chịu đựng, ít kêu", "thai-duong": "hay làm quá giờ", "thien-co": "mệt vì nghĩ", "thien-phu": "nền tốt nhưng ít vận động", "thai-am": "nhạy với giấc ngủ và cảm xúc", "tham-lang": "vui quá đà là mệt", "cu-mon": "yếu ở chuyện ăn uống", "thien-tuong": "mệt vì cả nể", "thien-luong": "hay gặp may khi ốm đau", "that-sat": "khỏe nhưng liều", "pha-quan": "sống theo từng đợt dốc sức"
};

exports.TOPIC = {
    career: {
        "tu-vi": "Trong công việc, bạn cần một mảnh đất của riêng mình, dù nhỏ. Tử Vi không hợp ngồi chờ phân công; được giao một mảng trọn vẹn thì bạn làm như làm cho nhà mình.",
        "liem-trinh": "Trong công việc, bạn giỏi giữ chuẩn. Liêm Trinh cho bạn sự gan lì để đi qua những vị trí khó, miễn là nơi đó thưởng phạt đúng người.",
        "thien-dong": "Trong công việc, bạn cần thấy vui thì mới giỏi. Thiên Đồng hợp dịch vụ, giáo dục, sáng tạo nội dung, những việc mà sự dễ gần của bạn tạo ra giá trị thật.",
        "vu-khuc": "Trong công việc, bạn là người chốt được việc. Vũ Khúc hợp tài chính, kỹ thuật, sản xuất, kinh doanh; nói chuyện bằng số liệu bạn thoải mái hơn nói chuyện bằng cảm xúc.",
        "thai-duong": "Trong công việc, bạn hợp vị trí có người nhìn vào. Thái Dương hợp nghề truyền cảm hứng, dẫn dắt, phục vụ cộng đồng; làm trong bóng tối lâu quá bạn sẽ héo.",
        "thien-co": "Trong công việc, bạn là người nghĩ ra cách. Thiên Cơ hợp vai trò lên kế hoạch, cải tiến quy trình, tham mưu; phần đứng ra ép người khác làm thì nên có người khác lo.",
        "thien-phu": "Trong công việc, người ta giữ bạn lại vì sự chắc chắn. Thiên Phủ hợp quản trị, vận hành, tài chính; tổ chức càng lớn, sự kỹ tính của bạn càng có giá.",
        "thai-am": "Trong công việc, bạn mạnh ở chất lượng và sự tinh tế. Thái Âm hợp thiết kế, chăm sóc, kế toán, nghiên cứu, bất động sản; chỗ yếu là ngại nói về thành quả của mình.",
        "tham-lang": "Trong công việc, bạn bán được cả ý tưởng lẫn chính mình. Tham Lang hợp kinh doanh, sự kiện, truyền thông, nghệ thuật; một nghề có nhiều gương mặt mới giữ chân bạn lâu nhất.",
        "cu-mon": "Trong công việc, lời nói là công cụ kiếm sống của bạn. Cự Môn hợp đứng lớp, tư vấn, luật, ngoại ngữ, phân tích; bạn càng chuyên sâu thì lời càng được nghe.",
        "thien-tuong": "Trong công việc, bạn là người giữ cho guồng máy chạy êm. Thiên Tướng hợp nhân sự, hành chính, pháp lý, đối ngoại; sếp nào có bạn cũng nhẹ đầu, chỉ cần họ nhớ nói ra.",
        "thien-luong": "Trong công việc, bạn cần thấy việc mình làm là đúng. Thiên Lương hợp dạy học, y dược, tư vấn, công quyền; lương cao mà trái lương tâm thì bạn cũng khó ở lâu.",
        "that-sat": "Trong công việc, bạn sinh ra cho những dự án khó. Thất Sát hợp nơi trao quyền nhanh và đánh giá bằng kết quả; họp nhiều, trình ký nhiều sẽ mài mòn bạn.",
        "pha-quan": "Trong công việc, bạn là người đi mở. Phá Quân hợp dựng chi nhánh mới, cải tổ, khởi nghiệp, thi công; đường nghề vì vậy ngoằn ngoèo nhưng kể lại rất hay."
    },
    money: {
        "tu-vi": "Tiền của bạn lớn theo vai trò. Khi còn nhỏ chức nhỏ quyền thì chỉ đủ dùng, đến lúc có vị trí rồi thu nhập nhảy một bậc rõ rệt.",
        "liem-trinh": "Bạn kiếm tiền trong môi trường nhiều cạnh tranh, có lúc thắng đậm. Liêm Trinh kỵ nhất tiền không minh bạch, dính vào là phiền dài.",
        "thien-dong": "Bạn không bị tiền ám, đó là phúc và cũng là lỗ hổng. Thiên Đồng cho tiền tự đến tự đi, về trung niên mới thật sự để dành được.",
        "vu-khuc": "Bạn có tay làm ra tiền và có gan giữ tiền. Vũ Khúc đi đường dài: tích từng khoản, đầu tư vào thứ mình hiểu, ít bị đám đông kéo.",
        "thai-duong": "Bạn kiếm tiền công khai và tiêu cũng công khai. Thái Dương hay trả tiền cho cả bàn, nên thu nhập khá mà cuối năm nhìn lại chưa thấy dày.",
        "thien-co": "Bạn kiếm tiền bằng đầu óc, và tiền cũng thay đổi nhanh như đầu óc bạn. Thiên Cơ hợp nhiều nguồn nhỏ hơn một nguồn lớn; đổi hướng đầu tư liên tục là chỗ mất phí nhiều nhất.",
        "thien-phu": "Bạn là người mà gia đình yên tâm giao tay hòm chìa khóa. Thiên Phủ cho của tích lũy dày dần, năm nào cũng nhích lên một chút.",
        "thai-am": "Bạn giàu ngầm. Thái Âm hợp tích sản, nhà đất, tiền gửi, thứ gì lớn chậm mà không cần canh hằng ngày.",
        "tham-lang": "Bạn nhìn đâu cũng thấy cơ hội, và vài cơ hội trong đó là thật. Tham Lang phát mạnh khi biết chọn một cửa để đi sâu, thay vì mỗi nơi thử một ít.",
        "cu-mon": "Bạn bán hiểu biết của mình lấy tiền. Cự Môn cho thu nhập tăng theo độ sâu nghề nghiệp, và những rắc rối tiền bạc thường bắt đầu từ một câu hứa miệng.",
        "thien-tuong": "Bạn hợp đồng tiền có danh nghĩa rõ ràng: lương, thưởng, phần góp. Thiên Tướng ít khi giàu xổi, bù lại ngủ ngon.",
        "thien-luong": "Bạn không coi tiền là đích, nên tiền tới chậm hơn người khác. Thiên Lương bền về lâu dài, chỉ là hay giúp người rồi ngại nhắc nợ.",
        "that-sat": "Bạn kiếm tiền theo kiểu đánh trận. Thất Sát có năm bằng ba năm người khác, cũng có năm chỉ lo gỡ lại.",
        "pha-quan": "Bạn xem tiền là vật để tạo ra cái mới. Phá Quân dám đầu tư lớn, nên trong đời thế nào cũng có một lần đi xuống rồi làm lại, và lần sau thường khôn hơn."
    },
    love: {
        "tu-vi": "Trong tình cảm, bạn bị hút bởi người có khí chất. Tử Vi đòi sự tôn trọng ngang tầm; bị coi nhẹ trước mặt người khác là điều rất khó bỏ qua.",
        "liem-trinh": "Trong tình cảm, bạn yêu hết mình và cũng ghi nhớ hết mình. Liêm Trinh cần sự chung thủy rõ ràng, mập mờ một lần là lòng tin nứt.",
        "thien-dong": "Trong tình cảm, bạn tìm người để cùng cười. Thiên Đồng dễ yêu, dễ tha thứ, và cần một người đủ vững để không phải lúc nào cũng làm người lớn.",
        "vu-khuc": "Trong tình cảm, bạn chậm và chắc. Vũ Khúc thường có duyên muộn hoặc yêu qua công việc; hai người thân nhau nhờ cùng lo một mục tiêu.",
        "thai-duong": "Trong tình cảm, bạn là người chủ động cho. Thái Dương hạnh phúc khi được cần đến, và tổn thương khi sự quan tâm bị xem là đương nhiên.",
        "thien-co": "Trong tình cảm, bạn yêu qua những cuộc trò chuyện. Thiên Cơ hay suy đoán ý người kia, nên phần lớn hiểu lầm nằm ở điều bạn nghĩ chứ chưa phải điều họ nói.",
        "thien-phu": "Trong tình cảm, bạn chọn người để sống cùng hơn là để say. Thiên Phủ cho mái nhà ổn định, tiền bạc rõ, bữa cơm đều.",
        "thai-am": "Trong tình cảm, bạn chờ được đọc ra. Thái Âm yêu dịu dàng, chăm từ cái nhỏ, và buồn rất lâu nếu người kia vô tâm.",
        "tham-lang": "Trong tình cảm, bạn có nhiều người để ý hơn mức bạn cần. Tham Lang yêu bằng sự hào hứng, thử thách nằm ở năm thứ ba, thứ tư, khi mọi thứ đã quen.",
        "cu-mon": "Trong tình cảm, bạn thân ai mới cãi người ấy. Cự Môn cần người hiểu rằng bạn nói nhiều vì còn quan tâm, im hẳn mới là lúc đáng ngại.",
        "thien-tuong": "Trong tình cảm, bạn cư xử đẹp từ đầu đến cuối. Thiên Tướng chọn người biết điều, hợp với hai bên gia đình, đôi khi quên hỏi mình có thật sự vui không.",
        "thien-luong": "Trong tình cảm, bạn thương bằng cách lo. Thiên Lương hợp người cách biệt tuổi tác hoặc từng trải, cẩn thận kẻo quan tâm thành dạy bảo.",
        "that-sat": "Trong tình cảm, bạn dứt khoát đến mức người kia choáng. Thất Sát hợp người độc lập, hai người cho nhau khoảng riêng thì lại gần nhau hơn.",
        "pha-quan": "Trong tình cảm, bạn hiếm khi đi đường thẳng. Phá Quân có thể qua một lần đổ vỡ mới biết mình cần gì, và cuộc sống chung nào cũng cần thỉnh thoảng làm mới."
    },
    health: {
        "tu-vi": "Bạn có nền sức khá nhưng ít chịu nghỉ. Tử Vi hay coi mệt mỏi là chuyện không nên để người khác biết.",
        "liem-trinh": "Cơ thể bạn giữ hộ những cơn giận bạn không nói. Liêm Trinh dễ căng cơ, khó ngủ sau những ngày phải nhịn.",
        "thien-dong": "Cơ thể bạn đi theo niềm vui. Thiên Đồng khỏe lên khi đời sống nhẹ nhàng và xuống rõ khi buồn chán kéo dài.",
        "vu-khuc": "Bạn quen lờ đi những dấu hiệu nhỏ. Vũ Khúc bền sức thật, nên khi thấy mệt thì cái mệt ấy đã tích từ lâu.",
        "thai-duong": "Bạn đốt năng lượng như thể lúc nào cũng còn. Thái Dương hay mỏi mắt, nặng đầu, mất ngủ vào những đợt lo việc chung.",
        "thien-co": "Đầu bạn chạy cả khi người đã nằm. Thiên Cơ thường mệt từ giấc ngủ trước, rồi mới tới vai gáy và tiêu hóa.",
        "thien-phu": "Bạn có vốn sức khỏe tốt và hơi ỷ vào nó. Thiên Phủ dễ nặng nề vì ăn ngon mà ngồi nhiều.",
        "thai-am": "Sức của bạn lên xuống như con nước. Thái Âm chịu ảnh hưởng của giấc ngủ, thời tiết và những chuyện giữ trong lòng.",
        "tham-lang": "Bạn khỏe khi có chừng mực. Tham Lang mệt vì vui, vì thức, vì tham thêm một việc nữa trong ngày.",
        "cu-mon": "Dạ dày và cổ họng hay lên tiếng thay bạn. Cự Môn ăn uống thất thường mỗi khi có chuyện phải nói mà chưa nói.",
        "thien-tuong": "Bạn mệt vì người nhiều hơn vì việc. Thiên Tướng thường nhận thêm phần của người khác rồi về nhà không còn sức.",
        "thien-luong": "Bạn có phúc về sức khỏe, ốm đau hay gặp người tốt. Thiên Lương chỉ dở ở chỗ lo cho cả nhà trước rồi mới tới mình.",
        "that-sat": "Bạn dùng sức như đi mượn. Thất Sát ít ốm vặt, nhưng những lần phải dừng thường dừng đột ngột.",
        "pha-quan": "Bạn sống theo từng đợt: dốc cạn, đổ gục, rồi lại dốc. Phá Quân hồi nhanh khi trẻ, càng về sau khoảng hồi phục càng dài."
    }
};

exports.RELATED = {
    career: {
        "Thiên Di": { good: "Cung Thiên Di đẹp, nên cơ hội nghề nghiệp hay đến từ bên ngoài: một lời mời, một chuyến đi, một nơi làm mới.", mixed: "Thiên Di nửa thuận nửa khó. Đổi môi trường có thể giúp bạn lên, nhưng tháng đầu ở chỗ mới thường không dễ chịu.", hard: "Thiên Di hơi gập ghềnh, nên mỗi lần chuyển chỗ làm bạn phải chứng minh lại từ đầu." },
        "Tài Bạch": { good: "Tài Bạch cũng sáng, làm việc và kiếm tiền đi cùng nhau, ít cảnh giỏi mà nghèo.", mixed: "Tài Bạch ở mức vừa, lương thưởng có lúc xứng, có lúc phải tự lên tiếng mới xứng.", hard: "Tài Bạch lại yếu hơn, thành ra có giai đoạn tiếng thơm nhiều mà tiền chưa tương xứng." }
    },
    money: {
        "Quan Lộc": { good: "Quan Lộc đỡ rất tốt cho túi tiền, nghề nghiệp ổn thì thu nhập khó tụt sâu.", mixed: "Quan Lộc lúc thuận lúc không, mỗi lần đổi việc là một lần sổ thu chi phải tính lại.", hard: "Quan Lộc nhiều trắc trở, nên những khúc nghề nghiệp chững lại sẽ thấy ngay ở ví." },
        "Điền Trạch": { good: "Điền Trạch đẹp, tiền đổ vào nhà đất thường ở lại, thậm chí sinh thêm.", mixed: "Điền Trạch bình thường, nhà cửa giữ được tiền nhưng cũng ngốn kha khá cho sửa sang, thủ tục.", hard: "Điền Trạch lại kém, tiền gom mãi mới đủ mà mua nhà thì hay phát sinh." }
    },
    love: {
        "Phúc Đức": { good: "Phúc Đức tốt giúp bạn nguôi nhanh sau mỗi lần giận, nhờ đó quan hệ có đường quay lại.", mixed: "Phúc Đức khi yên khi động, bạn dễ mang tâm trạng ở nơi khác về trút nhầm lên người thương.", hard: "Phúc Đức không được yên, có những nỗi buồn cũ chen vào chuyện hiện tại mà người kia không biết." },
        "Mệnh": { good: "Mệnh vững nên bạn yêu mà không đánh mất mình, đây là điều người ta quý ở bạn.", mixed: "Mệnh vừa có chỗ mạnh vừa có chỗ gai, người thương bạn sẽ thấy cả hai, thường là trong cùng một ngày.", hard: "Mệnh nhiều sao gai góc, bạn dễ thủ thế ngay cả khi người kia chỉ muốn hỏi thăm." }
    },
    family: {
        "Phụ Mẫu": { good: "Cha mẹ là chỗ dựa tốt. Bạn có thể không đồng ý với họ nhiều chuyện, nhưng lúc khó thì cửa nhà vẫn mở.", mixed: "Với cha mẹ, bạn vừa thương vừa thấy ngột. Ở xa một chút, nói chuyện ít hơn mà thật hơn thì lại thân.", hard: "Với cha mẹ có một khoảng khó gọi tên, có khi vì xa cách, có khi vì bạn phải lớn quá sớm." },
        "Huynh Đệ": { good: "Anh chị em nhờ được. Có người cùng gánh chuyện nhà nên bạn không phải lo một mình.", mixed: "Anh chị em lúc gần lúc xa, việc lớn có nhau, việc nhỏ thì mỗi người một ý.", hard: "Anh chị em ít đỡ được nhau, chuyện chung thường dồn về người chịu khó nhất, và người đó hay là bạn." },
        "Nô Bộc": { good: "Ngoài gia đình, bạn có những người bạn thân như ruột thịt, đôi khi còn hiểu bạn hơn người nhà.", mixed: "Bạn bè thì có người tốt có người không, vòng thân nhất nên nhỏ thôi.", hard: "Bạn bè lại là chỗ dễ thất vọng, nên chuyện nhà kể với người mới thân dễ thành chuyện dở." }
    },
    health: {
        "Mệnh": { good: "Mệnh tốt cho bạn ý chí, muốn chỉnh nếp sống là chỉnh được.", mixed: "Mệnh có lúc hăng lúc lười, nếp sinh hoạt vì vậy tốt được vài tuần rồi lại trượt.", hard: "Mệnh hay căng nên cơ thể ít khi được nghỉ thật sự." },
        "Phúc Đức": { good: "Phúc Đức yên, tinh thần đỡ cho thể xác, mệt rồi cũng lại sức nhanh.", mixed: "Phúc Đức khi yên khi không, tuần nào nhiều chuyện nghĩ là tuần ấy người uể oải.", hard: "Phúc Đức nặng lo nghĩ, tinh thần thường mệt trước và kéo cơ thể theo sau." }
    }
};

exports.VERDICT = {
    career: {
        good: "Nhìn chung đường công danh của bạn thuận. {s} đóng ở Quan Lộc là lực đẩy tốt, càng làm lâu trong một nghề càng lên.",
        mixed: "Nhìn chung công việc của bạn đi được xa nhưng không đi thẳng. Lên một đoạn, chững một đoạn, và những lúc chững thường là lúc bạn học thêm nghề.",
        hard: "Nhìn chung công việc là nơi bạn phải trả giá nhiều. {c} ở Quan Lộc khiến thành quả đến muộn hơn năng lực; qua khoảng tuổi bốn mươi thường dễ thở hơn vì đã quen gió."
    },
    money: {
        good: "Nhìn chung bạn không phải lo thiếu. {s} giữ cho Tài Bạch có gốc, việc còn lại là đừng để tiền nằm ở quá nhiều chỗ.",
        mixed: "Nhìn chung tiền bạc của bạn đủ dùng và có dư, với điều kiện tháng nào cũng biết mình tiêu vào đâu. Năm dư bù năm thiếu là hình ảnh đúng nhất.",
        hard: "Nhìn chung tiền là bài học dài. {c} ở Tài Bạch làm của dễ tan, thường vì tin người hoặc vì vội, nên khoản để dành ít ai biết tới lại là khoản cứu bạn."
    },
    love: {
        good: "Nhìn chung bạn có phúc về đường tình cảm. {s} ở Phu Thê cho duyên lành, gặp đúng người thì ở được lâu.",
        mixed: "Nhìn chung chuyện hai người có ngọt có mặn. Quan hệ của bạn bền nhờ sau mỗi lần va, cả hai hiểu nhau thêm một chút.",
        hard: "Nhìn chung tình cảm của bạn nhiều thử thách. {c} ở Phu Thê làm duyên đầu khó thành hoặc phải qua sóng gió, người đến khi bạn đã chín chắn thường ở lại."
    },
    family: {
        good: "Phúc Đức có {s} nên gốc nhà bạn khá dày. Bạn nhận được từ gia đình nhiều hơn những gì kể ra được.",
        mixed: "Phúc Đức ở mức vừa phải: họ hàng có chuyện vui có chuyện buồn, và bạn là người nhớ cả hai.",
        hard: "Phúc Đức có {c}, trong họ có thể có những chuyện ít người muốn nhắc. Bạn không gây ra chúng, nhưng có thể là người đầu tiên chịu nói về chúng."
    },
    health: {
        good: "Nhìn chung sức khỏe là điểm cộng. {s} ở Tật Ách đỡ cho bạn, ốm đau thường qua nhanh.",
        mixed: "Nhìn chung bạn không yếu, chỉ là hay dùng quá sức rồi mới nhớ ra mình cần nghỉ.",
        hard: "Nhìn chung cơ thể bạn nhạy với sự quá tải. {c} ở Tật Ách khiến những đợt căng thẳng để lại dấu vết lâu hơn ở người khác."
    }
};

exports.OVERVIEW_TOPIC = {
    career: { good: "Đây là mảng sáng, đi đúng nghề thì lên khá đều.", mixed: "Có tài nhưng đường đi nhiều khúc rẽ, nghề sau thường hợp hơn nghề đầu.", hard: "Mảng này nhiều sức cản, kết quả đến muộn hơn công sức." },
    money: { good: "Chuyện tiền nong nhìn chung dễ thở, có của để dành.", mixed: "Tiền có vào có ra, dư hay thiếu tùy năm.", hard: "Kiếm không khó bằng giữ, và những lần hao thường bất ngờ." },
    love: { good: "Duyên khá lành, sống với nhau được lâu.", mixed: "Có thương có giận, hiểu nhau nhờ va chạm.", hard: "Đường tình có sóng, người đến muộn thường hợp hơn." },
    family: { good: "Gốc nhà vững, có chuyện thì người thân đỡ được nhau.", mixed: "Tình thân có đủ, chỉ là mỗi người thương theo một kiểu nên hay lệch nhịp.", hard: "Có những khoảng cách trong nhà mà bạn cảm nhận rõ hơn mọi người." }
};

exports.DECADE_LONG = byPalace([
    "Đây là những năm đầu đời, tính nết của bạn hình thành và người lớn đã nhìn thấy khá rõ bạn là đứa trẻ thế nào.",
    "Chuyện với cha mẹ, thầy cô chiếm phần lớn mười năm này. Bạn vừa cần họ, vừa bắt đầu muốn tự quyết, và nhiều tranh cãi trong nhà thật ra xoay quanh đúng một điều ấy.",
    "Mười năm này bạn quay vào trong nhiều hơn. Câu hỏi mình thật sự muốn gì cứ trở lại, và chuyện gia đình, gốc gác cũng tác động tới bạn mạnh hơn trước.",
    "Nhà cửa là việc lớn của mười năm này: mua, xây, sửa, chuyển hoặc chia. Bạn muốn có một chỗ gọi là của mình, và nhiều quyết định khác phải xếp sau chuyện đó.",
    "Công việc đứng ở giữa mười năm này. Vị trí, trách nhiệm, cách người ta gọi tên bạn trong nghề đều thay đổi, và phần lớn sức lực của bạn dồn vào đây.",
    "Mười năm này bạn sống nhiều với người ngoài: cộng sự, nhân viên, bạn làm ăn. Được giúp và bị phụ đều có thể đến trong cùng quãng này, nên con mắt nhìn người đáng giá nhất.",
    "Mười năm này có gió. Đi xa, đổi chỗ, đổi môi trường hoặc bước ra gặp nhiều người hơn, và bạn khó giữ nguyên nếp cũ dù có muốn.",
    "Mười năm này cơ thể bắt đầu có ý kiến. Nhịp sống từng quen có thể không còn hợp, bạn phải chọn lại xem điều gì đáng để mệt.",
    "Tiền là câu chuyện chính của mười năm này: kiếm thế nào, giữ thế nào, chia cho ai. Những thói quen tiền bạc hình thành ở đây sẽ theo bạn rất lâu.",
    "Con cái, học trò hoặc một thứ bạn tự tay gây dựng sẽ lấy phần lớn thời gian của mười năm này. Kết quả đến chậm, nhưng đây là loại kết quả bạn nhớ nhất.",
    "Mười năm này xoay quanh một người khác: yêu, cưới, chung sống hoặc hợp tác lâu dài. Bạn học cách cam kết, và học cả cách phân chia vai trò để không ai thấy mình thiệt.",
    "Anh chị em và bạn cùng lứa có mặt nhiều trong mười năm này. Bạn so mình với họ, cạnh tranh với họ, rồi dựa vào họ, có khi trong cùng một năm."
]);

exports.DECADE_SHORT = byPalace([
    "Tính nết lộ rõ từ sớm, người lớn trong nhà nhớ nhiều chuyện về bạn ở tuổi này.",
    "Lớn lên trong vòng tay và cả khuôn phép của người lớn, bắt đầu muốn cãi lại.",
    "Nhiều lúc tự hỏi mình muốn sống thế nào, chuyện gia đình cũng chạm tới bạn sâu hơn.",
    "Chuyện nhà cửa nổi lên, có nhu cầu ổn định chỗ ở và gây dựng tài sản.",
    "Công việc bước vào giai đoạn gánh vai trò lớn, tiếng tăm trong nghề định hình ở đây.",
    "Cộng sự và bạn bè tác động mạnh, đúng người thì lên, sai người thì mất công sửa.",
    "Có dịch chuyển, đổi môi trường, gặp nhiều người lạ có ảnh hưởng tới hướng đi.",
    "Phải học cách giữ sức, chọn việc đáng làm và bỏ bớt việc cho có.",
    "Tiền bạc là chuyện hàng đầu, cả phần kiếm lẫn phần giữ.",
    "Con cái hoặc một công trình tâm huyết cần bạn dành nhiều năm.",
    "Tình cảm và chuyện chung sống đứng ở giữa, có những cam kết lớn.",
    "Bạn đồng lứa, anh chị em ảnh hưởng nhiều tới lựa chọn của bạn."
]);

exports.CHILD = {
    "tu-vi": "Tử Vi cho đứa trẻ có tự ái cao, thích được giao việc như người lớn và rất nhớ lời khen.",
    "liem-trinh": "Liêm Trinh cho đứa trẻ thẳng tính, bị oan thì cãi đến cùng, được tin thì ngoan hẳn.",
    "thien-dong": "Thiên Đồng cho đứa trẻ dễ thương, ham chơi, được nhiều người bế bồng cưng chiều.",
    "vu-khuc": "Vũ Khúc cho đứa trẻ ít khóc, biết giữ đồ, thích tự làm và ghét bị giúp khi chưa nhờ.",
    "thai-duong": "Thái Dương cho đứa trẻ hiếu động, nhiệt tình, hay đứng ra bênh bạn.",
    "thien-co": "Thiên Cơ cho đứa trẻ lắm câu hỏi, tháo đồ chơi ra xem bên trong rồi không lắp lại được.",
    "thien-phu": "Thiên Phủ cho đứa trẻ điềm, dễ nuôi, có gì ngon cũng để dành một ít.",
    "thai-am": "Thái Âm cho đứa trẻ nhút nhát, tình cảm, quấn mẹ và dễ tủi thân.",
    "tham-lang": "Tham Lang cho đứa trẻ lanh lợi, thích múa hát, chơi gì cũng muốn chơi thử.",
    "cu-mon": "Cự Môn cho đứa trẻ sớm biết lý sự, nói nhiều với người quen và im thin thít với người lạ.",
    "thien-tuong": "Thiên Tướng cho đứa trẻ lễ phép, thích quần áo gọn gàng, hay đi dàn hòa cho các bạn.",
    "thien-luong": "Thiên Lương cho đứa trẻ ông cụ non, thích ngồi nghe người lớn nói chuyện.",
    "that-sat": "Thất Sát cho đứa trẻ gan lì, ngã không khóc, càng cấm càng làm.",
    "pha-quan": "Phá Quân cho đứa trẻ nghịch, hay làm hỏng đồ, chuyển trường hay đổi chỗ đều thích nghi nhanh."
};
exports.EMPTY_CHILD = "Mệnh không có chính tinh nên đứa trẻ này chịu ảnh hưởng của người chăm sóc rất nhiều, ở với ai thì học nết người ấy.";

exports.STAR_DECADE = {
    "tu-vi": "Tử Vi đưa bạn lên vị trí phải đứng mũi chịu sào. Có người theo, có tiếng nói, và cũng không còn ai để đổ lỗi khi việc hỏng.",
    "liem-trinh": "Liêm Trinh đem tới cạnh tranh và những cuộc phân định rõ đúng sai. Giữ được kỷ luật thì tiến nhanh, nóng lên thì dễ vướng chuyện giấy tờ, lời lẽ.",
    "thien-dong": "Thiên Đồng cho một quãng dễ chịu hơn, có đổi thay nhưng không đau. Chỉ sợ êm quá mà bỏ lỡ lúc nên cố.",
    "vu-khuc": "Vũ Khúc là quãng cày cuốc. Bạn làm nhiều, ít vui chơi, và cuối chặng có được thứ gì đó cầm nắm được.",
    "thai-duong": "Thái Dương đẩy bạn ra trước đám đông. Tên tuổi lên, việc cũng dồn về, và bạn sẽ phải học cách từ chối.",
    "thien-co": "Thiên Cơ mang tới nhiều thay đổi về kế hoạch. Bạn đổi hướng vài lần, và cái đầu nhanh là thứ giúp bạn không bị cuốn đi.",
    "thien-phu": "Thiên Phủ là quãng gom góp. Không ồn ào, nhưng mỗi năm chắc thêm một chút, về sau nhìn lại mới thấy dày.",
    "thai-am": "Thái Âm cho một quãng trầm và tích lũy. Bạn làm được nhiều việc mà ít kể, chuyện nhà và phụ nữ trong nhà có vai trò lớn.",
    "tham-lang": "Tham Lang mở ra nhiều cuộc gặp và nhiều ham muốn. Cơ hội là thật, cám dỗ cũng là thật, khác nhau ở chỗ sáng hôm sau còn thấy muốn không.",
    "cu-mon": "Cự Môn khiến lời nói thành con dao hai lưỡi trong quãng này. Bạn được việc nhờ nói đúng, và cũng mệt vì phải giải thích.",
    "thien-tuong": "Thiên Tướng đặt bạn vào vai người đứng giữa. Uy tín tăng, việc nhờ vả cũng tăng theo.",
    "thien-luong": "Thiên Lương như có người đỡ sau lưng. Có chuyện đáng lo rồi lại qua, và bạn bắt đầu trở thành người để người khác hỏi.",
    "that-sat": "Thất Sát là quãng phải đánh trận thật. Có bước ngoặt lớn, quyết rồi thì khó quay lại, nhưng bạn trưởng thành rất nhanh.",
    "pha-quan": "Phá Quân dọn cái cũ đi, kể cả khi bạn chưa sẵn sàng. Nửa đầu xáo trộn, nửa sau mới thấy rõ cái mới đang thành hình."
};

exports.EMPTY_DECADE = [
    "Cung không có chính tinh nên quãng này chưa có hướng định sẵn. Gặp người nào, vào môi trường nào sẽ quyết định nhiều, và bạn có thể đổi ý giữa chừng mà không sao.",
    "Đại hạn đi qua cung trống, mọi thứ mở và hơi lỏng. Bạn thử được nhiều điều, chỉ là khó thấy ngay điều nào sẽ ở lại.",
    "Cung này vắng chính tinh, quãng đời đi qua nó thường êm hoặc rối tùy hoàn cảnh bên ngoài. Có một người đáng tin ở cạnh thì khác hẳn.",
    "Không có chính tinh dẫn đường, bạn sẽ dò dẫm một thời gian. Bù lại, đây là lúc ít bị khuôn cũ trói buộc nhất."
];

exports.ELDER = byPalace([
    "Tuổi này nhìn lại chính mình là chính, tính nết đã rõ và chẳng cần chứng minh với ai.",
    "Tuổi này hay nhớ về cha mẹ, chuyện ngày nhỏ hiện ra rõ hơn chuyện hôm qua.",
    "Tuổi này phúc nhà là chỗ dựa, vui buồn theo con cháu và nếp nhà.",
    "Tuổi này gắn với ngôi nhà mình ở, thích quanh quẩn chỗ quen, chuyện để lại nhà đất cho ai cũng là điều nghĩ tới.",
    "Tuổi này công việc đã thành kỷ niệm, nhưng người trong nghề có thể vẫn tìm đến hỏi chuyện cũ.",
    "Tuổi này quý bạn già. Một người bạn còn ghé chơi đáng hơn nhiều thứ khác.",
    "Tuổi này vẫn thích ra ngoài, gặp người, chỉ là đường đi ngắn lại.",
    "Tuổi này cơ thể cần được chiều, sống chậm và đều thì nhẹ người.",
    "Tuổi này tiền bạc là chuyện sắp xếp, chia phần cho yên lòng cả nhà.",
    "Tuổi này niềm vui nằm ở con cháu, được chúng hỏi han là đủ.",
    "Tuổi này nghĩa vợ chồng, tình bạn đời hoặc ký ức về người ấy là điều ấm nhất.",
    "Tuổi này anh chị em còn lại với nhau thì quý, chuyện hờn giận ngày trước nhẹ đi nhiều."
]);

exports.NOUN = byPalace(["bản thân", "cha mẹ, gia đình", "đời sống tinh thần", "nhà cửa", "sự nghiệp", "bạn bè, cộng sự", "đi lại, giao thiệp bên ngoài", "sức khỏe", "tiền bạc", "con cái, việc tự gây dựng", "tình cảm lứa đôi", "anh em, bạn đồng lứa"]);

exports.WHERE = byPalace(["Ở chính con người bạn", "Với cha mẹ", "Trong lòng bạn", "Về chuyện nhà đất", "Trong công việc", "Trong vòng bạn bè", "Khi ra ngoài", "Về sức khỏe", "Quanh chuyện tiền bạc", "Với con cái", "Giữa hai vợ chồng", "Giữa anh chị em"]);

exports.YEAR_PALACE = byPalace([
    "Tiểu hạn về Mệnh, năm nay chuyện nào cũng quay lại chính bạn. Bạn muốn đổi điều gì đó ở mình, từ cách sống tới cách ăn mặc, và người quen sẽ nhận ra.",
    "Tiểu hạn vào Phụ Mẫu, năm nay cha mẹ, bề trên hoặc giấy tờ nhà nước chiếm nhiều thời gian của bạn. Có việc phải xin ý kiến người trên mới xong.",
    "Tiểu hạn vào Phúc Đức, năm nay bạn cần yên hơn cần hơn thua. Chuyện họ hàng, giỗ chạp, mồ mả hay tinh thần của bạn đều có dịp nhắc tới.",
    "Tiểu hạn vào Điền Trạch, năm nay có chuyện nhà: sửa, thuê, mua, dọn hoặc sắp lại chỗ ở. Tiền và thời gian đổ vào đó nhiều hơn dự tính.",
    "Tiểu hạn vào Quan Lộc, năm nay công việc lên tiếng trước. Vai trò mới, sếp mới hoặc một dự án lớn khiến bạn phải sắp lại các thứ khác.",
    "Tiểu hạn vào Nô Bộc, năm nay bạn gặp và lọc lại nhiều người. Có người mới đến đáng tin, có người cũ lộ ra không như bạn nghĩ.",
    "Tiểu hạn vào Thiên Di, năm nay khó ngồi yên. Đi công tác, chuyển chỗ hoặc bước vào môi trường lạ đều dễ xảy ra, và phần nhiều cơ hội nằm ở đó.",
    "Tiểu hạn vào Tật Ách, năm nay sức bạn có hạn hơn bạn nghĩ. Những việc ôm thêm sẽ phải trả bằng giấc ngủ.",
    "Tiểu hạn vào Tài Bạch, năm nay tiền là chuyện nghĩ tới mỗi ngày. Có khoản vào đáng kể và cũng có khoản phải chi không tránh được.",
    "Tiểu hạn vào Tử Tức, năm nay con cái hoặc một dự án riêng đòi bạn để mắt. Nhà nào mong con thì chuyện ấy cũng được nhắc tới nhiều.",
    "Tiểu hạn vào Phu Thê, năm nay chuyện hai người đứng ở giữa. Đang yêu thì bàn tới bước tiếp, đã cưới thì có điều cần nói cho rõ.",
    "Tiểu hạn vào Huynh Đệ, năm nay anh chị em hoặc bạn đồng lứa kéo bạn vào chuyện của họ. Giúp được, miễn là nói trước mình giúp tới đâu."
]);

exports.MONTH_PALACE = byPalace([
    "bạn hay nghĩ về mình, dễ có một quyết định riêng tư mà vài tháng sau mới kể.",
    "có việc liên quan tới cha mẹ, cấp trên hoặc giấy tờ, nên chừa sẵn thời gian.",
    "lòng muốn yên, bớt ham việc, hợp gặp lại người thân hoặc nghỉ vài ngày.",
    "chuyện nhà cửa đòi để mắt, từ hỏng hóc nhỏ tới việc dời dọn.",
    "công việc dồn lại, có dịp cho người khác thấy bạn làm được tới đâu.",
    "gặp gỡ nhiều, bạn bè nhờ vả nhiều, tiền tiêu cho giao thiệp cũng nhiều.",
    "đi lại nhiều hơn thường lệ, tin tức tốt hay đến từ nơi khác.",
    "người dễ mệt, việc nào hoãn được thì hoãn sẽ nhẹ hơn cố.",
    "tiền ra tiền vào nhộn nhịp, là lúc nên nhìn lại sổ sách.",
    "con cái hoặc việc riêng bạn ấp ủ cần thêm kiên nhẫn.",
    "chuyện tình cảm nổi lên, có lời cần nói và có lời nên nghe.",
    "anh chị em, đồng nghiệp cùng lứa có việc cần bàn, dễ vui mà cũng dễ cãi."
]);

exports.MOVE_TILT = {
    good: ["Thuận nhiều hơn khó, việc đang dở có thể đẩy tới.", "Gió đang xuôi, hỏi ai nhờ ai cũng dễ hơn.", "Có lực đỡ, những chỗ trước đây kẹt sẽ nhúc nhích.", "Làm ít mà được nhiều hơn mọi khi.", "Có tin tốt, dù có thể chưa lớn như bạn mong."],
    hard: ["Khó nhiều hơn thuận, làm chậm lại một chút thì đỡ sai.", "Có sức cản, việc lớn đợi qua quãng này vẫn chưa muộn.", "Dễ mệt vì chuyện ngoài ý muốn, giữ bình tĩnh đã là được nửa phần.", "Có chuyện ngược ý, qua rồi sẽ thấy nó nhỏ.", "Nói ít đi một câu thì nhẹ được cả tháng."],
    mixed: ["Được và mất đi liền nhau, vui một chuyện thì cũng phải lo một chuyện.", "Có cửa mở và có cửa đóng, đừng vội kết luận từ tuần đầu.", "Vừa có người giúp vừa có việc vướng, kết quả tùy cách bạn chọn việc trước việc sau.", "Việc chạy nhưng tốn sức hơn dự tính.", "Vui buồn đan nhau, cuối quãng nhìn lại vẫn thấy ổn."]
};

exports.QUIET_MOVE = {
    good: ["Không có sao lưu nào chen vào, cung này vốn đẹp nên mọi việc êm.", "Sao lưu không ghé qua, nhờ nền sẵn tốt nên bạn thấy khá nhẹ.", "Quãng này yên ắng theo nghĩa tốt, cứ làm việc đang làm.", "Ít chuyện lạ, lòng nhẹ, làm gì cũng thong thả.", "Mọi thứ vào nếp, có thể tranh thủ lo việc dài hơi."],
    hard: ["Không có sao lưu, nhưng cung này vốn có chỗ gai nên chuyện cũ dễ quay lại.", "Sao lưu không ghé qua; cái khó nếu có là cái khó quen mặt, bạn đã biết cách đi vòng.", "Quãng này không thêm chuyện mới, chủ yếu xử lý nốt phần còn tồn.", "Ngoài mặt yên, trong lòng vẫn còn chút lấn cấn từ trước.", "Chưa có gì gấp, hợp để gỡ từng việc nhỏ đang vướng."],
    mixed: ["Không có sao lưu nào đáng kể, mọi việc trôi theo nếp thường ngày.", "Sao lưu vắng mặt, vui buồn đều ở mức vừa phải.", "Quãng này bình thường, hợp để dọn dẹp và chuẩn bị.", "Không vội được mà cũng chẳng cần vội.", "Chuyện đến đâu lo đến đó là vừa sức."]
};

exports.YEAR_TOPIC = {
    "Quan Lộc": {
        good: "Đây là năm công việc có người đẩy và có dịp để lên. Nếu đang chờ một lời đề nghị hay một vị trí, khả năng nó đến trong năm khá cao.",
        hard: "Đây là năm công việc nhiều va vấp. Kế hoạch dễ bị sửa, người trên người dưới dễ hiểu lầm, làm xong phần mình cho gọn đã là tốt.",
        mixed: "Công việc năm nay vừa có cơ hội vừa có cái giá đi kèm: thêm trách nhiệm, thêm va chạm, và cuối năm nhìn lại vẫn thấy mình tiến.",
        quiet: "Quan Lộc không có sao lưu, công việc năm nay ít biến động lớn. Nếu có đổi thay thì phần nhiều do bạn chủ động, không phải do thời thế đẩy."
    },
    "Tài Bạch": {
        good: "Tiền năm nay dễ thở. Có khoản vào thêm hoặc món cũ được trả, đủ để để dành chứ không chỉ để tiêu.",
        hard: "Tiền năm nay hay ra ngoài kế hoạch: đồ hỏng, việc nhà, người mượn. Thu có thể không giảm, chỉ là khó thấy nó đọng lại.",
        mixed: "Tiền năm nay vào khá mà ra cũng khá. Khoản được và khoản mất thường sát nhau, vì vậy cảm giác bận hơn là giàu.",
        quiet: "Tài Bạch không có sao lưu, tiền bạc năm nay đi theo mức quen thuộc. Thu nhập tăng hay giảm chủ yếu nhìn vào chuyện công việc."
    },
    "Phu Thê": {
        good: "Tình cảm năm nay ấm hơn. Người độc thân dễ được giới thiệu, người có đôi dễ có việc vui làm chung.",
        hard: "Tình cảm năm nay dễ căng vì những chuyện nhỏ dồn lại. Có buồn, có xa nhau ít lâu vì công việc hoặc vì giận, chưa hẳn là hết.",
        mixed: "Tình cảm năm nay có lúc rất gần, có lúc như người lạ. Điều nói ra được trong năm này thường gỡ được chuyện của nhiều năm trước.",
        quiet: "Phu Thê không có sao lưu, chuyện tình cảm giữ nếp cũ. Ai đang yên thì yên tiếp, ai đang chờ thì năm nay chưa hẳn là lúc bùng lên."
    },
    "Tật Ách": {
        good: "Sức khỏe năm nay khá hơn, hợp để gây lại một thói quen tốt đã bỏ dở.",
        hard: "Người năm nay dễ mệt, dễ va quệt, giấc ngủ thất thường vào những đợt căng. Đây là năm cơ thể ít chiều bạn hơn mọi khi.",
        mixed: "Sức khỏe năm nay lên xuống theo việc. Đợt nào dồn dập thì đợt ấy uể oải, nghỉ được là lại sức.",
        quiet: "Tật Ách không có sao lưu, sức khỏe năm nay không có gì đột ngột. Người khỏe hay mệt chủ yếu theo giờ giấc sinh hoạt."
    }
};

exports.YEAR_HIT = {
    "Lưu Lộc Tồn": "Lộc của năm nằm ở {n}, đây là nơi công sức bỏ ra dễ thu lại nhất.",
    "Lưu Hóa Lộc": "Cơ hội mới hay ló ra quanh {n}.",
    "Lưu Hóa Quyền": "Bạn có thêm quyền, và cũng thêm việc, về mặt {n}.",
    "Lưu Hóa Khoa": "Tiếng tốt và người gỡ rối gắn với {n}.",
    "Lưu Hóa Kỵ": "Nút thắt của năm nằm ở {n}, có việc tưởng xong rồi lại phải làm lại.",
    "Lưu Thiên Mã": "Sự dịch chuyển trong năm gắn với {n}.",
    "Lưu Kình Dương": "Va chạm dễ xảy ra nhất ở {n}.",
    "Lưu Đà La": "Còn chuyện {n} thì chậm, sốt ruột cũng không nhanh hơn."
};

exports.YEAR_NATURE = {
    "Quan Lộc": { good: "Nghề của bạn có gốc tốt, năm nào khó cũng chỉ là chậm lại.", mixed: "Đường nghề vốn có đoạn thông đoạn tắc, nên chuyện trong năm tác động khá rõ.", hard: "Đường nghề vốn đã nhiều đoạn dốc, nên một năm yên cũng là một năm được." },
    "Tài Bạch": { good: "Túi tiền có đáy, năm hao cũng không tới mức cạn.", mixed: "Túi tiền này đầy vơi theo thời, nên sao lưu của năm nói lên khá nhiều.", hard: "Túi tiền này vốn khó giữ, gặp năm hao thì thấy ngay." },
    "Phu Thê": { good: "Nền tình cảm lành, giận nhau rồi cũng có đường quay về.", mixed: "Nền tình cảm có ngọt có mặn, năm nào nghiêng bên nào thì thấy rõ bên ấy.", hard: "Nền tình cảm vốn nhạy, một chuyện nhỏ trong năm cũng dễ thành lớn." },
    "Tật Ách": { good: "Vốn sức khỏe tốt, mệt rồi cũng hồi nhanh.", mixed: "Vốn sức khỏe vừa phải, giữ được hay không tùy nhịp sống của năm.", hard: "Vốn sức khỏe hơi mỏng, những đợt dồn việc sẽ thấy ngay trên người." }
};
