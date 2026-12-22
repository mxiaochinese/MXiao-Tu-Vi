"use strict";

// Kết luận viết bằng lời thường cho 14 chính tinh và 24 cặp đồng cung.
// Không nhắc tên sao ở đây; tên sao chỉ nằm trong dòng căn cứ của từng mục.

// [kết luận, giải thích, điểm mạnh nên dùng, thói quen hay làm hỏng việc]
exports.SELF = {
    "tu-vi": ["Người có uy, thích tự quyết và khó chịu khi bị sai bảo.", "Vào nhóm nào cũng dễ thành người đứng ra lo. Đối xử rộng rãi với người dưới nhưng để ý thái độ của người trên. Bị coi thường một lần thì nhớ rất lâu.", "Biết nhìn việc lớn và làm người khác yên tâm đi theo.", "Chỉ nghe lời khen. Khi mọi người thôi góp ý thì thường đã sai một thời gian."],
    "liem-trinh": ["Người thẳng, nguyên tắc, đã ghét ai thì khó nói chuyện lại.", "Làm việc rất nghiêm, chịu được cạnh tranh. Bên ngoài lạnh nhưng trong lòng nóng, dễ bùng lên khi bị oan. Coi danh dự nặng hơn tiền.", "Kỷ luật tốt, giao việc khó vẫn giữ được chuẩn.", "Để bụng quá lâu. Một câu nói lúc giận có thể mất một mối quan hệ nhiều năm."],
    "thien-dong": ["Người hiền, dễ sống, được quý nhưng hay bỏ dở việc.", "Không thích tranh hơn thua, ở đâu cũng dễ có bạn. Khởi đầu nhiều thứ rồi chán khi gặp đoạn khó. Lúc trẻ đổi việc, đổi chỗ vài lần, lớn tuổi hơn mới yên.", "Làm người khác thấy dễ chịu nên cần gì cũng có người giúp.", "Chờ có hứng mới làm. Việc quan trọng thường hỏng ở đoạn cuối."],
    "vu-khuc": ["Người thực tế, nói ít làm nhiều, rất rành chuyện tiền.", "Quyết nhanh và giữ lời. Thương ai thì lo bằng việc làm, không nói ra. Người nhà hay thấy khô khan, có lúc tưởng là vô tâm.", "Chịu khó và tính toán chắc, tay trắng cũng gây dựng được.", "Giải quyết tình cảm như giải quyết công việc, nên người thân thấy xa."],
    "thai-duong": ["Người nhiệt tình, thích giúp và thích được nhìn nhận.", "Tính sáng sủa, có gì nói thẳng. Hay nhận việc của người khác về làm. Mệt nhất là khi bỏ nhiều công mà không ai nhắc đến.", "Dám đứng ra trước đám đông, nói có người nghe.", "Ôm việc để được công nhận, rồi kiệt sức và nổi nóng với người nhà."],
    "thien-co": ["Người nhanh trí, tính trước nhiều bước nhưng khó quyết.", "Học nhanh, nhìn ra vấn đề sớm hơn người khác. Đầu óc ít khi nghỉ, đêm hay nghĩ. Kế hoạch đổi nhiều lần nên người làm cùng dễ mệt.", "Tìm ra cách giải khi người khác bí.", "Nghĩ quá lâu. Đến lúc quyết thì dịp tốt đã qua."],
    "thien-phu": ["Người chắc chắn, cẩn thận, giữ của tốt và ít liều.", "Điềm đạm, được giao giữ tiền, giữ người. Không thích thay đổi khi việc đang yên. Rộng rãi nhưng trong đầu luôn tính.", "Bền và đáng tin, càng lâu càng có chỗ đứng.", "Sợ mất cái đang có nên bỏ lỡ cơ hội tốt hơn."],
    "thai-am": ["Người kín, tinh tế, sống tình cảm và dễ tủi thân.", "Để ý những điều người khác bỏ qua. Buồn thì im, đợi người kia tự hiểu. Lo cho nhà cửa, biết để dành.", "Chu đáo và bền bỉ, tích lũy âm thầm mà được nhiều.", "Giữ mọi thứ trong lòng, đến khi nói ra thì đã quá nặng."],
    "tham-lang": ["Người có duyên, nhiều tài, nhiều ham muốn và mau chán.", "Nói chuyện với ai cũng được, học gì cũng nhanh. Luôn muốn thêm: thêm việc, thêm mối quan hệ, thêm trải nghiệm. Thành hay không nằm ở chỗ có chịu bỏ bớt.", "Mở quan hệ nhanh, thích nghi giỏi.", "Làm năm việc cùng lúc, không việc nào tới nơi."],
    "cu-mon": ["Người sắc sảo, hay nghi, nói đúng nhưng dễ mất lòng.", "Nghe một câu là thấy chỗ sai. Khó tin người, đã tin thì rất kỹ. Nhiều rắc rối trong đời bắt đầu từ lời nói.", "Phân tích và nói có lý, hợp việc cần chuyên môn sâu.", "Muốn thắng cả những cuộc cãi không đáng."],
    "thien-tuong": ["Người đứng đắn, biết điều, hay bị nhờ vì khó từ chối.", "Giữ chữ tín, ăn mặc và cư xử chỉn chu. Hay đứng giữa hòa giải cho người khác. Tới lượt mình cần quyết thì lại chần chừ.", "Được tin dùng, bên nào cũng nói chuyện được.", "Chiều người khác quá mức, để họ quyết thay mình."],
    "thien-luong": ["Người già dặn, có tình, thích khuyên và hay lo việc người khác.", "Sống có trước có sau, được người lớn thương. Gặp nạn thường có người đỡ. Quen làm chỗ dựa nên ít khi chịu nhận mình cũng mệt.", "Đáng tin về đạo đức, càng lớn tuổi càng được trọng.", "Khuyên khi người ta chỉ cần được nghe."],
    "that-sat": ["Người gan, độc lập, quyết là làm, không quen giải thích.", "Chịu áp lực giỏi, ghét bị quản. Đời có vài cú rẽ lớn, thường do tự mình chọn. Người thân hay là người biết sau cùng.", "Dám nhận việc khó và làm tới cùng.", "Quyết một mình quá nhanh, sau mới thấy đã làm mất lòng người cần giữ."],
    "pha-quan": ["Người thích phá cái cũ làm cái mới, ngồi yên không chịu được.", "Càng bị cấm càng muốn thử. Đời có lần bỏ hết làm lại, và lần làm lại thường khá hơn. Giỏi mở đường, không giỏi giữ nếp.", "Dám bắt đầu khi người khác còn sợ.", "Bỏ một việc chỉ vì chán, dù nó sắp có kết quả."],
    "thien-phu+tu-vi": ["Người có dáng chủ nhà, vừa muốn nắm quyền vừa muốn giữ của.", "Làm gì cũng tính chỗ vững trước. Có uy, có tiền, nhưng khó nhận mình sai. Dễ hài lòng khi đã khá, nên chững lại ở tuổi trung niên.", "Quản được cả người lẫn tiền.", "Tự mãn sớm và ngại đổi cách làm đã quen."],
    "tham-lang+tu-vi": ["Người tài hoa, có sức hút, vừa muốn được trọng vừa ham vui.", "Giao thiệp khéo, dễ được người có thế lực để ý. Thích hình thức đẹp, chỗ sang. Có kỷ luật thì lên cao, buông thả thì tài cũng phí.", "Tạo quan hệ tốt với người trên.", "Tốn sức và tiền để giữ hình ảnh."],
    "thien-tuong+tu-vi": ["Người có chí, có nghĩa, nhưng bướng và khó phục người trên.", "Bề ngoài hòa nhã, bên trong không dễ chịu thua. Đối tốt với cấp dưới, hay va với cấp trên. Muốn ngồi ghế chính hơn là làm phó.", "Lo được cho người theo mình.", "Cãi cấp trên vì tự ái, việc đúng sai lại thành phụ."],
    "that-sat+tu-vi": ["Người nhiều tham vọng, quyết mạnh, làm thì phải làm lớn.", "Có gan và có uy nên lập nghiệp nhanh. Muốn mọi thứ theo ý mình. Lúc thành công thì cô đơn, vì ít ai dám nói thật.", "Lãnh đạo tốt lúc khó khăn.", "Độc đoán, coi góp ý là chống đối."],
    "pha-quan+tu-vi": ["Người không chịu đi lối cũ, phải tự gây dựng mới thấy thỏa.", "Ghét khuôn phép nhưng lại muốn người khác theo mình. Đời thay đổi nhiều, ít dựa được vào gia đình. Thành công đến khi tự mở một hướng riêng.", "Dám cải tổ, làm được việc người khác né.", "Thay đổi cả những thứ đang chạy tốt."],
    "liem-trinh+thien-phu": ["Người ngoài cứng trong cẩn thận, làm việc gì cũng có phòng bị.", "Nghiêm túc, ít nói về mình. Chịu được áp lực dài. Người mới quen thấy khó gần, làm lâu mới thấy đáng tin.", "Vừa giữ được nguyên tắc vừa giữ được tiền.", "Nghi kỵ quá, không giao việc cho ai nên tự làm mình mệt."],
    "liem-trinh+tham-lang": ["Người nhiều ham muốn, dễ bị cuốn, tuổi trẻ hay vấp.", "Có tài giao tiếp và thích thử thứ mới. Biết đâu là đúng nhưng khó dừng khi đang vui. Qua vài lần trả giá mới vững.", "Hiểu người, xoay xở nhanh trong chỗ phức tạp.", "Chơi với người không nên chơi, ký việc chưa đọc kỹ."],
    "liem-trinh+thien-tuong": ["Người có khuôn phép, trung thành, giận thì im lặng rất lâu.", "Làm đúng quy trình, ghét người làm ẩu. Muốn được đối xử công bằng hơn là được thương. Lên chậm nhưng chắc.", "Giữ kỷ luật mà vẫn biết điều với người khác.", "Không nói mình đang khó chịu, rồi cắt luôn quan hệ."],
    "liem-trinh+that-sat": ["Người lì, chịu khổ giỏi, tự tay làm nên.", "Không ngại việc nặng và cạnh tranh. Tính nóng, nói cứng, dễ thành đối đầu. Nửa đầu đời vất vả hơn người, đổi lại bản lĩnh rất vững.", "Trụ được ở chỗ người khác bỏ cuộc.", "Coi mọi khác ý là cuộc chiến."],
    "liem-trinh+pha-quan": ["Người ngang, liều, vấp nhiều nhưng đứng dậy nhanh.", "Không sợ bỏ cái đang có. Tuổi trẻ va chạm nhiều vì nói và làm đều mạnh. Hợp với việc lạ, việc khó hơn là việc ổn định.", "Làm lại từ đầu mà không nản.", "Phá quan hệ trong lúc nóng, sau muốn nối lại thì khó."],
    "thien-phu+vu-khuc": ["Người giỏi tiền bạc, chắc tay, đời khó túng thiếu.", "Tính rõ từng khoản, làm ăn có đầu có cuối. Ít nói lời tình cảm. Người khác tin khi giao tiền, nhưng hơi e khi muốn tâm sự.", "Kiếm được và giữ được.", "Tính toán cả với người thân, khiến họ thấy bị đo đếm."],
    "tham-lang+vu-khuc": ["Người tham vọng, chịu làm, phát muộn hơn bạn cùng lứa.", "Lúc trẻ hay sốt ruột vì thấy bạn bè đi trước. Muốn giàu và cũng dám làm để giàu. Càng lớn tuổi càng khá, miễn là không đốt giai đoạn.", "Vừa có duyên làm ăn vừa chịu được vất vả.", "Nôn nóng muốn có kết quả sớm nên nhận việc quá sức."],
    "thien-tuong+vu-khuc": ["Người thực tế mà biết điều, đi đâu cũng có người giúp.", "Làm được việc và giữ được hòa khí. Đời ít thiếu thốn. Hay kẹt giữa cái lợi của mình và lời hứa với người khác.", "Hợp tác lâu bền, ai làm cùng cũng muốn làm tiếp.", "Hứa giúp rồi phải bù bằng tiền của mình."],
    "that-sat+vu-khuc": ["Người cứng, quyết liệt, thà vất vả chứ không nhờ vả.", "Nói thẳng đến mức mất lòng. Tiền kiếm được đều từ sức mình. Dễ có xích mích về tiền với người quen, thậm chí người nhà.", "Gan lớn, làm đến nơi đến chốn.", "Không chịu lùi một bước, thành ra thiệt nhiều hơn."],
    "pha-quan+vu-khuc": ["Người dám làm dám tiêu, phải rời lối cũ mới khá.", "Kiếm được bao nhiêu lại dồn vào việc mới bấy nhiêu. Không hợp nghề nhà hay chỗ làm cũ. Có lần hụt lớn rồi mới tìm ra hướng đúng.", "Bắt đầu nhanh, không tiếc cái đã mất.", "Không để phần dự phòng, hụt một lần là về vạch đầu."],
    "thai-am+thai-duong": ["Người lúc sôi nổi lúc lặng, trong lòng hay có hai ý trái nhau.", "Có hôm muốn gặp cả thế giới, có hôm không muốn trả lời ai. Hiểu được nhiều kiểu người. Khó chọn dứt khoát một đường, nên hay làm hai việc song song.", "Vừa hướng ngoại vừa tinh tế, làm được cả việc trước và sau sân khấu.", "Đổi ý theo tâm trạng, người bên cạnh không biết theo hướng nào."],
    "cu-mon+thai-duong": ["Người nói có sức nặng, thích tranh luận, có tiếng nhờ cái miệng.", "Nhiệt tình và thẳng. Thấy sai là nói, dù với ai. Lúc đầu nhiều người khó chịu, về sau lại tìm đến hỏi ý kiến.", "Thuyết phục được người lạ.", "Nói quá nhiều, để lộ cả điều nên giữ."],
    "thai-duong+thien-luong": ["Người ngay thẳng, thích giúp đời, coi danh hơn tiền.", "Thấy chuyện bất công là không ngồi yên. Được tin và được trọng. Hay thiệt về tiền vì ngại đòi phần của mình.", "Uy tín thật, người ta nghe vì tin.", "Nhận giúp miễn phí quá nhiều rồi thấy tủi."],
    "thai-am+thien-co": ["Người thông minh, nhạy, tính kỹ, hay lo và dễ đổi ý.", "Đọc được ý người khác qua một câu nói. Làm việc khéo, sạch. Dễ mất ngủ vì những chuyện chưa xảy ra.", "Vừa có đầu óc vừa có sự tinh tế.", "Tự đoán rồi tự buồn, không hỏi lại cho rõ."],
    "cu-mon+thien-co": ["Người đầu óc sắc, ham tìm hiểu, tay trắng làm nên.", "Thích biết đến gốc của vấn đề. Hay cãi lý, ít khi nhận ngay là mình sai. Đổi hướng vài lần mới tìm được việc thật hợp.", "Nghiên cứu sâu, thấy cái người khác không thấy.", "Đang tốt lại tự nghi ngờ rồi bỏ."],
    "thien-co+thien-luong": ["Người có mưu và có lòng, hợp làm người chỉ đường.", "Bạn bè gặp khó hay tìm đến. Nói đúng, tính xa. Chuyện của mình thì lại chậm làm, dù biết rõ nên làm gì.", "Cho lời khuyên tốt, nhìn được cả lợi và hại.", "Nói hay hơn làm, kế hoạch đẹp nằm trên giấy."],
    "thai-am+thien-dong": ["Người hiền, giàu tình cảm, có duyên và dễ mềm lòng.", "Sống theo cảm xúc, thích nơi êm ấm. Người khác hay tìm đến khi buồn. Gặp cảnh phải cứng rắn thì khó chịu, thường nhường cho xong.", "Tạo được cảm giác tin cậy, dễ gần.", "Nhường mãi rồi giận ngầm."],
    "cu-mon+thien-dong": ["Người ngoài vui trong buồn, có chuyện ít khi kể.", "Hay pha trò để người khác khỏi hỏi. Nhạy với lời nói, một câu vô ý cũng nghĩ cả ngày. Bị hiểu lầm nhiều vì không giải thích.", "Hiểu nỗi buồn của người khác, nói câu nào trúng câu đó.", "Im lặng khi bị oan rồi giận lâu."],
    "thien-dong+thien-luong": ["Người hiền hậu, thích giúp, đời êm nhưng thiếu lửa.", "Có người lớn che chở, gặp nạn thường qua. Bằng lòng với cái đang có. Dễ để người kém hơn vượt lên vì không muốn tranh.", "Tốt tính thật nên quan hệ bền.", "Thấy đủ quá sớm, tiếc về sau."]
};

