// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Vietnamese, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['Chào chú! Chú khỏe không?', 'Hello, sir! How are you?'], ['Bạn tên gì?', "What's your name? (to a friend)"], ['Dạ, cảm ơn cô.', "Thank you, ma'am."], ['Tôi rất vui.', "I'm very happy."]),
  S('getting-by', ['Tôi không biết nói tiếng Việt.', "I can't speak Vietnamese."], ['Làm ơn nói chậm thôi.', 'Please speak slowly.'], ['Cái này nghĩa là gì?', 'What does this mean?'], ['Tôi hiểu một chút.', 'I understand a little.']),
  S('numbers', ['Ba trăm năm mươi.', 'Three hundred and fifty.'], ['Tôi hai mươi hai tuổi.', "I'm twenty-two."], ['Mười tám.', 'Eighteen.'], ['Bốn ngàn.', 'Four thousand.']),
  S('money', ['Cái này rẻ quá!', 'This is so cheap!'], ['Hai triệu đồng.', 'Two million dong.'], ['Trả tiền mặt được không?', 'Can I pay in cash?'], ['Cái đó bao nhiêu?', 'How much is that one?']),
  S('want-have-can', ['Tôi cần nước.', 'I need water.'], ['Tôi không có thời gian.', "I don't have time."], ['Tôi muốn ngồi đây.', 'I want to sit here.'], ['{>Anh|Chị} thích cái này không?', 'Do you like this one?']),
  S('question-words', ['Ai muốn đi?', 'Who wants to go?'], ['Tại sao không?', 'Why not?'], ['Cái đó của tôi.', 'That one is mine.'], ['{>Anh|Chị} thích cái nào?', 'Which one do you like?']),
  S('cafe', ['Một ly trà nóng không đường.', 'A hot tea without sugar.'], ['Cho tôi hai ly cà phê đen.', 'Two black coffees, please.'], ['Em ơi, tính tiền!', 'Excuse me, the bill, please!'], ['Tôi không uống bia.', "I don't drink beer."]),
  S('food', ['Tôi không đói.', "I'm not hungry."], ['Cho tôi một tô phở gà.', 'A bowl of chicken pho, please.'], ['Cơm tấm ở đây ngon lắm.', 'The broken rice here is very good.'], ['Món này cay quá!', 'This dish is too spicy!']),
  S('market', ['Hai ký xoài bao nhiêu tiền?', 'How much are two kilos of mangoes?'], ['Cái áo này nhỏ quá.', 'This shirt is too small.'], ['Có cái nào rẻ hơn không?', 'Do you have a cheaper one?'], ['Tôi không thích màu đỏ.', "I don't like red."]),
  S('directions', ['Khách sạn đối diện chợ.', 'The hotel is across from the market.'], ['Quẹo phải ở đèn đỏ.', 'Turn right at the traffic light.'], ['Ngân hàng có gần đây không?', 'Is the bank near here?'], ['Nhà thờ ở góc đường.', 'The church is at the corner.']),
  S('transport', ['Tôi muốn mua hai vé đi Huế.', 'I want to buy two tickets to Hue.'], ['Mấy giờ tàu chạy?', 'What time does the boat leave?'], ['Tôi đi bằng xe đạp.', 'I go by bicycle.'], ['Dừng ở bến xe.', 'Stop at the bus station.']),
  S('airport', ['Vali của tôi màu đen.', 'My suitcase is black.'], ['Chuyến bay lúc chín giờ.', 'The flight is at nine.'], ['Tôi ở đây ba tuần.', "I'm staying three weeks."], ['Tôi bị mất hộ chiếu.', "I've lost my passport."]),
  S('hotel', ['Phòng này ồn quá.', 'This room is too noisy.'], ['Tôi muốn ở thêm một đêm.', 'I want to stay one more night.'], ['Máy lạnh không chạy.', "The air conditioning doesn't work."], ['Ở đây có nước nóng không?', 'Is there hot water here?']),
  S('about-you', ['Tôi là bác sĩ.', "I'm a doctor."], ['Tôi học tiếng Việt hai năm rồi.', "I've been learning Vietnamese for two years."], ['{>Anh|Chị} có thích Sài Gòn không?', 'Do you like Saigon?'], ['Bạn tôi là người Anh.', 'My friend is English.']),
  S('family', ['Anh trai tôi có ba đứa con.', 'My older brother has three children.'], ['Mẹ tôi sáu mươi tuổi.', 'My mother is sixty.'], ['Em gái tôi chưa có gia đình.', "My younger sister isn't married yet."], ['Vợ tôi là người Việt.', 'My wife is Vietnamese.']),
  S('free-time', ['Tôi không biết bơi.', "I can't swim."], ['Tôi thích đọc sách.', 'I like reading.'], ['Ngày mai {>anh|chị} rảnh không?', 'Are you free tomorrow?'], ['Mình đi xem phim đi.', "Let's go and see a film."]),
  S('days', ['Ngày mai là thứ sáu.', 'Tomorrow is Friday.'], ['Tháng sau tôi đi Hà Nội.', "Next month I'm going to Hanoi."], ['Hôm qua là chủ nhật.', 'Yesterday was Sunday.'], ['Năm nay tôi ba mươi tuổi.', "This year I'm thirty."]),
  S('telling-time', ['Bốn giờ rưỡi.', 'Half past four.'], ['Chợ mở cửa lúc năm giờ sáng.', 'The market opens at five in the morning.'], ['Mười phút nữa.', 'In ten minutes.'], ['Bây giờ còn sớm.', "It's still early now."]),
  S('weather', ['Hôm qua trời mưa.', 'Yesterday it rained.'], ['Hôm nay mát hơn.', 'Today is cooler.'], ['Tôi không thích trời lạnh.', "I don't like cold weather."], ['Mùa khô nóng lắm.', 'The dry season is very hot.']),
  S('feelings', ['Đừng buồn nha.', "Don't be sad."], ['Tôi nhớ gia đình tôi.', 'I miss my family.'], ['Ba tôi giận rồi.', 'My father is angry.'], ['Phim này chán quá.', 'This film is so boring.']),
  S('health', ['Con tôi bị sốt.', 'My child has a fever.'], ['Tôi cần mua thuốc.', 'I need to buy medicine.'], ['Tôi đau bụng quá.', 'My stomach really hurts.'], ['Bác sĩ nói tôi nên nghỉ.', 'The doctor says I should rest.']),
  S('phone', ['Tối nay tôi gọi {>anh|chị}.', "I'll call you tonight."], ['Gửi địa chỉ cho tôi.', 'Send me the address.'], ['Tôi không xài Facebook.', "I don't use Facebook."], ['Có wifi không?', 'Is there wifi?']),
  S('city', ['Chùa này cổ lắm.', 'This pagoda is very old.'], ['Chợ đêm ở quận một.', 'The night market is in District One.'], ['Công viên này đẹp quá.', 'This park is so beautiful.'], ['Viện bảo tàng đóng cửa rồi.', 'The museum has closed.']),
  S('faith', ['Nhà thờ này cổ lắm.', 'This church is very old.'], ['Mẹ tôi tin Chúa.', 'My mother believes in God.'], ['Chúc {>anh|chị} bình an.', 'I wish you peace.'], ['Tôi muốn đi chùa.', 'I want to go to the pagoda.']),
  S('manners', ['Mời cô uống trà.', "Please have some tea, ma'am."], ['Chúc mừng {>anh|chị}!', 'Congratulations to you!'], ['Cảm ơn, tôi ăn rồi.', "Thank you, I've already eaten."], ['Để tôi trả tiền.', 'Let me pay the bill.']),
  S('reactions', ['Phim này hay quá!', 'This film is so good!'], ['Em bé dễ thương quá!', 'The baby is so cute!'], ['Vậy cũng được.', "That's fine too."], ['Tôi không tin {>anh|chị}!', "I don't believe you!"]),
  S('home', ['Con mèo ở dưới bàn.', 'The cat is under the table.'], ['Chìa khóa ở trên ghế.', 'The keys are on the chair.'], ['Tắt đèn đi.', 'Turn off the light.'], ['Nhà bếp nhỏ quá.', 'The kitchen is too small.']),
  S('problems', ['Tôi quên chìa khóa rồi.', 'I forgot my keys.'], ['Bạn tôi bị mất hộ chiếu.', 'My friend has lost their passport.'], ['Quạt bị hư rồi.', 'The fan is broken.'], ['Địa chỉ này sai rồi.', 'This address is wrong.']),
  S('opinions', ['Tôi nghĩ là {>anh|chị} đúng.', "I think you're right."], ['Tiếng Anh dễ hơn.', 'English is easier.'], ['Tôi không chắc.', "I'm not sure."], ['Có lẽ ngày mai.', 'Maybe tomorrow.']),
  S('work', ['Tôi không đi làm hôm nay.', "I'm not going to work today."], ['Đồng nghiệp tôi vui lắm.', 'My colleagues are great fun.'], ['Cuộc họp lúc hai giờ.', 'The meeting is at two.'], ['Anh ấy là sếp của tôi.', "He's my boss."]),
  S('describing', ['Cái ghế này nặng quá.', 'This chair is so heavy.'], ['Cô ấy tóc dài.', 'She has long hair.'], ['Trái xoài này chua.', 'This mango is sour.'], ['Xe tôi cũ rồi.', 'My motorbike is old now.']),
  S('past', ['Hôm qua tôi không đi làm.', "I didn't go to work yesterday."], ['Tuần trước trời mưa hoài.', 'Last week it rained on and on.'], ['{>Anh|Chị} mua vé chưa?', 'Have you bought the tickets yet?'], ['Hồi nhỏ tôi sống ở Huế.', 'When I was little I lived in Hue.']),
  S('future', ['Tối nay tôi sẽ nấu cơm.', "I'll cook dinner tonight."], ['Tháng sau tôi định mua xe mới.', "Next month I'm planning to buy a new motorbike."], ['Nếu mệt thì nghỉ đi.', "If you're tired, take a rest."], ['Tôi sẽ nhớ Sài Gòn.', "I'll miss Saigon."]),
  S('doing-now', ['Ba tôi đang đọc sách.', 'My father is reading a book.'], ['Mẹ đang nói chuyện với bà.', 'Mum is chatting with Grandma.'], ['Tôi đang tìm chìa khóa.', "I'm looking for my keys."], ['Họ đang ăn cơm.', "They're having a meal."]),
  S('comparing', ['Xe này nhanh hơn xe tôi.', 'This motorbike is faster than mine.'], ['Phở ở đây ngon nhất.', 'The pho here is the best.'], ['Hôm nay nóng hơn hôm qua.', 'Today is hotter than yesterday.'], ['Em trai tôi cao hơn tôi.', 'My younger brother is taller than me.']),
  S('connectors', ['Tôi mệt nhưng mà vui.', "I'm tired but happy."], ['{>Anh|Chị} muốn phở hay cơm?', 'Do you want pho or rice?'], ['Ăn xong rồi mình đi.', "We'll go once we've eaten."], ['Tôi ở nhà vì tôi bị bệnh.', "I'm staying home because I'm sick."]),
  S('story', ['Ngày xưa có một ông già.', 'Once upon a time there was an old man.'], ['Bà cụ sống một mình.', 'The old lady lived alone.'], ['Cuối cùng trời hết mưa.', 'In the end the rain stopped.'], ['Ông kể chuyện hay lắm.', 'Grandpa tells stories very well.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
