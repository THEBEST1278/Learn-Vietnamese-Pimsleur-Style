// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Vietnamese, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["mở cửa", null, "Open"],
    ["hôm nay đóng cửa", null, "Closed today"],
    ["lối ra", null, "Exit"],
    ["nhà vệ sinh", null, "Toilet"],
    ["nhà thuốc tây", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Lan introduces herself", kind: "An introduction", lines: [
    ["xin chào! tôi tên là Lan.", null, "Hello! My name is Lan."],
    ["tôi sống ở Sài Gòn.", null, "I live in Saigon."],
    ["tôi ba mươi tuổi, và tôi là giáo viên.", null, "I'm thirty, and I'm a teacher."],
    ["tôi có gia đình rồi, và tôi có hai đứa con.", null, "I'm married and I have two children."],
    ["tôi thích âm nhạc.", null, "I like music."],
  ], questions: [
    ["How old is Lan?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["chào {>anh|chị}! xin lỗi, tôi tới trễ.", null, "Hi! Sorry, I'm late."],
    ["trời đang mưa lớn.", null, "It's raining a lot."],
    ["tôi đang ở trên xe buýt.", null, "I'm on the bus."],
    ["mười phút nữa tôi tới quán cà phê.", null, "I'll be at the café in ten minutes."],
    ["tôi đói bụng quá! hẹn gặp lại!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["{>anh|chị} đi chợ giùm tôi nha.", null, "Please go to the market."],
    ["mình cần bánh mì, sữa và trứng.", null, "We need bread, milk and eggs."],
    ["và một ký cà chua.", null, "And a kilo of tomatoes."],
    ["đừng mua cá: mắc quá.", null, "Don't buy fish: it's too expensive."],
    ["cảm ơn! tối nay gặp nha.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Hue", kind: "A message", lines: [
    ["chào {>anh|chị}! bây giờ tôi đang ở Huế.", null, "Hi! I'm in Hue now."],
    ["đây là lần đầu tiên tôi tới đây, đẹp lắm.", null, "This is my first time here, and it's very beautiful."],
    ["hôm qua tôi đi viện bảo tàng.", null, "Yesterday I went to the museum."],
    ["đồ ăn ngon lắm, và rẻ nữa.", null, "The food is very good, and it's cheap."],
    ["ngày mai trời mưa, nên tôi ở khách sạn.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["tôi nhớ {>anh|chị}!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["chào con! hôm nay con khỏe không?", null, "Hello, my dear! How are you today?"],
    ["mẹ con nói con bị sốt.", null, "Your mum says you have a fever."],
    ["con uống trà và ngủ nhiều nha.", null, "Drink tea and sleep a lot."],
    ["ngày mai con đừng đi làm.", null, "Don't go to work tomorrow."],
    ["bà cầu nguyện cho con.", null, "I'm praying for you."],
    ["mau khỏe nha! xin Chúa ban phước cho con!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["một hôm, Hương đi chợ.", null, "One day Hương went to the market."],
    ["tự nhiên cô ấy nói: \"bóp của tôi ở đâu?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["cô ấy lo lắm.", null, "She was very worried."],
    ["một người đàn ông nói: \"cái bóp này của chị hả?\"", null, "A man said: “Is this your wallet?”"],
    ["\"dạ phải! cảm ơn!\" Hương nói.", null, "“Yes! Thank you!” said Hương."],
    ["cuối cùng cô ấy vui lắm. \"tạ ơn Chúa!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Hương go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