// [kết luận, giải thích, rút ra cho mình]
exports.CAREER = {
    "tu-vi": ["Hợp làm quản lý, làm nhân viên lâu thì bí.", "Có tầm nhìn và biết xếp người vào đúng việc. Ở vị trí chỉ làm theo lệnh sẽ thấy ức chế và làm kém đi.", "Khi chọn việc, xem mình có được quyền quyết gì không, trước khi xem lương."],
    "liem-trinh": ["Hợp nơi có kỷ luật và cạnh tranh rõ ràng.", "Pháp lý, kỹ thuật, kiểm soát, lực lượng vũ trang đều hợp. Lên nhờ làm đúng khi người khác làm tắt. Một lần sai quy định có thể mất nhiều năm công.", "Giữ giấy tờ và chứng cứ cho mọi việc lớn mình nhận."],
    "thien-dong": ["Hợp nghề làm người khác dễ chịu, không hợp chỗ ganh đua.", "Dịch vụ, giáo dục, y tế, ăn uống, du lịch là các hướng tốt. Lúc trẻ hay nhảy việc vì chán. Nghề nào theo được quá ba năm thì thường thành.", "Trước khi nghỉ, tự hỏi mình chán việc hay chỉ đang gặp đoạn khó."],
    "vu-khuc": ["Hợp tài chính, kinh doanh, kỹ thuật, càng về sau càng vững.", "Được việc nhờ kết quả thật, không nhờ khéo nói. Sếp tin nhưng ít khi khen. Có thể tự làm chủ khi đã có vốn và khách quen.", "Tập nói về kết quả mình làm ra, đừng chờ người khác tự thấy."],
    "thai-duong": ["Hợp việc đứng trước nhiều người, danh đến trước tiền.", "Giáo dục, truyền thông, việc công, ngoại giao đều có chỗ. Càng đông người càng làm tốt. Dễ bị giao thêm việc vì nhiệt tình.", "Nhận thêm việc thì hỏi luôn quyền và lương đi kèm."],
    "thien-co": ["Hợp việc dùng đầu óc, làm tham mưu tốt hơn làm sếp.", "Kế hoạch, công nghệ, tư vấn, phân tích là hướng đúng. Hay đổi việc vì thấy chỗ khác thú vị hơn. Đi sâu một nghề mới thành chuyên gia.", "Chọn một kỹ năng và theo ít nhất năm năm."],
    "thien-phu": ["Hợp cơ quan lớn, giữ tiền, giữ người, lên đều.", "Được giao những thứ quan trọng vì chắc tay. Không hợp nơi thay đổi từng tuần. Chức lên chậm nhưng ít khi xuống.", "Mỗi vài năm chủ động nhận một việc mới để khỏi bị đứng yên."],
    "thai-am": ["Hợp việc cần tỉ mỉ, làm phía sau, dễ bị quên công.", "Tài chính, thiết kế, chăm sóc, nhà đất, hậu cần đều tốt. Làm kỹ và bền. Thiệt thòi vì người nói to hơn hay được ghi công.", "Mỗi việc xong nên báo lại rõ ràng mình đã làm phần nào."],
    "tham-lang": ["Hợp kinh doanh, ngoại giao, nghệ thuật, sống nhờ quan hệ.", "Mở mối nhanh, đàm phán có duyên. Việc giấy tờ đều đặn thì mau nản. Thành công khi gom các mối quan hệ về một hướng.", "Bớt một nửa số việc đang làm, giữ việc có tiền hoặc có tương lai."],
    "cu-mon": ["Hợp nghề nói và nghề chuyên môn, càng lâu càng có giá.", "Luật, giảng dạy, nghiên cứu, bán hàng cần tư vấn đều hợp. Mấy năm đầu hay bị ghét vì nói thẳng. Khi đã có chuyên môn thì chính cái thẳng đó thành uy tín.", "Góp ý riêng với người liên quan, đừng nói trước cả phòng."],
    "thien-tuong": ["Hợp làm người thứ hai được tin, hơn là người đứng đầu.", "Hành chính, nhân sự, trợ lý cấp cao, điều phối đều hợp. Sếp tốt thì lên nhanh, sếp tệ thì khổ. Công việc phụ thuộc nhiều vào người mình theo.", "Chọn sếp kỹ hơn chọn công ty."],
    "thien-luong": ["Hợp nghề có chuyên môn và đạo đức, lên theo năm tháng.", "Y dược, giáo dục, luật, thanh tra, công tác xã hội là hướng tốt. Không hợp chỗ chạy theo doanh số. Tuổi càng cao tiếng nói càng nặng.", "Đầu tư vào bằng cấp hoặc chứng chỉ nghề, về sau dùng được lâu."],
    "that-sat": ["Hợp việc khó, áp lực cao, lập công nhanh.", "Kinh doanh, xây dựng, quân đội, công an, cấp cứu, xử lý khủng hoảng đều hợp. Việc nhàn thì sinh chán. Sự nghiệp có lúc lên rất cao và có lúc rơi mạnh.", "Trước mỗi bước lớn, tính sẵn đường lui nếu không thành."],
    "pha-quan": ["Hợp mở cái mới, không hợp giữ cái cũ.", "Giỏi giai đoạn đầu của dự án, chán khi việc đã vào nếp. Đổi nghề hoặc đổi hướng ít nhất một lần lớn. Lần làm lại đó thường là lúc bắt đầu khá.", "Tìm một người giỏi giữ nếp để làm cùng."],
    "thien-phu+tu-vi": ["Hợp đứng đầu một nơi có nền sẵn, vừa có chức vừa có tiền.", "Cơ quan lớn, quản lý tài sản, điều hành đều tốt. Giỏi giữ và mở rộng hơn là làm từ con số không. Dễ lên tới một mức rồi thôi phấn đấu.", "Đặt mục tiêu mới ngay khi vừa đạt mục tiêu cũ."],
    "tham-lang+tu-vi": ["Tiến nhờ quan hệ và tài ngoại giao.", "Hợp đối ngoại, sự kiện, giải trí, thẩm mỹ, bán hàng cao cấp. Người trên thích nên có cơ hội sớm. Dễ mất uy tín nếu việc thật không theo kịp lời nói.", "Mỗi năm có một kết quả đo đếm được, để khỏi mang tiếng chỉ khéo nói."],
    "thien-tuong+tu-vi": ["Làm quản lý tốt nhưng hay va với cấp trên.", "Cấp dưới nể vì công bằng và có tình. Dễ kẹt ở vị trí phó vì không chịu nhún. Tách ra phụ trách mảng riêng thì khá hơn hẳn.", "Khi bất đồng với sếp, nói bằng số liệu, bỏ phần tự ái."],
    "that-sat+tu-vi": ["Có số nắm quyền, lập nghiệp nhanh trong áp lực.", "Hợp điều hành, khởi nghiệp, lực lượng vũ trang. Việc càng lớn càng có sức. Thành công đến kèm nhiều đối thủ.", "Giữ bên mình một người dám nói ngược ý."],
    "pha-quan+tu-vi": ["Hợp cải tổ, mở mảng mới, không hợp ngồi giữ ghế.", "Vào nơi trì trệ thì phát huy rõ. Chức vụ và thu nhập lên xuống theo từng dự án. Người cũ hay chống lại vì bị đổi nếp.", "Thuyết phục được hai, ba người cũ trước khi thay đổi cả nhóm."],
    "liem-trinh+thien-phu": ["Hợp nơi quy củ, lên chậm mà không tụt.", "Ngân hàng, thanh tra, hành chính, quản lý kỹ thuật đều hợp. Được giao việc nhạy cảm vì kín. Muốn đi nhanh thì sẽ sốt ruột.", "Tập giao bớt việc, bắt đầu từ việc nhỏ."],
    "liem-trinh+tham-lang": ["Công việc nhiều lối rẽ, cần tránh việc mập mờ.", "Có khiếu bán hàng, giải trí, làm việc với nhiều kiểu người. Cơ hội đến nhiều nhưng lẫn cả thứ không sạch. Sự nghiệp vững khi chọn được môi trường nghiêm túc.", "Việc nào phải giấu mới làm được thì nên bỏ từ đầu."],
    "liem-trinh+thien-tuong": ["Hợp pháp lý, hành chính, kỹ thuật, lên dần theo năm.", "Làm đúng và giữ kín nên được tin. Không giỏi tranh công. Bước tiến thường đến sau khi giữ vững một vị trí khó.", "Mỗi năm xin đánh giá chính thức một lần, đừng đợi được nhớ tới."],
    "liem-trinh+that-sat": ["Thành công nhờ lì hơn người khác, đổi bằng nhiều sức.", "Hợp xây dựng, cơ khí, quân đội, công an, nghề phẫu thuật, thi đấu. Môi trường cạnh tranh làm mạnh lên. Dễ dính tranh chấp với đối tác hoặc đồng nghiệp.", "Chọn trận đáng đánh, việc nhỏ thì cho qua."],
    "liem-trinh+pha-quan": ["Đổi nghề, đổi hướng nhiều lần, hợp việc người khác ngại.", "Kỹ thuật mới, vận tải, công trình, cứu hộ, kinh doanh lạ đều hợp. Khó ở lâu một chỗ dưới quyền người khác. Về sau vững nhờ một nghề ít người làm được.", "Mỗi lần đổi việc, mang theo ít nhất một kỹ năng dùng tiếp được."],
    "thien-phu+vu-khuc": ["Đi với nghề tiền bạc, quản trị là vững nhất.", "Ngân hàng, kế toán, đầu tư, quản lý kho, kinh doanh ổn định đều tốt. Được giao ngân quỹ. Lên nhờ con số đẹp chứ ít nhờ quan hệ.", "Học thêm cách dẫn dắt người, vì chuyên môn đã đủ."],
    "tham-lang+vu-khuc": ["Khởi đầu lận đận, càng về sau càng lên.", "Hợp kinh doanh, bán hàng, kỹ thuật có giao dịch. Mấy năm đầu làm nhiều mà thấy không tới đâu. Kinh nghiệm lúc đó về sau dùng được hết.", "Đừng so tốc độ với bạn cùng tuổi, đường của mình chín muộn."],
    "thien-tuong+vu-khuc": ["Làm ăn có người đỡ, hợp quản lý và hợp tác.", "Tài chính, vận hành, thương mại, làm đối tác đều hợp. Người trên tin, người dưới dễ làm cùng. Ít có cú nhảy lớn nhưng ít rủi ro.", "Khi hợp tác, viết rõ phần của mỗi bên ngay từ đầu."],
    "that-sat+vu-khuc": ["Làm nên bằng sức và gan, không hợp việc giấy tờ nhẹ nhàng.", "Kim khí, xây dựng, thu hồi nợ, bán hàng khó, lực lượng vũ trang đều hợp. Thành tích rõ, cách nói thì hay gây thù. Tự làm chủ hợp hơn làm thuê.", "Trước khi gửi một tin nhắn lúc bực, để lại đến hôm sau."],
    "pha-quan+vu-khuc": ["Phải rời nghề cũ hoặc nơi cũ thì sự nghiệp mới mở.", "Hợp kinh doanh, vận tải, kỹ thuật, việc xông ra thị trường mới. Có lần mất trắng một hướng. Hướng sau được chọn kỹ hơn nên bền hơn.", "Thử hướng mới ở quy mô nhỏ trước khi bỏ hẳn việc cũ."],
    "thai-am+thai-duong": ["Làm hai việc song song hợp hơn chỉ theo một.", "Truyền thông, giáo dục, thiết kế, công việc theo ca hoặc theo dự án đều hợp. Năng suất lên xuống theo tâm trạng. Lúc nổi tiếng lúc lại muốn lùi về sau.", "Xếp việc khó vào khung giờ mình tỉnh nhất, đừng ép đều cả ngày."],
    "cu-mon+thai-duong": ["Sống được bằng lời nói: dạy, luật, truyền thông, bán hàng.", "Danh đến trước, tiền theo sau vài năm. Hợp làm việc với người lạ hoặc người nước ngoài. Cạnh tranh nhiều vì hay nói trúng chỗ đau.", "Xây một chủ đề mà nhắc đến là người ta nhớ mình."],
    "thai-duong+thien-luong": ["Hợp giáo dục, y dược, việc công, có tiếng tốt.", "Được đề cử vì đáng tin. Không giỏi chỗ đấu đá. Danh nhiều hơn lợi, nên phải chủ động về thu nhập.", "Nói rõ mức công mình cần trước khi nhận lời."],
    "thai-am+thien-co": ["Hợp nghề trí óc tinh tế: thiết kế, kế toán, phân tích.", "Hay đi lại hoặc đổi chỗ làm. Làm tốt khi được yên và được tin. Môi trường ồn ào, nhiều phe thì xuống sức nhanh.", "Đổi việc vì hướng đi tốt hơn, đừng đổi vì một tuần tệ."],
    "cu-mon+thien-co": ["Hợp nghiên cứu, kỹ thuật, phân tích, phải thử vài nghề.", "Làm được việc người khác thấy rối. Không hợp nơi bắt nghe lời mà không giải thích. Đổi hai ba lần rồi mới gặp nghề đúng.", "Khi gần xong một việc, cấm mình thay đổi kế hoạch."],
    "thien-co+thien-luong": ["Hợp làm cố vấn, dạy học, y dược, không hợp giành ghế.", "Người ta trả tiền cho cách nhìn vấn đề của mình. Tự triển khai thì chậm. Đi cùng một người giỏi làm thì rất tốt.", "Mỗi ý tưởng chốt luôn việc đầu tiên và ngày làm."],
    "thai-am+thien-dong": ["Hợp dịch vụ, nghệ thuật, chăm sóc, đi lên từ từ.", "Khách hàng quý vì nhẹ nhàng. Nơi áp doanh số thì khổ. Phải làm lâu mới thấy rõ chỗ đứng.", "Chọn nơi có người quản lý tử tế, điều đó ảnh hưởng lớn tới kết quả."],
    "cu-mon+thien-dong": ["Công việc hay vướng lời ra tiếng vào, làm chuyên môn thì yên hơn.", "Hợp tư vấn, viết, chăm sóc, nghiên cứu nhỏ. Nơi nhiều phe phái dễ bị kéo vào. Có tay nghề riêng thì ít ai làm gì được.", "Có hiểu lầm thì nói ngay trong ngày."],
    "thien-dong+thien-luong": ["Hợp y tế, giáo dục, xã hội, ổn định hơn là giàu nhanh.", "Được giữ lại lâu vì dễ làm việc cùng. Ít khi tự đòi lên chức. Cơ hội tốt thường do người khác giới thiệu.", "Khi có vị trí mới, thử ứng tuyển dù thấy mình chưa đủ."]
};

exports.MONEY = {
    "tu-vi": ["Có chức thì có tiền, trung niên khá rõ.", "Thu nhập đi theo vị trí, không theo may rủi. Hao nhất ở khoản giữ thể diện: ăn uống, quà cáp, đồ dùng tốt.", "Thử cộng riêng khoản chi cho thể diện trong một tháng."],
    "liem-trinh": ["Khởi đầu khó, sau bật lên nhờ cạnh tranh được.", "Tiền đến từ việc người khác không trụ nổi. Khoản nào không rõ nguồn gốc thì sớm muộn cũng thành rắc rối.", "Tiền không rõ ràng thì thà không nhận."],
    "thien-dong": ["Lúc trẻ ít để dành, về sau mới có dư.", "Tiêu theo cảm xúc, cho mượn dễ. Tiền vào không ít nhưng cuối tháng không nhớ đã đi đâu.", "Để tự động trích tiết kiệm ngay ngày nhận lương."],
    "vu-khuc": ["Có số làm ra tiền và giữ được tiền.", "Hợp kinh doanh, đầu tư lâu dài, tài sản thật. Tính kỹ nên ít bị lừa. Giàu dần chứ không giàu một đêm.", "Đường của mình là bền, nên bỏ qua các mối lời nhanh."],
    "thai-duong": ["Kiếm khá nhưng tiền hay đi cùng lòng tốt.", "Bao bạn bè, giúp người thân, góp việc chung đều hào phóng. Người ngoài tưởng giàu hơn thực tế.", "Mỗi năm đặt trước một khoản để giúp người, hết thì thôi."],
    "thien-co": ["Tiền không đều, đến từ ý tưởng và nghề tay trái.", "Có tháng nhiều tháng ít. Lỗ thường do đổi hướng giữa chừng, dù ban đầu tính đúng.", "Đã chọn cách đầu tư nào thì ghi rõ lúc nào mới được đổi."],
    "thien-phu": ["Tài chính vững, ít khi túng, tài sản tăng đều.", "Hợp gửi tiết kiệm, nhà đất, việc có dòng tiền đều. Thận trọng nên ít lỗ, và cũng ít khi lãi lớn.", "Dành một phần nhỏ để thử, phần còn lại cứ giữ chắc."],
    "thai-am": ["Để dành giỏi, về sau có nhà đất.", "Tiền vào đều và ở lại. Ít khoe nên người khác không biết mình có. Hao vì chiều người thân.", "Tách riêng tiền của mình và tiền lo cho gia đình."],
    "tham-lang": ["Nhiều nguồn thu, có lúc phát bất ngờ, giữ thì khó.", "Kiếm nhanh nhờ quan hệ. Tiêu cũng nhanh vì thích hưởng thụ. Khoản lớn nhất thường đến lúc không ngờ.", "Có tiền bất ngờ thì khóa lại một nửa trước khi vui."],
    "cu-mon": ["Tiền đến từ chuyên môn và lời nói, tăng theo tay nghề.", "Lúc đầu ít, về sau tự định giá được. Rắc rối về tiền hầu hết từ lời hứa miệng.", "Thỏa thuận tiền nong với ai cũng viết ra."],
    "thien-tuong": ["Thu nhập đều, không thiếu, khó giàu nhanh.", "Ít mạo hiểm và tiêu có chừng mực. Hao vì đứng ra bảo lãnh hoặc trả hộ.", "Ai nhờ đứng tên hay bảo lãnh thì xin một ngày suy nghĩ."],
    "thien-luong": ["Tiền chậm mà bền, không hợp đầu cơ.", "Sống tốt bằng nghề của mình. Thử kiếm nhanh thì hay mất. Lúc kẹt thường có người giúp.", "Thấy người khác thắng nhanh, nhớ rằng đường đó không hợp mình."],
    "that-sat": ["Tiền đến từng đợt lớn, giữa các đợt là lúc trống.", "Dám làm nên có lúc rất khá. Khó chịu khi phải giữ tiền nằm yên. Một quyết định nóng có thể mất nhiều tháng công.", "Khi có đợt tiền lớn, để ra đủ sống sáu tháng."],
    "pha-quan": ["Kiếm được nhưng khó giữ, có lần hụt lớn mới khá.", "Có tiền lại dồn vào cái mới. Tiền vào ra đều lớn nên nhìn sôi động mà để dành ít.", "Trước khi làm việc mới, cất riêng phần không được động tới."],
    "thien-phu+tu-vi": ["Có của ăn của để, tiền theo địa vị.", "Nắm được tài sản và biết giữ. Chi lớn cho nhà cửa, đồ tốt. Ít lo thiếu, chỉ lo dừng lại quá sớm.", "Mỗi năm xem lại tài sản một lần, chỗ nào nằm im quá lâu thì tính lại."],
    "tham-lang+tu-vi": ["Tiền vào nhờ quan hệ, ra vì hình thức.", "Có người nâng đỡ nên thu nhập lên sớm. Mức sống cũng lên theo, nên luôn thấy vừa đủ.", "Thu nhập tăng thì giữ mức sống cũ thêm sáu tháng."],
    "thien-tuong+tu-vi": ["Thu nhập khá và ổn, hao vì lo cho người khác.", "Tiền theo vị trí quản lý. Người dưới, người quen nhờ là giúp. Trung niên có tài sản rõ.", "Giúp bằng công việc hoặc cơ hội sẽ bền hơn giúp bằng tiền."],
    "that-sat+tu-vi": ["Kiếm lớn, chơi lớn, thắng thua đều đáng kể.", "Hợp làm chủ hơn nhận lương. Có đợt phát mạnh rồi co lại. Giữ được hay không là do lúc đang thắng.", "Đang thắng thì rút một phần về, đừng dồn hết ván sau."],
    "pha-quan+tu-vi": ["Tiền lên xuống theo việc mình mở ra.", "Mỗi hướng mới tốn vốn trước, có lại sau. Phần lớn áp lực tiền do tự chọn. Đi được đường dài thì khá.", "Chỉ mở một hướng mới khi hướng trước đã tự nuôi được nó."],
    "liem-trinh+thien-phu": ["Tiền chậm mà chắc, giữ kín và giữ tốt.", "Không thích ai biết mình có bao nhiêu. Quản lý chi tiêu chặt. Càng lớn tuổi càng dư.", "Cho một người tin cậy biết mình giữ tiền ở đâu, phòng khi cần."],
    "liem-trinh+tham-lang": ["Tiền đến nhiều ngả, hao vì vui và vì tin nhầm người.", "Dễ gặp lời mời lãi cao. Có khoản mất do nể bạn. Khi dừng được thói quen tiêu lúc hứng thì khá lên ngay.", "Lời mời nào giục quyết trong ngày thì từ chối."],
    "liem-trinh+thien-tuong": ["Thu nhập ổn, tăng theo thâm niên, ít bất ngờ.", "Chi tiêu có kỷ luật. Tiền gắn với công việc chính nên cần giữ việc tốt. Giấy tờ sòng phẳng nên ít mất.", "Tạo thêm một nguồn thu nhỏ ngoài lương."],
    "liem-trinh+that-sat": ["Tiền kiếm bằng mồ hôi, tránh dính tranh chấp.", "Lao động nặng hoặc cạnh tranh mạnh mới có. Khoản mất lớn thường do kiện cáo, đền bù hoặc giận mà bỏ.", "Hợp đồng lớn thì nhờ người rành luật đọc trước."],
    "liem-trinh+pha-quan": ["Tiền đến trong lúc bất ổn, khó tụ lúc trẻ.", "Có lần vốn đi hết vì đổi hướng. Khi tìm được nghề riêng thì tiền vào mạnh. Mua sắm lúc bực là chỗ hao.", "Khoản chi lớn nào nghĩ ra lúc đang bực thì để tuần sau."],
    "thien-phu+vu-khuc": ["Thế tiền bạc rất tốt, kiếm được và giữ được.", "Có đầu óc kinh doanh lẫn tính cẩn thận. Tài sản tăng theo năm. Dễ thành người lo tiền cho cả nhà.", "Nói rõ với gia đình mình lo được đến đâu."],
    "tham-lang+vu-khuc": ["Tiền đến muộn, nhưng đến nhiều.", "Trước đó có bao nhiêu hết bấy nhiêu. Về sau kinh doanh có lộc, có khi phát nhanh. Tham thêm một ván là chỗ dễ mất.", "Đặt sẵn mức lãi đủ để dừng."],
    "thien-tuong+vu-khuc": ["Tiền ổn định, làm ăn có người góp sức.", "Hợp tác tốt thì có lời đều. Cả nể trong tiền bạc là chỗ hao. Trung niên trở đi thoải mái.", "Cho mượn khoản nào thì coi như có thể không lấy lại được."],
    "that-sat+vu-khuc": ["Kiếm tiền giỏi nhưng dễ mất tình vì tiền.", "Đòi rõ, trả rõ, không nhân nhượng. Có tranh chấp với người từng làm chung. Tiền giữ được nhờ cứng rắn.", "Làm chung với người quen thì ghi giấy ngay ngày đầu."],
    "pha-quan+vu-khuc": ["Tiền vào mạnh ra mạnh, có lần về vạch đầu.", "Vốn dồn hết vào việc mới là nguyên nhân chính. Sau lần hụt lớn thì biết giữ hơn. Tài sản bền thường đến muộn.", "Không bao giờ bỏ quá nửa số tiền mình có vào một việc."],
    "thai-am+thai-duong": ["Tiền có mùa, năm nhiều năm ít.", "Có hai nguồn thu thì yên tâm hơn. Lúc vui tiêu thoáng, lúc lo lại siết chặt. Tính theo cả năm mới thấy đúng.", "Lập ngân sách theo năm, đừng theo tháng."],
    "cu-mon+thai-duong": ["Có tiếng rồi mới có tiền, tiền từ tài ăn nói.", "Vài năm đầu công nhiều lợi ít. Khi đã có người biết thì giá tăng nhanh. Hao vì sĩ diện lúc tranh hơn thua.", "Mấy năm đầu giữ chi phí thấp để chờ tên tuổi lớn lên."],
    "thai-duong+thien-luong": ["Đủ sống thoải mái, giàu thì phải chủ động.", "Hay làm giúp rồi ngại nhắc tiền. Uy tín cao nhưng chưa đổi thành thu nhập. Lúc khó luôn có người đỡ.", "Đặt giá cho công của mình và nói ra trước."],
    "thai-am+thien-co": ["Tiền vào nhờ khéo tính, hay xê dịch chỗ để.", "Biết để dành nhưng hay đổi kênh đầu tư. Nhạy với cơ hội nhỏ. Bớt lo lắng thì lời nhiều hơn.", "Mỗi quý chỉ xem lại đầu tư một lần."],
    "cu-mon+thien-co": ["Tự tay làm nên của, đừng tự phá vào lúc đang được.", "Tiền từ chuyên môn hiếm. Lúc khá lại muốn thử thứ khác. Giữ được cái đã ổn là đã hơn nhiều người.", "Mảng nào đang có lãi thì để yên ít nhất một năm."],
    "thien-co+thien-luong": ["Tiền vừa phải, đến từ trí óc và lời khuyên.", "Không tham nên ít mất lớn. Biết cách làm giàu nhưng ít khi bắt tay làm. Thu nhập ổn khi có nghề rõ.", "Tư vấn cho người khác thì thu tiền như một công việc thật."],
    "thai-am+thien-dong": ["Có số được nhờ, tiền tăng dần theo tuổi.", "Gia đình hoặc bạn đời đỡ được phần nào. Tiêu cho nhà cửa, người thương. Về sau có tài sản riêng.", "Dù có người lo, vẫn giữ một khoản đứng tên mình."],
    "cu-mon+thien-dong": ["Tiền hay vướng hiểu lầm, đi chậm thì giữ được.", "Có khoản cho mượn khó đòi, có khoản chia không rõ. Ngại nói chuyện tiền nên thiệt.", "Nhắc chuyện tiền sớm, càng để lâu càng khó mở lời."],
    "thien-dong+thien-luong": ["Đủ dùng, ít sóng gió, khó giàu lớn.", "Bằng lòng với mức vừa phải. Lúc kẹt có người giúp. Tiền rỗi hay nằm yên.", "Tìm hiểu một kênh để tiền rỗi sinh lời, loại ít rủi ro."]
};

exports.LOVE = {
    "tu-vi": ["Cần người mình nể, và cần được nể lại.", "Dễ gặp người có năng lực, cá tính mạnh. Chuyện nhỏ thành to khi ai cũng muốn có tiếng nói cuối.", "Chia rõ việc nào ai quyết, cãi nhau sẽ bớt hẳn."],
    "liem-trinh": ["Yêu đậm, ghen nhiều, hay thử lòng người kia.", "Người bạn đời thẳng và nóng. Giận nhau thì lạnh lâu, ai cũng chờ người kia mở lời.", "Muốn biết điều gì thì hỏi thẳng, đừng thử."],
    "thien-dong": ["Dễ thương nhau, dễ tha thứ, ít ai lo việc lớn.", "Người bạn đời hiền, vui tính, hơi trẻ con. Sống chung êm nhưng tiền bạc, giấy tờ hay để đó.", "Ngồi lại mỗi tháng một buổi bàn chuyện tiền và việc nhà."],
    "vu-khuc": ["Duyên muộn, thương bằng việc làm hơn lời nói.", "Người bạn đời giỏi giang, ít lãng mạn. Hai người gần nhau nhất khi cùng lo một việc.", "Người kia không nói thương thì nhìn xem họ đã làm gì cho mình."],
    "thai-duong": ["Thương hết lòng, buồn nhất khi không được để ý.", "Người bạn đời sôi nổi, rộng rãi, bận việc ngoài. Nhà vui nhưng ít thời gian riêng.", "Giữ một buổi mỗi tuần chỉ có hai người."],
    "thien-co": ["Cần người nói chuyện được, hợp về đầu óc.", "Người bạn đời lanh, trẻ tính hoặc nhỏ tuổi hơn. Hay suy đoán rồi giận chuyện người kia không biết.", "Nghĩ gì về người kia thì hỏi lại trước khi kết luận."],
    "thien-phu": ["Hôn nhân chắc chắn, chọn người để sống lâu.", "Người bạn đời đảm, biết lo, giữ tiền tốt. Yên ổn đến mức có lúc nhạt.", "Thỉnh thoảng làm một việc khác thường ngày cùng nhau."],
    "thai-am": ["Yêu sâu, dễ tủi, cần được quan tâm từng việc nhỏ.", "Người bạn đời dịu dàng, tinh ý. Cả hai giận đều im, nên chuyện nhỏ để thành lớn.", "Đặt luật: buồn thì nói trong ngày."],
    "tham-lang": ["Nhiều người để ý, khó yên khi còn trẻ.", "Người bạn đời có duyên, thích vui. Vài mối trước khi cưới là thường. Cưới muộn thì bền hơn.", "Giữ khoảng cách rõ với người khác phái khi đã có đôi."],
    "cu-mon": ["Thương nhau thật nhưng hay cãi vì lời nói.", "Người bạn đời thẳng, nói nhiều, để ý từng chữ. Cãi xong vẫn sống với nhau, chỉ là mệt.", "Lúc cãi, chỉ nói chuyện đang xảy ra, đừng lôi chuyện cũ."],
    "thien-tuong": ["Hôn nhân đứng đắn, có trách nhiệm với hai bên.", "Người bạn đời chỉn chu, dễ nhìn, thường quen qua bạn bè hoặc chỗ làm. Hai bên gia đình dễ xen vào.", "Chuyện hai vợ chồng thì hai người quyết trước, rồi mới hỏi nhà."],
    "thien-luong": ["Hợp người chín chắn, hơn tuổi hoặc từng trải.", "Người bạn đời biết lo và hay dạy bảo. Có lúc thấy như sống với anh, chị hơn là người yêu.", "Khi người kia than thở, hỏi họ cần nghe hay cần khuyên."],
    "that-sat": ["Gặp là quyết, yêu mạnh, va cũng mạnh.", "Người bạn đời độc lập, nóng. Ở sát nhau cả ngày thì xung khắc, mỗi người có việc riêng thì hợp.", "Để cho nhau khoảng riêng, không coi đó là lạnh nhạt."],
    "pha-quan": ["Tình cảm có lần gãy rồi mới gặp người hợp.", "Người bạn đời khác thường, khó đoán. Lúc đầu cuốn hút, sống chung mới thấy lệch.", "Quen đủ lâu, qua một lần khó khăn cùng nhau rồi hãy cưới."],
    "thien-phu+tu-vi": ["Vợ chồng có của, có vị thế, phải bớt áp đặt.", "Người bạn đời giỏi và có chính kiến. Nhà cửa đàng hoàng. Tình cảm dễ thành chuyện trách nhiệm.", "Hỏi thăm người kia trước khi hỏi việc đã xong chưa."],
    "tham-lang+tu-vi": ["Đường tình nhiều màu, dễ bị chọn vì vẻ ngoài.", "Người bạn đời có sức hút, thích được chiều. Người ngoài hay xen vào.", "Nhìn cách họ cư xử lúc không vui, đừng chỉ nhìn lúc đẹp."],
    "thien-tuong+tu-vi": ["Hai người đều có tự trọng, thương mà ít chịu xin lỗi.", "Người bạn đời tử tế, có uy. Giận nhau vì thái độ nhiều hơn vì việc.", "Ai xin lỗi trước không thua, thử làm người trước một lần."],
    "that-sat+tu-vi": ["Yêu người mạnh, nhà có hai người chỉ huy.", "Người bạn đời quyết đoán, giỏi việc ngoài. Hợp nhau lúc khó, va nhau lúc nhàn.", "Có việc chung để làm cùng thì bớt cãi."],
    "pha-quan+tu-vi": ["Hôn nhân phải làm mới liên tục mới bền.", "Người bạn đời cá tính, không thích khuôn nếp. Có lúc muốn bỏ hết. Vượt qua được thì rất gắn.", "Khi muốn chia tay, chờ qua ba tháng rồi hãy quyết."],
    "liem-trinh+thien-phu": ["Tình cảm kín, lâu bền, ít nói lời hay.", "Người bạn đời nghiêm, đáng tin, lo cho nhà. Bề ngoài lạnh, có việc mới thấy thương.", "Mỗi tuần nói ra một điều mình biết ơn ở người kia."],
    "liem-trinh+tham-lang": ["Dễ say, dễ lầm, chọn người phải rất kỹ.", "Người bạn đời hấp dẫn nhưng phức tạp. Ghen và nghi là chỗ hao sức nhất.", "Hỏi ý bạn thân về người đó, vì lúc yêu mình khó thấy rõ."],
    "liem-trinh+thien-tuong": ["Nghiêm túc, giữ lời, giận thì lạnh lâu.", "Người bạn đời có trách nhiệm, sống theo khuôn. Ít vỡ, nhưng dễ sống chung mà xa nhau.", "Đừng để im lặng quá hai ngày."],
    "liem-trinh+that-sat": ["Hai người đều cứng, thương nhau mà khó ở gần.", "Người bạn đời gan, nóng, chịu khó. Lúc hoạn nạn rất đáng tin. Ngày thường hay hơn thua.", "Chọn trước chuyện nào không bao giờ lôi ra lúc cãi."],
    "liem-trinh+pha-quan": ["Duyên có hợp có tan, cưới muộn thì tốt.", "Người bạn đời khác mình nhiều. Có thể xa nhau một thời gian rồi quay lại.", "Bớt nói câu chia tay lúc giận."],
    "thien-phu+vu-khuc": ["Vợ chồng hợp làm ăn, giàu vật chất hơn lãng mạn.", "Người bạn đời giỏi tiền bạc, rạch ròi. Ít cãi nhau vì tiền, hay thiếu lời ngọt.", "Kỷ niệm và sinh nhật nên nhớ, với người kia nó quan trọng hơn mình nghĩ."],
    "tham-lang+vu-khuc": ["Mối đầu khó thành, cưới muộn thì yên hơn.", "Người bạn đời thực tế, có tham vọng. Tiền là chuyện hai người bàn nhiều nhất.", "Nói rõ mong muốn về tiền trước khi cưới."],
    "thien-tuong+vu-khuc": ["Lấy được người đứng đắn, giúp nhau thật.", "Người bạn đời chỉn chu, biết lo. Hôn nhân yên, có người hai bên giúp. Hay nhịn quá nên không ai biết mình buồn.", "Nói ra lúc còn hơi khó chịu, đừng đợi đến lúc ấm ức."],
    "that-sat+vu-khuc": ["Dễ mâu thuẫn vì tiền và vì lời nói cứng.", "Người bạn đời mạnh mẽ, độc lập. Tiền chung không rõ là cãi. Rõ ràng thì sống được lâu.", "Tách ba khoản: của anh, của em, của chung."],
    "pha-quan+vu-khuc": ["Tình cảm lên xuống theo tiền bạc và công việc.", "Người bạn đời thích thay đổi, tiêu mạnh. Có lần căng đến mức muốn dừng. Cưới muộn đỡ hơn cưới sớm.", "Đang thiếu tiền thì đừng quyết chuyện tình cảm."],
    "thai-am+thai-duong": ["Lúc rất gần lúc rất xa, cần kiên nhẫn.", "Người bạn đời có hai mặt, ngoài vui trong lặng. Lệch giờ giấc hoặc hay xa nhau.", "Báo cho người kia biết hôm nay mình cần yên hay cần nói chuyện."],
    "cu-mon+thai-duong": ["To tiếng rồi thôi, thương nhau không giấu.", "Người bạn đời nói nhiều, tốt bụng. Có thể quen người ở xa hoặc khác văn hóa. Người ngoài tưởng hay cãi nhưng nhà vẫn yên.", "Đừng cãi nhau trước mặt người khác."],
    "thai-duong+thien-luong": ["Gặp người tử tế, hay lo cho mình như người lớn.", "Người bạn đời ngay thẳng, có tiếng tốt. Bận lo việc người khác nên nhà có lúc bị bỏ sau.", "Nói thẳng khi thấy mình bị xếp sau người ngoài."],
    "thai-am+thien-co": ["Tinh tế với nhau, cũng dễ làm nhau tổn thương ngầm.", "Người bạn đời thông minh, dịu, hay nghĩ. Hai người đoán ý nhau nhiều hơn nói.", "Thay câu bóng gió bằng một câu nhờ rõ ràng."],
    "cu-mon+thien-co": ["Cần người đủ lý lẽ, và hay cãi lý với họ.", "Người bạn đời sắc sảo, không dễ chịu thua. Chuyện nhỏ cũng phân đúng sai.", "Tự hỏi mình muốn đúng hay muốn hai người yên."],
    "thien-co+thien-luong": ["Gặp người hiểu biết, sống như bạn và như thầy.", "Người bạn đời hiền, từng trải, cho lời khuyên tốt. Ít sóng gió, có lúc thiếu lửa.", "Cùng học hoặc cùng chơi một thứ mới."],
    "thai-am+thien-dong": ["Tình cảm êm, chiều nhau, hay giận dỗi.", "Người bạn đời đẹp nết, lãng mạn. Thương thì rất ngọt, tủi thì khóc. Việc cứng rắn thì né.", "Chọn một người đứng ra khi có việc khó."],
    "cu-mon+thien-dong": ["Giận nhau vì chuyện nhỏ, để lâu thành xa.", "Người bạn đời ngoài dễ, trong hay nghĩ. Không nói ra là chỗ hỏng.", "Khi người kia bảo không sao mà mặt buồn, hỏi thêm một lần."],
    "thien-dong+thien-luong": ["Gặp người tốt tính, hôn nhân bền và nhẹ.", "Người bạn đời hiền, chăm lo, thường hơn tuổi hoặc chín hơn. Ít cãi, dễ thành quen quá mà bỏ quên nhau.", "Đừng coi sự yên ổn là điều đương nhiên."]
};

// Kết cục chung của từng mặt, theo sức mạnh của cung. Ba biến thể để hai lá số gần nhau không ra cùng một câu.
exports.OUTCOME = {
    career: { good: ["Nhìn cả đời thì đường công việc thuận, có người đỡ lúc cần.", "Nghề nghiệp là chỗ dựa tốt, làm lâu sẽ có vị trí.", "Công việc đi lên khá đều, ít khi mất việc lâu."], mixed: ["Sự nghiệp có đoạn lên đoạn đứng, giữ được nghề thì trung niên vững.", "Có thành công nhưng phải trả bằng công sức nhiều hơn người khác tưởng.", "Lúc thuận lúc nghẽn, phần lớn do chọn đúng hay sai chỗ làm."], hard: ["Hay phải làm lại từ đầu, công sức chưa được trả đúng.", "Đường công việc nhiều chỗ nghẽn, thành muộn hơn bạn cùng lứa.", "Hay gặp người cản hoặc việc đổi giữa chừng, phải bền mới tới."] },
    money: { good: ["Nền tiền bạc tốt, về sau có của để dành rõ.", "Tiền có đường vào và có chỗ ở lại.", "Ít khi lâm cảnh túng, lúc cần thường xoay được."], mixed: ["Có năm dư có năm hụt, cộng lại thì đủ và hơn một chút.", "Tiền không thiếu nhưng không tự dư, phải chủ động giữ.", "Vào khá, ra cũng khá, cuối cùng hơn nhau ở kỷ luật."], hard: ["Chỗ khó nhất là giữ tiền, kiếm thêm chưa giải quyết được.", "Hay có khoản chi bất ngờ kéo tụt phần đã để dành.", "Tiền dễ mất vì tin người hoặc quyết nhanh."] },
    love: { good: ["Đường hôn nhân thuận, gặp được người hợp và giúp được nhau.", "Lập gia đình xong thường khá lên.", "Có va chạm cũng qua, tình nghĩa bền."], mixed: ["Hôn nhân ở mức bình thường, tốt lên hay xấu đi do cách hai người nói chuyện.", "Có quãng rất hợp, có quãng phải nhịn nhau.", "Duyên không thiếu, cái khó là giữ đều."], hard: ["Mối đầu khó thành, về sau chọn người chính xác hơn.", "Dễ gặp người không hợp trước, phải qua một lần buồn.", "Tình cảm hay lệch nhịp hoặc xa cách, không nên cưới vội."] }
};

// Đặt hai cung cạnh nhau để ra kết luận mà đọc riêng từng cung không thấy. Khóa: tông cung thứ nhất + tông cung thứ hai.
exports.CROSS = {
    careerMoney: {
        "good+good": "Làm tốt nghề chính là đủ giàu, không cần tìm thêm việc tay trái.", "good+mixed": "Vị trí thường lên trước thu nhập một nhịp, phải tự đề nghị thì lương mới theo kịp.", "good+hard": "Có chức, có tiếng nhưng tiền không tương xứng, vì giỏi làm mà yếu đòi quyền lợi.",
        "mixed+good": "Tiền kiếm được nhiều hơn mức người ngoài nhìn vào chức danh mà đoán.", "mixed+mixed": "Công việc yên thì tiền yên, đổi việc là thu nhập xáo trộn theo.", "mixed+hard": "Làm đều nhưng tiền không ở lại, chỗ cần sửa là cách tiêu hơn là chỗ làm.",
        "hard+good": "Tiền đến từ kinh doanh, tay nghề riêng hoặc việc ngoài giờ nhiều hơn từ chức vụ.", "hard+mixed": "Nên có một nguồn thu không phụ thuộc vào sếp hay công ty.", "hard+hard": "Hai mặt công việc và tiền kéo nhau xuống cùng lúc, nên khoản dự phòng rất quan trọng."
    },
    moneyHome: {
        "good+good": "Tiền thành nhà đất được, về già có tài sản để lại.", "good+mixed": "Mua nhà được, chỉ tốn thêm vì sửa sang hoặc đổi chỗ.", "good+hard": "Kiếm được nhưng nhà đất hay vướng giấy tờ, tranh chấp, mua xong mới thấy lỗi.",
        "mixed+good": "Tiền mặt không nhiều nhưng nhà đất giữ được giá, có tiền thì nên nghĩ tới nơi ở trước.", "mixed+mixed": "Có nhà bằng tích lũy từ từ, khoảng trung niên mới yên chỗ.", "mixed+hard": "Hay chuyển chỗ hoặc nhà cửa hư hỏng, tiền để dành hao vào đó.",
        "hard+good": "Tiền mặt khó giữ, gửi vào nhà đất thì lại giữ được.", "hard+mixed": "Mua nhà sớm quá sức sẽ thành gánh nặng, nên chờ thu nhập đều.", "hard+hard": "Tiền và nhà đều khó yên, tránh vay lớn để mua."
    },
    selfTravel: {
        "good+good": "Ở đâu cũng sống được, đi xa còn khá hơn.", "good+mixed": "Ở nhà hay đi xa đều được, quan trọng là làm đúng việc.", "good+hard": "Ở chỗ quen thì mạnh, ra nơi lạ dễ bị bắt nạt hoặc hụt việc.",
        "mixed+good": "Rời nơi quen thì khá lên rõ, quý nhân thường là người ở ngoài gia đình.", "mixed+mixed": "Môi trường ảnh hưởng nhiều, vào nhóm tốt thì tốt theo.", "mixed+hard": "Đi xa lập nghiệp vất vả, nên có người quen ở đó trước khi đi.",
        "hard+good": "Khổ lúc ở gần nhà, đổi môi trường là đổi được vận.", "hard+mixed": "Tuổi trẻ thiếu người dẫn, gặp được một người tốt thì khác hẳn.", "hard+hard": "Phải tự lo gần như mọi thứ, bù lại sức chịu đựng hơn người."
    },
    loveSelf: {
        "good+good": "Bản thân ổn và người bạn đời cũng tốt, nhà là chỗ nghỉ thật sự.", "good+mixed": "Người bạn đời giúp mình điềm hơn, nhiều việc nhờ họ mà thành.", "good+hard": "Người kia là chỗ tựa, có họ thì bớt khổ hẳn.",
        "mixed+good": "Giỏi việc ngoài, về nhà lại vụng, hay để người kia chờ.", "mixed+mixed": "Tâm trạng của mình hôm đó quyết định nửa không khí trong nhà.", "mixed+hard": "Lúc áp lực hay trút lên người thân nhất.",
        "hard+good": "Việc gì cũng làm được, riêng chuyện tình cảm thì chậm và hay chọn sai.", "hard+mixed": "Hay yêu người cần mình cứu, rồi mệt.", "hard+hard": "Phải thương được mình trước, nếu không sẽ chọn người chỉ vì sợ một mình."
    },
    healthMind: {
        "good+good": "Người khỏe và đầu óc yên, dễ sống thọ.", "good+mixed": "Thân khỏe hơn tâm, mệt thường do nghĩ.", "good+hard": "Khám không ra bệnh nhưng vẫn mệt, gốc là lo buồn kéo dài.",
        "mixed+good": "Sức vừa phải, nhờ tính thoải mái nên hồi phục nhanh.", "mixed+mixed": "Nếp sinh hoạt đều thì khỏe, lệch vài tuần là thấy ngay.", "mixed+hard": "Căng thẳng là thứ làm yếu người trước tiên, giấc ngủ báo hiệu sớm nhất.",
        "hard+good": "Sức khỏe hay trục trặc nhưng tinh thần tốt nên vượt qua được.", "hard+mixed": "Hay cố rồi mới nghỉ, đau rồi mới chịu dừng.", "hard+hard": "Thân và tâm cùng dễ mệt, không nên sống kiểu dồn sức rồi nghỉ bù."
    }
};

// [kết luận, giải thích, rút ra cho mình], khóa: tông Phụ Mẫu + tông Nô Bộc.
exports.FAMILY = {
    "good+good": ["Trong nhà có người đỡ, ra ngoài có bạn tốt.", "Cha mẹ giúp được và bạn bè cũng thật lòng. Khó khăn lớn hiếm khi phải chịu một mình.", "Quan hệ tốt cũng cần chăm, chủ động hỏi thăm trước khi cần nhờ."],
    "good+mixed": ["Nhà là chỗ dựa chắc hơn bạn bè.", "Cha mẹ thương và lo cho. Bạn bè thì đông nhưng lúc khó chỉ còn vài người.", "Đếm xem ai đã có mặt lúc mình khó, giữ kỹ những người đó."],
    "good+hard": ["Tin gia đình thì đúng, tin bạn thì phải chọn.", "Cha mẹ là nơi quay về được. Bạn bè, cộng sự lại hay làm hao tiền hoặc nói sau lưng.", "Chuyện tiền và chuyện riêng, kể với người nhà trước."],
    "mixed+good": ["Bạn bè hiểu mình hơn người nhà.", "Với cha mẹ thương nhưng khác ý, nói vài câu là lệch. Bù lại có bạn thân như ruột thịt.", "Với cha mẹ, kể việc đã làm xong thay vì xin ý kiến."],
    "mixed+mixed": ["Tình cảm với ai cũng ở mức vừa, gần hay xa do mình.", "Cha mẹ lo theo cách của họ, bạn bè đến rồi đi theo từng quãng đời. Ít người ghét, cũng ít người thật thân.", "Chọn hai, ba người và dành thời gian đều cho họ."],
    "mixed+hard": ["Phải cẩn thận nhất với bạn bè và người làm chung.", "Gia đình không giúp nhiều nhưng không hại. Người ngoài thì có lần làm mình thiệt.", "Làm chung thì có giấy, thân đến mấy cũng vậy."],
    "hard+good": ["Ít nhờ được cha mẹ, nhưng bạn bè là gia đình thứ hai.", "Sớm phải tự lo hoặc sống xa nhà. Quý nhân của đời mình là người ngoài.", "Không cần chờ cha mẹ hiểu mới sống theo ý mình."],
    "hard+mixed": ["Tự lập sớm, quan hệ với cha mẹ có khoảng cách.", "Có điều muốn nói với nhau mà khó mở lời. Bạn bè đỡ được phần nào.", "Có những việc cha mẹ không cho được vì chính họ cũng thiếu."],
    "hard+hard": ["Đường tình thân vất vả, phần lớn phải tự đứng.", "Cha mẹ khó giúp, bạn bè lại không bền. Vì vậy thường mạnh hơn và cũng khó tin người hơn.", "Tin lại từng chút một, bắt đầu bằng việc nhỏ."]
};

// Nói thêm về anh chị em.
exports.SIBLING = { good: "Anh chị em hòa thuận, có việc là giúp.", mixed: "Anh chị em mỗi người một nếp, có việc lớn mới ngồi lại.", hard: "Anh chị em dễ lệch ý, nhất là khi động đến tiền hoặc tài sản chung." };

exports.HEALTH_HEAD = { good: ["Sức khỏe là vốn tốt, ốm đau thường mau qua.", "Thể chất khá, ít lo bệnh nặng.", "Cơ thể bền, hồi phục nhanh."], mixed: ["Sức khỏe trung bình, lên xuống theo nếp sống.", "Không yếu, nhưng không chịu được kiểu sống thất thường.", "Khỏe khi đều đặn, mệt khi dồn việc."], hard: ["Sức khỏe là chỗ phải để ý hơn người khác.", "Cơ thể hay báo mệt trước khi mình chịu nghỉ.", "Dễ đau vặt hoặc va chạm, cần sống chậm lại một chút."] };
exports.HEALTH_TIP = { good: "Đang khỏe là lúc dễ chủ quan nhất. Giữ được giờ ngủ là giữ được phần lớn.", mixed: "Để ý lần gần nhất mình ốm: mấy tuần trước đó đã ngủ và ăn thế nào?", hard: "Xếp lịch nghỉ trước như xếp lịch làm, đừng đợi mệt mới nghỉ." };

// Khi cung không có chính tinh.
exports.EMPTY_NOTE = {
    self: "Nét này không lộ ngay từ đầu. Tính tình đổi khá nhiều theo nơi ở và người ở gần.", career: "Hướng nghề không rõ từ đầu, phải thử vài chỗ mới thấy.", money: "Tiền ít khi đến từ một nguồn cố định.", love: "Duyên đến chậm, hình mẫu người mình hợp cũng thay đổi theo tuổi."
};
exports.RESERVE = ["Người khác tả mình rất khác nhau, tùy họ gặp mình ở đâu.", "Vào chỗ mới hòa nhập nhanh nhưng ít ai biết mình thật sự nghĩ gì."];

// Nửa sau cuộc đời (cung an Thân) và mức hợp giữa mình với hoàn cảnh (Mệnh, Cục).
exports.SECOND_HALF = {
    "Mệnh": ["Trẻ thế nào, già vẫn thế, tính khó đổi.", "Mọi chuyện trong đời phần lớn do mình tự quyết. Ít đổ lỗi cho ai được, và cũng ít ai kéo mình xuống được."],
    "Phúc Đức": ["Càng về sau càng cần yên, bớt cần hơn thua.", "Sau ba mươi lăm tuổi, chuyện gia đình, họ hàng và tinh thần nặng hơn danh lợi. Lòng yên thì việc khác tự thuận."],
    "Quan Lộc": ["Nửa sau cuộc đời xoay quanh công việc.", "Có việc hợp thì mọi thứ khác ổn theo, mất việc hợp thì thấy mất cả phương hướng. Dễ bỏ quên người nhà vì bận."],
    "Thiên Di": ["Nửa sau cuộc đời ở ngoài nhiều hơn ở nhà.", "Hay đi, hay đổi chỗ, hoặc làm việc với người ở xa. Nơi mình chọn để sống ảnh hưởng rất lớn đến hậu vận."],
    "Tài Bạch": ["Càng về sau càng nặng chuyện tiền.", "Sau ba mươi lăm tuổi, các quyết định lớn đều dính tới tiền. Có tiền thì yên tâm, thiếu tiền thì mọi quan hệ đều căng."],
    "Phu Thê": ["Lấy ai sẽ quyết định nửa sau cuộc đời.", "Hôn nhân tốt thì mọi việc lên theo, hôn nhân tệ thì giỏi mấy cũng mệt. Đây là lựa chọn nên kỹ nhất đời."]
};
exports.FIT = {
    "same": "Sống khá thuận với hoàn cảnh, ít cảm giác lạc chỗ.", "source-generates-target": "Hay cho đi nhiều hơn nhận lại, công lao người khác biết muộn.", "target-generates-source": "Có số được nâng đỡ, lúc bí thường xuất hiện người hoặc dịp giúp.",
    "source-controls-target": "Phải tự tay xoay chuyển hoàn cảnh, mệt nhưng làm chủ được.", "target-controls-source": "Tuổi trẻ bị hoàn cảnh ép nhiều, càng lớn càng dễ thở.", "neutral": "Hoàn cảnh không giúp cũng không cản, được bao nhiêu là do mình."
};

// Chỗ dựa lớn nhất và chỗ hao sức nhất trong đời.
exports.ANCHOR = {
    "Mệnh": ["Chỗ dựa lớn nhất là chính mình. Có năng lực thật, đặt vào đâu cũng xoay xở được.", "Chỗ hao sức nhất là chính tính mình. Nhiều việc hỏng do nóng, do lo hoặc do nghĩ quá, chứ hoàn cảnh không đến nỗi."],
    "Phụ Mẫu": ["Chỗ dựa lớn nhất là cha mẹ và người trên. Nghe họ một chút thì đỡ đi đường vòng.", "Chỗ hao sức nhất là chuyện với cha mẹ hoặc cấp trên. Khác ý lâu ngày, nói ra thì cãi mà im thì nặng lòng."],
    "Phúc Đức": ["Chỗ dựa lớn nhất là phúc nhà và tinh thần vững. Nhiều lần tưởng hỏng lại qua được.", "Chỗ hao sức nhất là trong đầu. Lo trước quá nhiều, chuyện chưa xảy ra đã mệt."],
    "Điền Trạch": ["Chỗ dựa lớn nhất là nhà cửa, tài sản. Có chỗ ở yên là làm gì cũng tự tin.", "Chỗ hao sức nhất là nhà đất. Hay vướng giấy tờ, sửa chữa hoặc tranh chấp, mua bán phải thật kỹ."],
    "Quan Lộc": ["Chỗ dựa lớn nhất là nghề nghiệp. Gặp chuyện gì, còn việc là còn đứng được.", "Chỗ hao sức nhất là công việc. Bỏ công nhiều mà kết quả đến chậm, hay phải làm lại."],
    "Nô Bộc": ["Chỗ dựa lớn nhất là bạn bè, cộng sự. Việc lớn trong đời thường nhờ người quen mà thành.", "Chỗ hao sức nhất là bạn bè và người dưới. Tin nhanh, giúp nhiều, nhận lại ít."],
    "Thiên Di": ["Chỗ dựa lớn nhất nằm ở bên ngoài. Đi xa, gặp người mới thì vận mở ra.", "Chỗ hao sức nhất là lúc ra ngoài. Nơi lạ hay gặp trở ngại, đi xa phải chuẩn bị kỹ."],
    "Tật Ách": ["Chỗ dựa lớn nhất là sức khỏe và khả năng qua nạn. Ngã rồi dậy nhanh hơn người khác.", "Chỗ hao sức nhất là sức khỏe. Làm được nhiều hay ít phụ thuộc vào việc có biết nghỉ không."],
    "Tài Bạch": ["Chỗ dựa lớn nhất là khả năng kiếm tiền. Ở đâu cũng tìm ra cách sống được.", "Chỗ hao sức nhất là tiền. Vào được mà không ở lại, hay có khoản mất bất ngờ."],
    "Tử Tức": ["Chỗ dựa lớn nhất là con cái và những gì tự tay gây dựng. Về già được nhờ.", "Chỗ hao sức nhất là chuyện con cái hoặc việc gây dựng dài hơi. Chờ lâu, lo nhiều."],
    "Phu Thê": ["Chỗ dựa lớn nhất là người bạn đời. Có đôi rồi mọi thứ vững hơn.", "Chỗ hao sức nhất là tình cảm. Chọn người chưa hợp hoặc giữ một mối đã mệt quá lâu."],
    "Huynh Đệ": ["Chỗ dựa lớn nhất là anh chị em và người cùng lứa. Hợp sức thì việc gì cũng nhẹ.", "Chỗ hao sức nhất là chuyện anh chị em. Dễ so bì hoặc phải gánh phần của người khác."]
};

// Khi khiếu và kết quả trái nhau thì nói rõ, để hai câu đứng cạnh nhau không mâu thuẫn.
exports.BRIDGE = {
    career: { talented: "Năng lực thì có, chỗ thiếu là thời và người đỡ.", lifted: "Tính vốn dễ gặp trắc trở, nhưng có người đỡ nên kết quả khá hơn." },
    money: { talented: "Khiếu tiền bạc thì tốt, nhưng có nhiều thứ phá nên kết quả kém hơn khiếu.", lifted: "Tính tiêu tiền là vậy, nhưng nguồn vào mạnh nên thực tế khá hơn." },
    love: { talented: "Người gặp được thường tốt, cái khó nằm ở thời điểm và hoàn cảnh.", lifted: "Có sóng gió vì tính hai người, nhưng tình nghĩa đủ để qua được." }
};
exports.TALENTED = {
    career: ["tu-vi", "thien-phu", "thien-tuong", "thien-luong", "vu-khuc", "thien-phu+tu-vi", "tham-lang+tu-vi", "that-sat+tu-vi", "thien-phu+vu-khuc", "thien-tuong+vu-khuc", "liem-trinh+thien-phu", "thai-duong+thien-luong"],
    money: ["vu-khuc", "thien-phu", "thai-am", "tu-vi", "thien-tuong", "thien-phu+tu-vi", "thien-phu+vu-khuc", "thien-tuong+vu-khuc", "liem-trinh+thien-phu", "liem-trinh+thien-tuong", "thien-tuong+tu-vi", "thai-am+thien-dong"],
    love: ["thien-phu", "thien-tuong", "thien-luong", "thien-dong", "thien-dong+thien-luong", "thien-tuong+vu-khuc", "thai-duong+thien-luong", "thien-co+thien-luong", "liem-trinh+thien-phu", "thien-phu+tu-vi", "thien-phu+vu-khuc"]
};
exports.ROUGH = {
    career: ["pha-quan", "liem-trinh+tham-lang", "liem-trinh+pha-quan", "liem-trinh+that-sat", "pha-quan+vu-khuc", "tham-lang+vu-khuc", "cu-mon+thien-dong"],
    money: ["pha-quan", "that-sat", "thien-dong", "tham-lang", "thien-co", "pha-quan+vu-khuc", "liem-trinh+tham-lang", "liem-trinh+pha-quan", "pha-quan+tu-vi", "cu-mon+thien-dong"],
    love: ["pha-quan", "that-sat", "cu-mon", "tham-lang", "liem-trinh", "liem-trinh+tham-lang", "liem-trinh+that-sat", "liem-trinh+pha-quan", "that-sat+vu-khuc", "pha-quan+vu-khuc", "tham-lang+vu-khuc", "pha-quan+tu-vi", "cu-mon+thien-dong", "cu-mon+thien-co"]
};

// Lý do cụ thể khiến một năm tốt hoặc xấu, theo từng mặt.
exports.CAUSE = {
    "Quan Lộc": { "Hóa Lộc": "được tăng lương hoặc có lời mời tốt", "Lộc Tồn": "việc ổn và thu nhập chắc", "Hóa Quyền": "được giao quyền hoặc lên vị trí", "Hóa Khoa": "được ghi nhận, thi cử và xét duyệt thuận", "Thiên Mã": "đổi chỗ làm hoặc hay đi công tác", "Hóa Kỵ": "dễ bị hiểu lầm, giấy tờ sai sót, việc phải làm lại", "Kình Dương": "dễ va với cấp trên hoặc đối thủ", "Đà La": "việc kéo dài, chờ mãi chưa chốt", other: "áp lực nhiều, dễ nản" },
    "Tài Bạch": { "Hóa Lộc": "có thêm nguồn thu", "Lộc Tồn": "tiền vào đều và để dành được", "Hóa Quyền": "tự quyết được chuyện tiền, làm ăn có đà", "Hóa Khoa": "có người giúp vốn hoặc được trả đúng công", "Thiên Mã": "tiền đến từ chỗ xa hoặc việc đi lại", "Hóa Kỵ": "tiền dễ kẹt, nợ khó đòi, giấy tờ sai", "Kình Dương": "dễ mất tiền vì quyết vội hoặc tranh chấp", "Đà La": "khoản thu bị kéo dài, tiền về chậm", other: "có khoản chi ngoài dự tính" },
    "Phu Thê": { "Hóa Lộc": "hai người dễ chiều nhau, có người tốt để ý", "Lộc Tồn": "yên ấm, hợp tính chuyện lâu dài", "Hóa Quyền": "dám quyết chuyện lớn cùng nhau", "Hóa Khoa": "nói chuyện dễ hiểu nhau, có người tốt giới thiệu", "Thiên Mã": "hay xa nhau vì công việc", "Hóa Kỵ": "dễ hiểu lầm và nghi nhau", "Kình Dương": "dễ cãi to vì lời nói nóng", "Đà La": "giận ngầm kéo dài", other: "có chuyện buồn hoặc phải lo cho nhau" },
    "Tật Ách": { "Hóa Lộc": "người khỏe, ăn ngủ tốt", "Lộc Tồn": "sức bền, ít ốm", "Hóa Quyền": "có sức làm việc", "Hóa Khoa": "có bệnh cũng gặp đúng thầy", "Thiên Mã": "đi lại nhiều nên mau mệt", "Hóa Kỵ": "bệnh cũ dễ quay lại, hay mất ngủ", "Kình Dương": "dễ va chạm, đứt tay, té xe", "Đà La": "đau nhức dai dẳng", other: "dễ xuống sức vì lo buồn" },
    "Điền Trạch": { "Hóa Lộc": "mua bán có lời", "Lộc Tồn": "giữ được nhà, được đất", "Hóa Quyền": "tự quyết được việc nhà đất", "Hóa Khoa": "giấy tờ thuận", "Thiên Mã": "dễ chuyển chỗ ở", "Hóa Kỵ": "giấy tờ dễ vướng", "Kình Dương": "dễ tranh chấp", "Đà La": "thủ tục kéo dài", other: "nhà có việc phải sửa hoặc phải lo" }
};

// Lời khuyên mềm cho năm đang xem, theo mặt kém nhất và mặt tốt nhất của năm.
exports.YEAR_TIP = {
    "Quan Lộc": ["Có dịp tốt về công việc thì mạnh dạn nhận.", "Việc ở chỗ làm nên xác nhận bằng tin nhắn hoặc email, và để cơn bực qua rồi hãy trả lời."],
    "Tài Bạch": ["Tiền vào khá thì cất phần để dành trước.", "Khoản chi lớn hoặc cho vay nên để qua vài ngày rồi quyết."],
    "Phu Thê": ["Hợp để nói chuyện tương lai với người mình thương.", "Lúc giận nên hẹn giờ nói chuyện lại, đừng im luôn."],
    "Tật Ách": ["Đang khỏe, hợp bắt đầu một thói quen vận động.", "Đi đường chậm lại, ngủ đủ, người mệt lâu thì đi khám."]
};
exports.YEAR_TIP_YOUNG = { "Quan Lộc": ["Đang có đà học, thử sức với việc khó hơn một chút.", "Học hành nên chia nhỏ mỗi ngày, có người lớn ngồi cùng."], "Tài Bạch": ["Hợp tập cho con biết để dành tiền quà.", "Đồ đạc nên dán tên, dễ rơi mất."], "Phu Thê": ["Khuyến khích con rủ bạn về nhà chơi.", "Con buồn chuyện bạn bè thì nên hỏi nhẹ và nghe hết."], "Tật Ách": ["Đang khỏe, hợp học bơi hoặc chơi một môn thể thao.", "Để ý giấc ngủ của con và lúc con chạy xe, leo trèo."] };
exports.YEAR_TIP_OLD = { "Quan Lộc": ["Có người hỏi ý kiến thì cứ góp, lời mình đang có trọng lượng.", "Việc chung nên để người trẻ làm, mình góp ý là đủ."], "Tài Bạch": ["Hợp thu xếp giấy tờ, tài sản cho rõ ràng.", "Người lạ hỏi chuyện tiền bạc thì gọi con cháu trước."], "Phu Thê": ["Hợp đi chơi xa cùng nhau hoặc cùng con cháu.", "Thấy buồn thì gọi cho con cháu, bạn cũ, đừng giữ một mình."], "Tật Ách": ["Đang khỏe, giữ nếp đi bộ mỗi ngày.", "Đi đứng cẩn thận, khám định kỳ đúng hẹn."] };

exports.PALACE_STATE = { good: ["thuận, nhờ được", "khá tốt", "là chỗ mạnh"], mixed: ["lúc được lúc không", "ở mức trung bình", "có thuận có nghẽn"], hard: ["nhiều trở ngại", "là chỗ yếu", "khó như ý lúc đầu"] };
exports.BLOCK = { both: "Hay phải làm lại lần hai mới thành.", early: "Trước ba mươi tuổi hay trắc trở, sau đỡ dần.", late: "Kết quả đến chậm, ngoài trung niên mới rõ." };

exports.DECADE_HEAD = {
    good: ["Mười năm thuận, làm việc lớn được.", "Quãng này có đà, công sức bỏ ra được trả lại.", "Mười năm có người đỡ, khó khăn cũng qua nhanh."],
    mixed: ["Mười năm có lên có xuống, hơn nhau ở chỗ chọn đúng năm.", "Quãng này được việc nhưng tốn sức.", "Mười năm vừa làm vừa sửa, không quá tốt cũng không quá xấu."],
    hard: ["Mười năm vất vả, giữ được nền là tốt.", "Quãng này nhiều việc ngoài ý muốn, phải đi chậm.", "Mười năm thử sức, qua được thì vững hơn hẳn."]
};
exports.DECADE_EMPTY = ["Quãng này chưa có hướng rõ, tốt xấu theo nơi ở và người đi cùng.", "Công việc và chỗ ở hay thay đổi, nên giữ mọi thứ ở mức vừa phải.", "Khó đoán trước, có người đáng tin bên cạnh thì đỡ nhiều."];
exports.SIDE_YEAR = { good: "Việc này dễ thành.", mixed: "Việc này được nhưng tốn công.", hard: "Việc này nên tính kỹ trước khi làm." };
exports.QUIET_MONTH = { good: ["Mọi việc yên ổn.", "Tháng bình yên, làm việc thuận.", "Không có gì đáng lo.", "Hợp tính việc dài hạn."], mixed: ["Tháng bình thường.", "Ít biến động.", "Công việc đều đều.", "Hợp thu xếp việc nhỏ.", "Không có việc lớn."], hard: ["Ít việc mới, còn việc tồn phải lo.", "Việc cũ dễ quay lại.", "Nên giữ mức cũ, chưa mở thêm việc.", "Giữ lời nói và tiền bạc cẩn thận."] };

// Khi nền của cung và kết quả trái chiều nhau, dùng để nối hai phần cho khỏi mâu thuẫn.
exports.TURN = { good: "Tuy vậy, ", mixed: "Tuy vậy, ", hard: "Bù lại, " };
exports.SIDE_LABEL = { good: "Mặt phải để ý: ", mixed: "Mặt phải để ý: ", hard: "Mặt được: " };
exports.SIDE_ONLY = { good: "Có người đỡ nên chuyện khó rồi cũng qua.", mixed: "", hard: "Cái tốt có sẵn nhưng hay bị cản, kết quả đến chậm." };
exports.SIBLING_TURN = { good: "Anh chị em hay cãi nhau nhưng có việc vẫn giúp.", hard: "Anh chị em thương nhau nhưng khó đỡ đần được nhiều." };
exports.CHILDREN = { good: "Về sau được nhờ con.", mixed: "", hard: "Chuyện con cái phải lo nhiều hơn người khác." };

// Quãng mười năm mà câu chung không hợp với mức thuận, khó. [câu ngắn, câu dài]
exports.DECADE_TURN = {
    "Tài Bạch": {
        mixed: ["Tập trung kiếm tiền và quản lý tài sản. Thu tăng mà chi cũng tăng.", "Giai đoạn này tập trung kiếm tiền và quản lý tài sản. Thu tăng mà chi cũng tăng."],
        hard: ["Lo chuyện tiền là chính. Tiền vào ra thất thường, dễ có khoản hụt.", "Giai đoạn này lo chuyện tiền là chính. Tiền vào ra thất thường, dễ có khoản hụt."]
    },
    "Tật Ách": {
        good: ["Sức khỏe là chuyện chính, nhìn chung ổn. Công việc nên bớt dần cho vừa sức.", "Giai đoạn này sức khỏe là chuyện chính, nhìn chung ổn. Công việc nên bớt dần cho vừa sức."]
    }
};

// Lời rút ra theo tuổi, khi lời dành cho người đang đi làm không còn hợp.
exports.TAKEAWAY_YOUNG = {
    career: "Cho thử nhiều môn, nhiều hoạt động, rồi để ý việc nào làm mà quên cả giờ.",
    money: "Tập giữ tiền tiêu vặt và ghi lại đã tiêu vào đâu.",
    love: "Tập nói ra khi buồn và nghe người khác nói hết câu.",
    health: "Giữ giờ ngủ cố định, thiếu ngủ vài hôm là yếu đi thấy rõ."
};
exports.TAKEAWAY_OLD = {
    career: "Nghề đã làm cả đời thì nên dạy lại cho con cháu, để lâu dễ mất.",
    money: "Giấy tờ nhà đất, sổ tiết kiệm để một chỗ và cho một người trong nhà biết.",
    love: "Nếu còn hai vợ chồng thì mỗi ngày ngồi nói chuyện với nhau một lúc."
};
exports.TAKEAWAY_BLOCKED = "Chỗ mới chắc chắn rồi hãy rời chỗ cũ.";
exports.LATER = {
    self: "Tuổi này tính nết còn đang hình thành, những nét dưới đây sẽ rõ dần khi lớn.",
    career: "Phần này nói về sau này, khi đã đi làm.",
    money: "Phần này nói về sau này, khi đã tự kiếm tiền.",
    love: "Phần này nói về sau này, khi đã trưởng thành."
};

// Năm mà việc chính rơi đúng vào mặt đang xét nhưng sao trong năm không nghiêng về tốt hay xấu.
exports.YEAR_FOCUS = {
    "Quan Lộc": ["công việc có thay đổi nhưng không lớn.", "Có việc mới hoặc vị trí mới thì xem kỹ rồi nhận."],
    "Tài Bạch": ["tiền vào ra nhiều hơn mọi năm, tính lại thì ngang nhau.", "Ghi lại khoản lớn để cuối năm khỏi thắc mắc."],
    "Phu Thê": ["tình cảm có việc phải bàn, tốt hay xấu do hai người.", "Người độc thân dễ gặp người mới, người đã cưới có việc chung phải quyết."],
    "Tật Ách": ["sức khỏe cần để ý hơn mọi năm, nhưng chưa thấy điều đáng lo.", "Ăn ngủ đúng giờ là đủ."]
};
exports.DECADE_TIP = {
    young: "Tuổi này việc chính là học và giữ sức khỏe.",
    old: "Giữ nếp sinh hoạt đều, việc nặng để con cháu làm.",
    good: "Việc lớn định làm từ lâu thì nên làm trong quãng này, năm hợp nhất còn lại là {year}.",
    mixed: "Chọn một, hai việc quan trọng nhất, năm hợp nhất còn lại là {year}.",
    hard: "Tránh vay lớn và đổi hướng đột ngột, giữ sức cho quãng sau.",
    better: "Việc lớn mới thì để sau {age} tuổi, quãng đó thuận hơn.",
    worse: "Việc lớn nên xong trước {age} tuổi, vì quãng sau khó hơn.",
    same: "Làm xong việc đang dở rồi hãy mở việc mới."
};
exports.LOOK_BACK = "Nhìn lại cả đời thì như sau.";
