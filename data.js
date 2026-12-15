/* =========================================================
   B1 SPEAKING DATABASE — PART 1 (9 TOPICS) & PART 2 (22 SITUATIONS)
   ========================================================= */

const SPEAKING_DATA = {
  part1: [
    {
      id: "p1_home",
      title: "1. HOME – Nhà ở",
      note: "Mẹo phát âm A2–B1: comfortable (/ˈkʌmftəbl/ – không đọc 4 âm tiết), quiet (/ˈkwaɪət/), garden (/ˈɡɑːrdn/).",
      questions: [
        {
          q: "Where do you live?",
          qVi: "Bạn sống ở đâu?",
          a: "I come from Phu Tho province. It is a peaceful place in northern Vietnam. I really love my hometown.",
          aVi: "Tôi đến từ tỉnh Phú Thọ. Đó là một nơi yên bình ở miền Bắc Việt Nam. Tôi thực sự yêu quê hương của mình."
        },
        {
          q: "What part of your home do you like the most?",
          qVi: "Bạn thích phần nào nhất trong ngôi nhà của mình?",
          a: "I like my bedroom the most because it is quiet and comfortable. I can study, read books and relax there.",
          aVi: "Tôi thích phòng ngủ của mình nhất vì nó yên tĩnh và thoải mái. Tôi có thể học tập, đọc sách và thư giãn ở đó."
        },
        {
          q: "What would you like to change in your room?",
          qVi: "Bạn muốn thay đổi điều gì trong phòng của mình?",
          a: "I would like to have a bigger desk and a more comfortable chair. They can help me study better.",
          aVi: "Tôi muốn có một chiếc bàn lớn hơn và một chiếc ghế thoải mái hơn. Chúng có thể giúp tôi học tập tốt hơn."
        },
        {
          q: "Where are you living now?",
          qVi: "Hiện tại bạn đang sống ở đâu?",
          a: "I come from Phu Tho, but I am currently a university student. I spend time studying and living away from my hometown.",
          aVi: "Tôi đến từ Phú Thọ, nhưng hiện tại tôi là sinh viên đại học. Tôi dành thời gian học tập và sống xa quê hương."
        },
        {
          q: "What's your favorite room in your home?",
          qVi: "Căn phòng yêu thích của bạn trong nhà là phòng nào?",
          a: "My favorite room is my bedroom. It is my own space, so I can do many things I like.",
          aVi: "Căn phòng yêu thích của tôi là phòng ngủ. Đó là không gian riêng của tôi, nên tôi có thể làm nhiều điều mình thích."
        },
        {
          q: "Do you prefer living in a house or an apartment? Why?",
          qVi: "Bạn thích sống ở nhà riêng hay căn hộ chung cư hơn? Tại sao?",
          a: "I prefer living in a house because it has more space. I also like having a small garden.",
          aVi: "Tôi thích sống ở nhà riêng hơn vì nó có nhiều không gian hơn. Tôi cũng thích có một khu vườn nhỏ."
        },
        {
          q: "Do you live in a house or an apartment?",
          qVi: "Bạn đang sống trong một ngôi nhà riêng hay căn hộ?",
          a: "I live in a house with my family when I am at home. It is comfortable and has enough space for everyone.",
          aVi: "Tôi sống trong một ngôi nhà riêng cùng gia đình khi ở quê. Ngôi nhà rất thoải mái và có đủ không gian cho mọi người."
        },
        {
          q: "What have you done to decorate your room?",
          qVi: "Bạn đã làm gì để trang trí phòng của mình?",
          a: "I have put some photos and small decorations in my room. I also keep my desk clean and tidy.",
          aVi: "Tôi đã đặt một vài bức ảnh và đồ trang trí nhỏ trong phòng. Tôi cũng giữ cho bàn học của mình sạch sẽ và gọn gàng."
        },
        {
          q: "What kind of house do you want to live in the future?",
          qVi: "Trong tương lai bạn muốn sống trong một ngôi nhà như thế nào?",
          a: "I want to live in a modern house with a beautiful garden. It should be comfortable and near my workplace.",
          aVi: "Tôi muốn sống trong một ngôi nhà hiện đại có khu vườn xinh đẹp. Nó nên thoải mái và gần nơi làm việc của tôi."
        }
      ]
    },
    {
      id: "p1_weather",
      title: "2. WEATHER – Thời tiết",
      note: "Mẹo phát âm A2–B1: weather (/ˈweðər/), autumn (/ˈɔːtəm/ – âm n cuối câm), clothes (/kloʊðz/).",
      questions: [
        {
          q: "What type of weather do you like?",
          qVi: "Bạn thích kiểu thời tiết nào?",
          a: "I like cool and sunny weather. It makes me feel comfortable and happy.",
          aVi: "Tôi thích thời tiết mát mẻ và có nắng. Nó khiến tôi cảm thấy thoải mái và vui vẻ."
        },
        {
          q: "What activities do you enjoy doing when it is warm?",
          qVi: "Bạn thích làm những hoạt động gì khi trời ấm áp?",
          a: "I enjoy going for a walk and meeting my friends. Sometimes, I ride a bike or go shopping.",
          aVi: "Tôi thích đi dạo và gặp gỡ bạn bè. Thỉnh thoảng tôi đạp xe hoặc đi mua sắm."
        },
        {
          q: "How do you check the weather forecast?",
          qVi: "Bạn xem dự báo thời tiết bằng cách nào?",
          a: "I usually check the weather on my phone. It is quick and easy.",
          aVi: "Tôi thường kiểm tra thời tiết trên điện thoại. Cách này rất nhanh chóng và dễ dàng."
        },
        {
          q: "What's the weather like where you live?",
          qVi: "Thời tiết ở nơi bạn sống như thế nào?",
          a: "The weather in Phu Tho changes during the year. Summers are usually hot, while winters are quite cold.",
          aVi: "Thời tiết ở Phú Thọ thay đổi theo từng mùa trong năm. Mùa hè thường nóng, trong khi mùa đông khá lạnh."
        },
        {
          q: "How do you feel when it is raining outside?",
          qVi: "Bạn cảm thấy thế nào khi trời mưa bên ngoài?",
          a: "I feel relaxed when it rains. I often stay at home, listen to music and read books.",
          aVi: "Tôi cảm thấy thư giãn khi trời mưa. Tôi thường ở nhà, nghe nhạc và đọc sách."
        },
        {
          q: "Do you prefer cold or hot weather? Why?",
          qVi: "Bạn thích thời tiết lạnh hay nóng hơn? Tại sao?",
          a: "I prefer cold weather because I feel more comfortable. I can sleep better and wear my favorite clothes.",
          aVi: "Tôi thích thời tiết lạnh hơn vì tôi cảm thấy dễ chịu hơn. Tôi có thể ngủ ngon hơn và mặc những bộ quần áo yêu thích."
        },
        {
          q: "What's the weather in your country like?",
          qVi: "Thời tiết ở đất nước bạn như thế nào?",
          a: "Vietnam has different types of weather. It is usually hot in summer and cold in winter in the north.",
          aVi: "Việt Nam có nhiều kiểu thời tiết khác nhau. Ở miền Bắc, trời thường nóng vào mùa hè và lạnh vào mùa đông."
        },
        {
          q: "What's your favorite season of the year?",
          qVi: "Mùa yêu thích nhất trong năm của bạn là mùa nào?",
          a: "My favorite season is autumn because the weather is cool and pleasant. I also enjoy the beautiful scenery.",
          aVi: "Mùa yêu thích của tôi là mùa thu vì thời tiết mát mẻ và dễ chịu. Tôi cũng thích ngắm cảnh đẹp vào mùa này."
        },
        {
          q: "Does the weather ever affect what you do? Why/Why not?",
          qVi: "Thời tiết có bao giờ ảnh hưởng đến việc bạn làm không? Tại sao?",
          a: "Yes, it does. When it rains heavily, I usually stay at home because it is difficult to go outside.",
          aVi: "Có chứ. Khi trời mưa to, tôi thường ở nhà vì rất khó để đi ra ngoài."
        }
      ]
    },
    {
      id: "p1_work",
      title: "3. WORK – Công việc",
      note: "Gợi ý A2–B1: Vì đang là sinh viên nên có thể trả lời theo hướng công việc học tập (student / studying).",
      questions: [
        {
          q: "What do you do on a typical day at work?",
          qVi: "Bạn làm gì vào một ngày làm việc/học tập điển hình?",
          a: "I am a student, so I spend most of my day studying. I attend classes, do homework and review my lessons.",
          aVi: "Tôi là sinh viên, vì vậy tôi dành phần lớn thời gian trong ngày để học. Tôi lên lớp, làm bài tập về nhà và ôn lại bài học."
        },
        {
          q: "What do you like about your job?",
          qVi: "Bạn thích điều gì ở công việc/việc học của mình?",
          a: "I like learning new things and meeting my classmates. I can also improve my knowledge and skills.",
          aVi: "Tôi thích học hỏi những điều mới và gặp gỡ các bạn cùng lớp. Tôi cũng có thể trau dồi kiến thức và kỹ năng của mình."
        },
        {
          q: "What do you dislike about your job?",
          qVi: "Bạn không thích điều gì ở công việc/việc học của mình?",
          a: "I do not like having too much homework and many deadlines. Sometimes, I feel tired and stressed.",
          aVi: "Tôi không thích có quá nhiều bài tập về nhà và nhiều hạn nộp bài. Thỉnh thoảng tôi cảm thấy mệt mỏi và căng thẳng."
        }
      ]
    },
    {
      id: "p1_leisure",
      title: "4. LEISURE ACTIVITIES – Hoạt động giải trí",
      note: "Mẹo phát âm A2–B1: leisure (/ˈliːʒər/), café (/ˈkæfeɪ/), outdoors (/ˌaʊtˈdɔːrz/).",
      questions: [
        {
          q: "What do you do in your spare time?",
          qVi: "Bạn thường làm gì vào thời gian rảnh rỗi?",
          a: "In my spare time, I usually listen to music and watch movies. Sometimes, I go out with my friends.",
          aVi: "Vào thời gian rảnh, tôi thường nghe nhạc và xem phim. Thỉnh thoảng tôi đi chơi với bạn bè."
        },
        {
          q: "What do you like to do on the weekends?",
          qVi: "Bạn thích làm gì vào cuối tuần?",
          a: "At weekends, I like going shopping or having coffee with my friends. I also spend time with my family.",
          aVi: "Vào cuối tuần, tôi thích đi mua sắm hoặc đi uống cà phê với bạn bè. Tôi cũng dành thời gian cho gia đình."
        },
        {
          q: "Which hobby do you like to try in the future?",
          qVi: "Sở thích nào bạn muốn thử trong tương lai?",
          a: "I would like to learn how to cook. I think it is an interesting and useful skill.",
          aVi: "Tôi muốn học nấu ăn. Tôi nghĩ đó là một kỹ năng thú vị và hữu ích."
        },
        {
          q: "What do you do in your free time?",
          qVi: "Bạn làm gì khi rảnh rỗi?",
          a: "I often listen to music, watch videos and read books. These activities help me relax after studying.",
          aVi: "Tôi thường nghe nhạc, xem video và đọc sách. Những hoạt động này giúp tôi thư giãn sau giờ học."
        },
        {
          q: "When you go out for an evening, what do you like to do?",
          qVi: "Khi ra ngoài vào buổi tối, bạn thích làm gì?",
          a: "I like going to a café or having dinner with my friends. We can talk and enjoy our time together.",
          aVi: "Tôi thích đi quán cà phê hoặc ăn tối cùng bạn bè. Chúng tôi có thể trò chuyện và tận hưởng thời gian bên nhau."
        },
        {
          q: "Do you like to spend your free time at home or outside?",
          qVi: "Bạn thích dành thời gian rảnh ở nhà hay ở bên ngoài?",
          a: "I prefer spending my free time outside because I can meet my friends and enjoy fresh air. However, I sometimes stay home to relax.",
          aVi: "Tôi thích dành thời gian rảnh ở bên ngoài hơn vì có thể gặp bạn bè và hít thở không khí trong lành. Tuy nhiên, thỉnh thoảng tôi vẫn ở nhà để thư giãn."
        },
        {
          q: "How do you usually spend your leisure time?",
          qVi: "Bạn thường sử dụng thời gian giải trí của mình như thế nào?",
          a: "I usually watch movies, listen to music and use social media. Sometimes, I go shopping with my friends.",
          aVi: "Tôi thường xem phim, nghe nhạc và lướt mạng xã hội. Thỉnh thoảng tôi đi mua sắm cùng bạn bè."
        },
        {
          q: "Do you prefer spending your free time outdoors or indoors?",
          qVi: "Bạn thích dành thời gian rảnh ngoài trời hay trong nhà hơn?",
          a: "I prefer outdoor activities because they are fun and help me feel relaxed. I also enjoy meeting new people.",
          aVi: "Tôi thích các hoạt động ngoài trời hơn vì chúng vui vẻ và giúp tôi cảm thấy thư giãn. Tôi cũng thích gặp gỡ những người bạn mới."
        },
        {
          q: "Do you think it's important to have leisure time? Why?",
          qVi: "Bạn có nghĩ có thời gian giải trí là quan trọng không? Tại sao?",
          a: "Yes, I do. Leisure time helps people relax, reduce stress and have more energy for work and study.",
          aVi: "Có, tôi nghĩ vậy. Thời gian giải trí giúp mọi người thư giãn, giảm căng thẳng và có thêm năng lượng cho công việc và học tập."
        }
      ]
    },
    {
      id: "p1_hobbies",
      title: "5. HOBBIES – Sở thích",
      note: "Mẹo phát âm A2–B1: hobbies (/ˈhɒbiz/), energy (/ˈenərdʒi/), interesting (/ˈɪntrəstɪŋ/).",
      questions: [
        {
          q: "What do you enjoy doing in your free time?",
          qVi: "Bạn thích làm gì vào thời gian rảnh?",
          a: "I enjoy listening to music and watching movies. They help me relax after a long day.",
          aVi: "Tôi thích nghe nhạc và xem phim. Chúng giúp tôi thư giãn sau một ngày dài."
        },
        {
          q: "How do your hobbies help you relax?",
          qVi: "Sở thích giúp bạn thư giãn như thế nào?",
          a: "My hobbies help me forget about stress and feel happier. They also give me more energy.",
          aVi: "Sở thích giúp tôi quên đi căng thẳng và cảm thấy vui vẻ hơn. Chúng cũng tiếp thêm năng lượng cho tôi."
        },
        {
          q: "Have your hobbies changed over the years?",
          qVi: "Sở thích của bạn có thay đổi qua nhiều năm không?",
          a: "Yes, they have. When I was younger, I liked playing games, but now I enjoy reading books and listening to music.",
          aVi: "Có, chúng đã thay đổi. Khi còn nhỏ tôi thích chơi điện tử, nhưng bây giờ tôi thích đọc sách và nghe nhạc."
        },
        {
          q: "Do you want to take up a new hobby?",
          qVi: "Bạn có muốn bắt đầu một sở thích mới không?",
          a: "Yes, I do. I want to learn how to cook because it is useful for my daily life.",
          aVi: "Có chứ. Tôi muốn học nấu ăn vì nó rất hữu ích cho cuộc sống hằng ngày của tôi."
        },
        {
          q: "How did you discover your favorite hobby?",
          qVi: "Bạn đã khám phá ra sở thích yêu thích của mình như thế nào?",
          a: "I discovered it through my friends. They introduced it to me, and I found it very interesting.",
          aVi: "Tôi khám phá ra nó thông qua bạn bè. Họ đã giới thiệu cho tôi và tôi thấy nó rất thú vị."
        },
        {
          q: "Do you think having hobbies is important for people?",
          qVi: "Bạn có nghĩ có sở thích là quan trọng đối với mọi người không?",
          a: "Yes, definitely. Hobbies help people relax, develop new skills and enjoy their lives.",
          aVi: "Chắc chắn là có. Sở thích giúp mọi người thư giãn, phát triển kỹ năng mới và tận hưởng cuộc sống."
        }
      ]
    },
    {
      id: "p1_travel",
      title: "6. TRAVEL AND TRANSPORT – Du lịch & Giao thông",
      note: "Mẹo phát âm A2–B1: coach (/koʊtʃ/ – xe khách), crowded (/ˈkraʊdɪd/), culture (/ˈkʌltʃər/).",
      questions: [
        {
          q: "How often do you travel by bus?",
          qVi: "Bạn có thường xuyên đi lại bằng xe buýt không?",
          a: "I sometimes travel by bus when I go to the city. It is cheap and quite convenient.",
          aVi: "Thỉnh thoảng tôi đi xe buýt khi vào thành phố. Nó rẻ và khá tiện lợi."
        },
        {
          q: "What mode of transportation do you prefer when travelling long distances?",
          qVi: "Bạn thích phương tiện giao thông nào hơn khi đi đường dài?",
          a: "I prefer travelling by coach because it is comfortable and not too expensive. I can also enjoy the views outside.",
          aVi: "Tôi thích đi xe khách đường dài hơn vì nó thoải mái và không quá đắt. Tôi cũng có thể ngắm cảnh bên ngoài."
        },
        {
          q: "Do you think it's better to travel alone or with others? Why?",
          qVi: "Bạn nghĩ đi du lịch một mình hay đi cùng người khác tốt hơn? Tại sao?",
          a: "I think travelling with others is better. We can share experiences, take photos and have more fun together.",
          aVi: "Tôi nghĩ đi du lịch cùng người khác tốt hơn. Chúng ta có thể chia sẻ trải nghiệm, chụp ảnh và có nhiều niềm vui hơn bên nhau."
        },
        {
          q: "How do you usually get around your town or city?",
          qVi: "Bạn thường đi lại quanh thị trấn hoặc thành phố của mình bằng gì?",
          a: "I usually travel by motorbike because it is convenient and saves time. Sometimes, I walk if the place is near.",
          aVi: "Tôi thường đi lại bằng xe máy vì nó tiện lợi và tiết kiệm thời gian. Thỉnh thoảng tôi đi bộ nếu nơi đó ở gần."
        },
        {
          q: "What are some disadvantages of using public transportation?",
          qVi: "Một số bất lợi của việc sử dụng phương tiện giao thông công cộng là gì?",
          a: "Public transportation can be crowded, especially during rush hours. Sometimes, buses are also late.",
          aVi: "Phương tiện giao thông công cộng có thể rất đông đúc, đặc biệt là vào giờ cao điểm. Thỉnh thoảng xe buýt cũng bị trễ."
        },
        {
          q: "Where would you recommend a foreigner to visit in your country?",
          qVi: "Bạn sẽ giới thiệu cho người nước ngoài đến thăm nơi nào ở đất nước bạn?",
          a: "I would recommend Ha Long Bay because it has beautiful beaches and amazing views. It is a famous place in Vietnam.",
          aVi: "Tôi sẽ giới thiệu Vịnh Hạ Long vì nơi đây có những bãi biển đẹp và phong cảnh tuyệt vời. Đó là một địa danh nổi tiếng ở Việt Nam."
        },
        {
          q: "Do you go to school by bike?",
          qVi: "Bạn có đi học bằng xe đạp không?",
          a: "No, I usually go to school by motorbike or another convenient way. It helps me save time.",
          aVi: "Không, tôi thường đi học bằng xe máy hoặc một phương tiện tiện lợi khác. Nó giúp tôi tiết kiệm thời gian."
        },
        {
          q: "What type of public transport can be found in your city?",
          qVi: "Những loại phương tiện công cộng nào có ở thành phố của bạn?",
          a: "There are buses and taxis in my city. People can also use ride-hailing services.",
          aVi: "Ở thành phố của tôi có xe buýt và taxi. Mọi người cũng có thể sử dụng các dịch vụ xe công nghệ."
        },
        {
          q: "When you visit new places, what do you like to do?",
          qVi: "Khi đến thăm những địa điểm mới, bạn thích làm gì?",
          a: "I like trying local food, visiting famous places and taking photos. I also enjoy learning about local culture.",
          aVi: "Tôi thích thử đồ ăn địa phương, tham quan các địa danh nổi tiếng và chụp ảnh. Tôi cũng thích tìm hiểu về văn hóa địa phương."
        }
      ]
    },
    {
      id: "p1_sports",
      title: "7. SPORTS – Thể thao",
      note: "Mẹo phát âm A2–B1: badminton (/ˈbædmɪntən/), exercise (/ˈeksərsaɪz/), yoga (/ˈjoʊɡə/).",
      questions: [
        {
          q: "What sports are popular in your country?",
          qVi: "Những môn thể thao nào phổ biến ở đất nước bạn?",
          a: "Football, badminton and volleyball are very popular in Vietnam. Many people enjoy playing them.",
          aVi: "Bóng đá, cầu lông và bóng chuyền rất phổ biến ở Việt Nam. Nhiều người thích chơi những môn này."
        },
        {
          q: "Do you think it is important to play a sport?",
          qVi: "Bạn có nghĩ việc chơi một môn thể thao là quan trọng không?",
          a: "Yes, I do. Playing sports helps people stay healthy and reduce stress.",
          aVi: "Có, tôi nghĩ vậy. Chơi thể thao giúp mọi người giữ gìn sức khỏe và giảm căng thẳng."
        },
        {
          q: "Should schools encourage young students to take more physical exercise?",
          qVi: "Các trường học có nên khuyến khích học sinh tập thể dục nhiều hơn không?",
          a: "Yes, definitely. Exercise helps students become healthier and study better.",
          aVi: "Chắc chắn là có. Tập thể dục giúp học sinh khỏe mạnh hơn và học tập tốt hơn."
        },
        {
          q: "Do you like playing sports?",
          qVi: "Bạn có thích chơi thể thao không?",
          a: "Yes, I do. I sometimes play badminton with my friends because it is fun and easy to play.",
          aVi: "Có, tôi thích. Thỉnh thoảng tôi chơi cầu lông với bạn bè vì nó vui và dễ chơi."
        },
        {
          q: "Do you prefer team sports or individual sports?",
          qVi: "Bạn thích thể thao đồng đội hay thể thao cá nhân hơn?",
          a: "I prefer team sports because I can play with other people. It also helps me improve my teamwork skills.",
          aVi: "Tôi thích thể thao đồng đội hơn vì tôi có thể chơi cùng người khác. Nó cũng giúp tôi cải thiện kỹ năng làm việc nhóm."
        },
        {
          q: "What sport would you like to try in the future?",
          qVi: "Bạn muốn thử môn thể thao nào trong tương lai?",
          a: "I would like to try swimming because it is good for my health. It also looks interesting.",
          aVi: "Tôi muốn thử bơi lội vì nó tốt cho sức khỏe của tôi. Môn này trông cũng rất thú vị."
        },
        {
          q: "Do you like to watch live sports games?",
          qVi: "Bạn có thích xem các trận đấu thể thao trực tiếp không?",
          a: "Yes, I do. Watching live sports games is exciting, especially when my favorite team wins.",
          aVi: "Có chứ. Xem các trận đấu thể thao trực tiếp rất hào hứng, đặc biệt là khi đội yêu thích của tôi giành chiến thắng."
        },
        {
          q: "What benefits do people get from playing sports?",
          qVi: "Mọi người nhận được những lợi ích gì từ việc chơi thể thao?",
          a: "Sports help people stay healthy, feel happier and make new friends. They also teach teamwork.",
          aVi: "Thể thao giúp mọi người khỏe mạnh, cảm thấy vui vẻ hơn và kết bạn mới. Nó cũng dạy tinh thần đồng đội."
        },
        {
          q: "How do people in your country keep fit?",
          qVi: "Mọi người ở đất nước bạn giữ dáng và rèn luyện sức khỏe như thế nào?",
          a: "People often go jogging, cycle, play badminton or go to the gym. Some people also do yoga.",
          aVi: "Mọi người thường chạy bộ, đạp xe, chơi cầu lông hoặc đi tập gym. Một số người cũng tập yoga."
        }
      ]
    },
    {
      id: "p1_studying",
      title: "8. STUDYING – Học tập",
      note: "Mẹo phát âm A2–B1: subject (/ˈsʌbdʒɪkt/), major (/ˈmeɪdʒər/), laptop (/ˈlæptɒp/).",
      questions: [
        {
          q: "What's your favorite subject at university?",
          qVi: "Môn học yêu thích của bạn ở trường đại học là gì?",
          a: "My favorite subject is English because it is useful for my future. I also want to improve my communication skills.",
          aVi: "Môn học yêu thích của tôi là tiếng Anh vì nó hữu ích cho tương lai của tôi. Tôi cũng muốn cải thiện kỹ năng giao tiếp."
        },
        {
          q: "What is the most difficult part of your study?",
          qVi: "Phần khó khăn nhất trong việc học của bạn là gì?",
          a: "The most difficult part is managing my time. I have many subjects and assignments to complete.",
          aVi: "Phần khó nhất là quản lý thời gian. Tôi có nhiều môn học và bài tập lớn cần hoàn thành."
        },
        {
          q: "Do you prefer to study in the morning or in the afternoon?",
          qVi: "Bạn thích học vào buổi sáng hay buổi chiều hơn?",
          a: "I prefer studying in the morning because I feel fresh and active. I can focus better on my lessons.",
          aVi: "Tôi thích học vào buổi sáng hơn vì tôi cảm thấy tỉnh táo và năng động. Tôi có thể tập trung vào bài học tốt hơn."
        },
        {
          q: "Do you like your major?",
          qVi: "Bạn có thích chuyên ngành của mình không?",
          a: "Yes, I do. I think my major is interesting and useful for my future career.",
          aVi: "Có, tôi thích. Tôi nghĩ chuyên ngành của mình thú vị và hữu ích cho sự nghiệp tương lai."
        },
        {
          q: "What was your favourite subject at primary school?",
          qVi: "Môn học yêu thích của bạn ở trường tiểu học là gì?",
          a: "My favorite subject was Vietnamese because I enjoyed reading stories and writing. It was very interesting.",
          aVi: "Môn học yêu thích của tôi là Tiếng Việt vì tôi thích đọc truyện và viết văn. Nó rất thú vị."
        },
        {
          q: "What technological device do you often use when studying?",
          qVi: "Thiết bị công nghệ nào bạn thường sử dụng khi học tập?",
          a: "I often use my laptop because it helps me search for information, study online and do assignments.",
          aVi: "Tôi thường sử dụng máy tính xách tay vì nó giúp tôi tìm kiếm thông tin, học trực tuyến và làm bài tập."
        }
      ]
    },
    {
      id: "p1_relationships",
      title: "9. RELATIONSHIPS – Các mối quan hệ",
      note: "Mẹo phát âm A2–B1: honesty (/ˈɒnəsti/ – âm h câm), advice (/ədˈvaɪs/), support (/səˈpɔːrt/).",
      questions: [
        {
          q: "What activities do you enjoy doing with your family members?",
          qVi: "Bạn thích làm những hoạt động gì cùng các thành viên trong gia đình?",
          a: "I enjoy having meals, watching movies and travelling with my family. We always have a good time together.",
          aVi: "Tôi thích ăn cơm, xem phim và đi du lịch cùng gia đình. Chúng tôi luôn có khoảng thời gian vui vẻ bên nhau."
        },
        {
          q: "Which family member is the closest to you?",
          qVi: "Thành viên nào trong gia đình gần gũi với bạn nhất?",
          a: "I am closest to my mother because she always listens to me and gives me useful advice.",
          aVi: "Tôi gần gũi với mẹ nhất vì mẹ luôn lắng nghe và cho tôi những lời khuyên hữu ích."
        },
        {
          q: "How do you handle conflicts within your family?",
          qVi: "Bạn xử lý các mâu thuẫn trong gia đình như thế nào?",
          a: "I usually stay calm and listen to other people. Then, we talk together and try to find a solution.",
          aVi: "Tôi thường giữ bình tĩnh và lắng nghe mọi người. Sau đó, chúng tôi cùng nói chuyện và cố gắng tìm ra giải pháp."
        },
        {
          q: "Do you have sisters and brothers?",
          qVi: "Bạn có anh chị em ruột không?",
          a: "Yes, I do. I have siblings, and we sometimes help each other with daily problems.",
          aVi: "Có, tôi có. Tôi có anh chị em và thỉnh thoảng chúng tôi giúp đỡ nhau giải quyết các vấn đề hằng ngày."
        },
        {
          q: "When did you last have a family party?",
          qVi: "Lần gần nhất gia đình bạn tổ chức tiệc là khi nào?",
          a: "We had a family party on a special occasion. Everyone enjoyed delicious food and talked together.",
          aVi: "Chúng tôi đã có một bữa tiệc gia đình vào một dịp đặc biệt. Mọi người cùng thưởng thức đồ ăn ngon và trò chuyện."
        },
        {
          q: "In what way is your family important to you?",
          qVi: "Gia đình quan trọng với bạn như thế nào?",
          a: "My family is very important to me because they always love and support me. They give me strength when I have problems.",
          aVi: "Gia đình rất quan trọng đối với tôi vì họ luôn yêu thương và ủng hộ tôi. Họ tiếp thêm sức mạnh cho tôi khi gặp khó khăn."
        },
        {
          q: "Who is your closest friend?",
          qVi: "Người bạn thân nhất của bạn là ai?",
          a: "My closest friend is a girl I have known for several years. She is friendly, kind and helpful.",
          aVi: "Bạn thân nhất của tôi là một cô bạn tôi đã quen biết vài năm. Cô ấy thân thiện, tốt bụng và hay giúp đỡ người khác."
        },
        {
          q: "How did you meet your closest friend?",
          qVi: "Bạn đã gặp người bạn thân nhất của mình như thế nào?",
          a: "We met at school when we were students. We became friends because we had many things in common.",
          aVi: "Chúng tôi gặp nhau ở trường khi còn đi học. Chúng tôi trở thành bạn vì có nhiều điểm chung."
        },
        {
          q: "What qualities do you value most in your friends?",
          qVi: "Bạn trân trọng những phẩm chất nào nhất ở bạn bè của mình?",
          a: "I value honesty, kindness and understanding. I think good friends should always support each other.",
          aVi: "Tôi trân trọng sự trung thực, lòng tốt và sự thấu hiểu. Tôi nghĩ bạn tốt thì nên luôn ủng hộ lẫn nhau."
        },
        {
          q: "Have you ever travelled with friends?",
          qVi: "Bạn đã bao giờ đi du lịch cùng bạn bè chưa?",
          a: "Yes, I have. We visited a beautiful place, took many photos and enjoyed delicious food together.",
          aVi: "Rồi, tôi đã từng đi. Chúng tôi đến thăm một nơi rất đẹp, chụp nhiều ảnh và cùng nhau thưởng thức đồ ăn ngon."
        },
        {
          q: "How do you maintain friendships in today's busy world?",
          qVi: "Bạn duy trì tình bạn như thế nào trong cuộc sống bận rộn ngày nay?",
          a: "I usually send messages and call my friends. We also meet whenever we have free time.",
          aVi: "Tôi thường nhắn tin và gọi điện cho bạn bè. Chúng tôi cũng gặp nhau bất cứ khi nào có thời gian rảnh."
        },
        {
          q: "How do you support your friends when they have trouble?",
          qVi: "Bạn hỗ trợ bạn bè như thế nào khi họ gặp rắc rối?",
          a: "I listen to their problems and give them advice. I also try to help them whenever I can.",
          aVi: "Tôi lắng nghe vấn đề của họ và đưa ra lời khuyên. Tôi cũng cố gắng giúp đỡ họ bất cứ khi nào có thể."
        }
      ]
    }
  ],

  part2: [
    {
      id: "s1",
      num: 1,
      title: "1. Your sister is going to have an exam next month.",
      titleVi: "1. Em/chị gái của bạn sắp có một kỳ thi vào tháng tới.",
      bestChoice: "Creating a detailed study schedule",
      bestChoiceVi: "Lập một thời gian biểu học tập chi tiết",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, creating a detailed study schedule is the best choice for my sister.", vi: "Theo ý kiến của tôi, lập một thời gian biểu học tập chi tiết là lựa chọn tốt nhất cho em/chị gái tôi." },
        { tag: "Lý do chọn", en: "First, it helps her manage her time better. She can know what subjects she needs to study every day.", vi: "Đầu tiên, việc này giúp cô ấy quản lý thời gian tốt hơn. Cô ấy có thể biết mình cần học môn gì mỗi ngày." },
        { tag: "Từ chối 1", en: "I do not choose taking many practice tests because it may make her feel tired and stressed.", vi: "Tôi không chọn làm nhiều đề thi thử vì điều đó có thể khiến cô ấy cảm thấy mệt mỏi và căng thẳng." },
        { tag: "Từ chối 2", en: "Also, I do not choose joining a study group because her friends may have different study plans.", vi: "Ngoài ra, tôi không chọn tham gia nhóm học tập vì bạn bè của cô ấy có thể có kế hoạch học tập khác nhau." },
        { tag: "Kết bài", en: "For these reasons, I think creating a detailed study schedule is the best choice for her.", vi: "Vì những lý do này, tôi nghĩ lập thời gian biểu học tập chi tiết là lựa chọn tốt nhất cho cô ấy." }
      ]
    },
    {
      id: "s2",
      num: 2,
      title: "2. Your friend wants to improve his long-term memory.",
      titleVi: "2. Bạn của bạn muốn cải thiện trí nhớ dài hạn.",
      bestChoice: "Teaching others",
      bestChoiceVi: "Dạy lại kiến thức cho người khác",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, teaching others is the best choice for my friend.", vi: "Theo ý kiến của tôi, dạy lại cho người khác là lựa chọn tốt nhất cho bạn của tôi." },
        { tag: "Lý do 1", en: "First, when he teaches other people, he needs to remember and explain the information. This helps him improve his memory.", vi: "Đầu tiên, khi cậu ấy dạy người khác, cậu ấy cần ghi nhớ và giải thích thông tin. Điều này giúp cậu ấy cải thiện trí nhớ." },
        { tag: "Lý do 2", en: "Also, teaching others can help him understand lessons better and become more confident.", vi: "Ngoài ra, việc dạy người khác có thể giúp cậu ấy hiểu bài sâu hơn và trở nên tự tin hơn." },
        { tag: "Từ chối 1", en: "I do not choose playing memory games because they may not help him remember important information at school.", vi: "Tôi không chọn chơi trò chơi rèn luyện trí nhớ vì chúng có thể không giúp cậu ấy nhớ được kiến thức quan trọng ở trường." },
        { tag: "Từ chối 2", en: "Also, I do not choose practicing mindfulness exercises because it may take a long time to see good results.", vi: "Ngoài ra, tôi không chọn tập các bài tập chánh niệm vì có thể mất nhiều thời gian mới thấy được kết quả tốt." },
        { tag: "Kết bài", en: "For these reasons, I think teaching others is the best choice for him.", vi: "Vì những lý do này, tôi nghĩ dạy lại cho người khác là lựa chọn tốt nhất cho cậu ấy." }
      ]
    },
    {
      id: "s3",
      num: 3,
      title: "3. Your sister feels stressed because of studying and working part-time.",
      titleVi: "3. Em/chị gái bạn cảm thấy căng thẳng vì vừa học vừa làm thêm.",
      bestChoice: "Taking more regular breaks",
      bestChoiceVi: "Nghỉ giải lao thường xuyên hơn",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, taking more regular breaks is the best choice for my sister.", vi: "Theo ý kiến của tôi, nghỉ giải lao thường xuyên hơn là lựa chọn tốt nhất cho em/chị gái tôi." },
        { tag: "Lý do 1", en: "First, breaks help her relax after studying and working. She can feel better and have more energy.", vi: "Đầu tiên, những khoảng nghỉ giúp cô ấy thư giãn sau khi học và làm việc. Cô ấy sẽ cảm thấy dễ chịu hơn và có thêm năng lượng." },
        { tag: "Lý do 2", en: "Also, she can improve her focus and work more effectively after a short rest.", vi: "Ngoài ra, cô ấy có thể cải thiện sự tập trung và làm việc hiệu quả hơn sau một quãng nghỉ ngắn." },
        { tag: "Từ chối 1", en: "I do not choose developing a realistic schedule because she may still feel tired even with a good plan.", vi: "Tôi không chọn xây dựng thời gian biểu thực tế vì cô ấy vẫn có thể cảm thấy mệt mỏi ngay cả khi có kế hoạch tốt." },
        { tag: "Từ chối 2", en: "Also, I do not choose seeking support from family and friends because they cannot always help her with her daily work.", vi: "Ngoài ra, tôi không chọn tìm sự hỗ trợ từ gia đình và bạn bè vì họ không thể lúc nào cũng giúp cô ấy công việc hằng ngày." },
        { tag: "Kết bài", en: "For these reasons, I think taking more regular breaks is the best choice for her.", vi: "Vì những lý do này, tôi nghĩ nghỉ giải lao thường xuyên hơn là lựa chọn tốt nhất cho cô ấy." }
      ]
    },
    {
      id: "s4",
      num: 4,
      title: "4. Your parents want to improve their health and live longer.",
      titleVi: "4. Bố mẹ bạn muốn cải thiện sức khỏe và sống lâu hơn.",
      bestChoice: "Doing yoga",
      bestChoiceVi: "Tập yoga",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, doing yoga is the best choice for my parents.", vi: "Theo ý kiến của tôi, tập yoga là lựa chọn tốt nhất cho bố mẹ tôi." },
        { tag: "Lý do 1", en: "First, yoga is good for both physical and mental health. It helps them relax and reduce stress.", vi: "Đầu tiên, yoga tốt cho cả sức khỏe thể chất lẫn tinh thần. Nó giúp bố mẹ thư giãn và giảm căng thẳng." },
        { tag: "Lý do 2", en: "Also, they can do yoga at home without spending much money. It is suitable for people of different ages.", vi: "Ngoài ra, bố mẹ có thể tập yoga tại nhà mà không tốn nhiều tiền. Môn này phù hợp với nhiều độ tuổi khác nhau." },
        { tag: "Từ chối 1", en: "I do not choose drinking less alcohol because it is only one way to improve their health.", vi: "Tôi không chọn uống ít rượu bia hơn vì đó chỉ là một cách nhỏ để cải thiện sức khỏe." },
        { tag: "Từ chối 2", en: "Also, I do not choose running because it may be difficult for them if they are not used to doing exercise.", vi: "Ngoài ra, tôi không chọn chạy bộ vì có thể khó khăn với bố mẹ nếu họ chưa quen tập thể dục." },
        { tag: "Kết bài", en: "For these reasons, I think doing yoga is the best choice for them.", vi: "Vì những lý do này, tôi nghĩ tập yoga là lựa chọn tốt nhất cho bố mẹ." }
      ]
    },
    {
      id: "s5",
      num: 5,
      title: "5. Your aunt wants to have a healthier lifestyle.",
      titleVi: "5. Dì/cô của bạn muốn có một lối sống lành mạnh hơn.",
      bestChoice: "Eating more fruits and vegetables",
      bestChoiceVi: "Ăn nhiều trái cây và rau xanh hơn",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, eating more fruits and vegetables is the best choice for my aunt.", vi: "Theo ý kiến của tôi, ăn nhiều trái cây và rau xanh hơn là lựa chọn tốt nhất cho dì/cô của tôi." },
        { tag: "Lý do 1", en: "First, fruits and vegetables contain many vitamins and minerals. They help her stay healthy and have more energy.", vi: "Đầu tiên, trái cây và rau xanh chứa nhiều vitamin và khoáng chất. Chúng giúp dì ấy khỏe mạnh và có nhiều năng lượng hơn." },
        { tag: "Lý do 2", en: "Also, she can easily buy them at supermarkets or local markets. They are also easy to prepare.", vi: "Ngoài ra, dì có thể dễ dàng mua chúng ở siêu thị hoặc chợ địa phương. Chúng cũng rất dễ chế biến." },
        { tag: "Từ chối 1", en: "I do not choose preparing fresh meals at home because it takes a lot of time, especially when she is busy with work.", vi: "Tôi không chọn tự nấu bữa ăn tươi tại nhà vì việc đó tốn nhiều thời gian, đặc biệt khi dì bận rộn với công việc." },
        { tag: "Từ chối 2", en: "Also, I do not choose having regular physical activities because she may not have enough free time.", vi: "Ngoài ra, tôi không chọn hoạt động thể chất thường xuyên vì dì có thể không có đủ thời gian rảnh." },
        { tag: "Kết bài", en: "For these reasons, I think eating more fruits and vegetables is the best choice for her.", vi: "Vì những lý do này, tôi nghĩ ăn nhiều trái cây và rau xanh hơn là lựa chọn tốt nhất cho dì." }
      ]
    },
    {
      id: "s6",
      num: 6,
      title: "6. Your uncle wants to become more physically active.",
      titleVi: "6. Chú/bác của bạn muốn vận động thể chất nhiều hơn.",
      bestChoice: "Joining a group fitness class",
      bestChoiceVi: "Tham gia một lớp thể dục nhóm",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, joining a group fitness class is the best choice for my uncle.", vi: "Theo ý kiến của tôi, tham gia một lớp thể dục nhóm là lựa chọn tốt nhất cho chú/bác của tôi." },
        { tag: "Lý do 1", en: "First, he can exercise with other people. This makes him feel more excited and motivated.", vi: "Đầu tiên, chú có thể tập luyện cùng những người khác. Điều này giúp chú cảm thấy hào hứng và có động lực hơn." },
        { tag: "Lý do 2", en: "Also, he can learn how to do exercises correctly from a fitness teacher.", vi: "Ngoài ra, chú có thể học cách tập các động tác đúng kỹ thuật từ huấn luyện viên." },
        { tag: "Từ chối 1", en: "I do not choose building a healthy diet because eating well is important, but it does not help him become more physically active.", vi: "Tôi không chọn xây dựng chế độ ăn lành mạnh vì ăn uống tốt tuy quan trọng nhưng không giúp chú vận động thể chất nhiều hơn." },
        { tag: "Từ chối 2", en: "Also, I do not choose using a fitness tracker because it only checks his activities and does not make him exercise.", vi: "Ngoài ra, tôi không chọn dùng thiết bị theo dõi sức khỏe vì nó chỉ kiểm tra hoạt động chứ không thúc đẩy chú tập luyện." },
        { tag: "Kết bài", en: "For these reasons, I think joining a group fitness class is the best choice for him.", vi: "Vì những lý do này, tôi nghĩ tham gia lớp thể dục nhóm là lựa chọn tốt nhất cho chú." }
      ]
    },
    {
      id: "s7",
      num: 7,
      title: "7. Choosing a wedding anniversary present for your parents.",
      titleVi: "7. Chọn quà kỷ niệm ngày cưới cho bố mẹ.",
      bestChoice: "A photo album of the whole family",
      bestChoiceVi: "Một cuốn album ảnh của cả gia đình",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, a photo album of the whole family is the best choice for my parents.", vi: "Theo ý kiến của tôi, một cuốn album ảnh của cả gia đình là lựa chọn tốt nhất cho bố mẹ tôi." },
        { tag: "Lý do 1", en: "First, it is a special and meaningful present. It can remind them of many happy memories.", vi: "Đầu tiên, đó là một món quà đặc biệt và đầy ý nghĩa. Nó có thể gợi nhắc bố mẹ về nhiều kỷ niệm hạnh phúc." },
        { tag: "Lý do 2", en: "Also, they can look at the photos whenever they want. It can bring the whole family closer.", vi: "Ngoài ra, bố mẹ có thể xem lại những bức ảnh bất cứ khi nào muốn. Điều đó gắn kết cả gia đình gần nhau hơn." },
        { tag: "Từ chối 1", en: "I do not choose a wedding cake because it can only be enjoyed for a short time.", vi: "Tôi không chọn bánh cưới vì nó chỉ có thể thưởng thức trong một thời gian ngắn." },
        { tag: "Từ chối 2", en: "Also, I do not choose a five-day beach holiday because it may cost a lot of money.", vi: "Ngoài ra, tôi không chọn kỳ nghỉ biển năm ngày vì chuyến đi có thể tốn rất nhiều tiền." },
        { tag: "Kết bài", en: "For these reasons, I think a photo album is the best present for their wedding anniversary.", vi: "Vì những lý do này, tôi nghĩ album ảnh là món quà tuyệt vời nhất cho lễ kỷ niệm ngày cưới của bố mẹ." }
      ]
    },
    {
      id: "s8",
      num: 8,
      title: "8. Your friends from another city are visiting this weekend.",
      titleVi: "8. Bạn bè từ thành phố khác đến thăm vào cuối tuần này.",
      bestChoice: "Going sightseeing",
      bestChoiceVi: "Đi tham quan ngắm cảnh",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, going sightseeing is the best choice for my friends and me.", vi: "Theo ý kiến của tôi, đi tham quan ngắm cảnh là lựa chọn tốt nhất cho tôi và các bạn." },
        { tag: "Lý do 1", en: "First, we can visit famous places and learn more about the city.", vi: "Đầu tiên, chúng tôi có thể ghé thăm các địa danh nổi tiếng và tìm hiểu thêm về thành phố." },
        { tag: "Lý do 2", en: "Also, we can take many beautiful photos and have great memories together. It is a good way to enjoy our weekend.", vi: "Ngoài ra, chúng tôi có thể chụp nhiều ảnh đẹp và có kỷ niệm tuyệt vời bên nhau. Đó là cách hay để tận hưởng cuối tuần." },
        { tag: "Từ chối 1", en: "I do not choose cooking a meal together at home because it may take a lot of time to prepare food.", vi: "Tôi không chọn cùng nhau nấu ăn ở nhà vì việc chuẩn bị đồ ăn có thể tốn nhiều thời gian." },
        { tag: "Từ chối 2", en: "Also, I do not choose eating out because we can do it at any time, and it is not a very special activity.", vi: "Ngoài ra, tôi không chọn đi ăn ngoài vì chúng tôi có thể làm việc đó bất cứ lúc nào và nó không phải hoạt động quá đặc biệt." },
        { tag: "Kết bài", en: "For these reasons, I think going sightseeing is the best choice for us.", vi: "Vì những lý do này, tôi nghĩ đi tham quan ngắm cảnh là lựa chọn tốt nhất cho chúng tôi." }
      ]
    },
    {
      id: "s9",
      num: 9,
      title: "9. Choosing a birthday gift for your best friend.",
      titleVi: "9. Chọn quà sinh nhật cho người bạn thân nhất.",
      bestChoice: "A book",
      bestChoiceVi: "Một cuốn sách",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, a book is the best choice for my best friend.", vi: "Theo ý kiến của tôi, một cuốn sách là lựa chọn tốt nhất cho người bạn thân của tôi." },
        { tag: "Lý do 1", en: "First, a book is a useful and meaningful present. It can help her learn new things and get more knowledge.", vi: "Đầu tiên, sách là một món quà hữu ích và ý nghĩa. Nó có thể giúp bạn ấy học thêm điều mới và mở mang kiến thức." },
        { tag: "Lý do 2", en: "Also, she can read it in her free time and keep it for many years.", vi: "Ngoài ra, bạn ấy có thể đọc sách vào thời gian rảnh và giữ gìn nó trong nhiều năm." },
        { tag: "Từ chối 1", en: "I do not choose a music show ticket because she may not like the singer or the music.", vi: "Tôi không chọn vé xem ca nhạc vì bạn ấy có thể không thích ca sĩ hoặc dòng nhạc đó." },
        { tag: "Từ chối 2", en: "Also, I do not choose a coupon because it may not be very special for her birthday.", vi: "Ngoài ra, tôi không chọn phiếu giảm giá vì nó có thể không đủ đặc biệt cho ngày sinh nhật của bạn ấy." },
        { tag: "Kết bài", en: "For these reasons, I think a book is the best choice for her.", vi: "Vì những lý do này, tôi nghĩ một cuốn sách là lựa chọn tốt nhất cho bạn ấy." }
      ]
    },
    {
      id: "s10",
      num: 10,
      title: "10. Choosing a place for your best friend's birthday party.",
      titleVi: "10. Chọn địa điểm tổ chức tiệc sinh nhật cho bạn thân.",
      bestChoice: "A park",
      bestChoiceVi: "Một công viên",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, a park is the best choice for my best friend's birthday party.", vi: "Theo ý kiến của tôi, công viên là lựa chọn tốt nhất cho tiệc sinh nhật bạn thân của tôi." },
        { tag: "Lý do 1", en: "First, a park has a lot of space for different activities and games. Everyone can have fun together.", vi: "Đầu tiên, công viên có nhiều không gian rộng rãi cho các hoạt động và trò chơi khác nhau. Mọi người có thể vui chơi cùng nhau." },
        { tag: "Lý do 2", en: "Also, we can enjoy fresh air and take beautiful photos. It is also cheaper than many other places.", vi: "Ngoài ra, chúng tôi có thể tận hưởng không khí trong lành và chụp ảnh đẹp. Chi phí cũng rẻ hơn nhiều nơi khác." },
        { tag: "Từ chối 1", en: "I do not choose a fast-food restaurant because it may be crowded and noisy.", vi: "Tôi không chọn nhà hàng đồ ăn nhanh vì nơi đó có thể đông đúc và ồn ào." },
        { tag: "Từ chối 2", en: "Also, I do not choose my house because it may not have enough space for all the guests.", vi: "Ngoài ra, tôi không chọn nhà mình vì có thể không đủ chỗ cho tất cả khách mời." },
        { tag: "Kết bài", en: "For these reasons, I think a park is the best choice for the party.", vi: "Vì những lý do này, tôi nghĩ công viên là lựa chọn tốt nhất cho bữa tiệc." }
      ]
    },
    {
      id: "s11",
      num: 11,
      title: "11. Choosing clothes for high school graduation photos.",
      titleVi: "11. Chọn trang phục chụp ảnh kỷ yếu tốt nghiệp THPT.",
      bestChoice: "Taking photos with formal clothes",
      bestChoiceVi: "Chụp ảnh với trang phục trang trọng / lịch sự",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, taking photos with formal clothes is the best choice for my classmates.", vi: "Theo ý kiến của tôi, chụp ảnh với trang phục trang trọng là lựa chọn tốt nhất cho các bạn cùng lớp của tôi." },
        { tag: "Lý do 1", en: "First, formal clothes make the photos look beautiful and professional. They are suitable for such an important event.", vi: "Đầu tiên, trang phục trang trọng giúp bức ảnh trông đẹp và chuyên nghiệp. Chúng rất phù hợp cho một sự kiện quan trọng như vậy." },
        { tag: "Lý do 2", en: "Also, these photos can become wonderful memories of our school life. We can keep them for many years.", vi: "Ngoài ra, những bức ảnh này sẽ trở thành kỷ niệm tuyệt vời của tuổi học trò. Chúng tôi có thể lưu giữ chúng nhiều năm." },
        { tag: "Từ chối 1", en: "I do not choose taking photos with informal clothes because they may not look suitable for graduation.", vi: "Tôi không chọn chụp ảnh với trang phục thường ngày vì chúng trông có thể không phù hợp với lễ tốt nghiệp." },
        { tag: "Từ chối 2", en: "Also, I do not choose taking no photos at all because we may miss a special memory with our friends.", vi: "Ngoài ra, tôi không chọn việc không chụp ảnh nào vì chúng tôi có thể bỏ lỡ một kỷ niệm đặc biệt bên bạn bè." },
        { tag: "Kết bài", en: "For these reasons, I think taking photos with formal clothes is the best choice.", vi: "Vì những lý do này, tôi nghĩ chụp ảnh với trang phục trang trọng là lựa chọn tốt nhất." }
      ]
    },
    {
      id: "s12",
      num: 12,
      title: "12. Choosing a welcome present for your cousin.",
      titleVi: "12. Chọn quà chào mừng cho người anh/em họ.",
      bestChoice: "A smartphone",
      bestChoiceVi: "Một chiếc điện thoại thông minh",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, a smartphone is the best choice for my cousin.", vi: "Theo ý kiến của tôi, một chiếc điện thoại thông minh là lựa chọn tốt nhất cho anh/em họ của tôi." },
        { tag: "Lý do 1", en: "First, he can use it to contact his family and friends easily. This is very useful in daily life.", vi: "Đầu tiên, cậu ấy có thể dùng nó để liên lạc với gia đình và bạn bè dễ dàng. Điều này rất hữu ích trong cuộc sống hằng ngày." },
        { tag: "Lý do 2", en: "Also, he can use it for studying, working and finding information online.", vi: "Ngoài ra, cậu ấy có thể dùng điện thoại để học tập, làm việc và tìm kiếm thông tin trực tuyến." },
        { tag: "Từ chối 1", en: "I do not choose a motorbike because it is quite expensive and he may not need one immediately.", vi: "Tôi không chọn xe máy vì nó khá đắt và có thể cậu ấy chưa cần ngay lập tức." },
        { tag: "Từ chối 2", en: "Also, I do not choose giving him some money because it is not as special or meaningful as a present.", vi: "Ngoài ra, tôi không chọn tặng tiền mặt vì nó không đặc biệt và ý nghĩa bằng một món quà." },
        { tag: "Kết bài", en: "For these reasons, I think a smartphone is the best choice for him.", vi: "Vì những lý do này, tôi nghĩ một chiếc điện thoại thông minh là lựa chọn tốt nhất cho cậu ấy." }
      ]
    },
    {
      id: "s13",
      num: 13,
      title: "13. Your female friend wants to start eating healthier.",
      titleVi: "13. Một người bạn nữ của bạn muốn bắt đầu ăn uống lành mạnh hơn.",
      bestChoice: "Eating more fruits and vegetables",
      bestChoiceVi: "Ăn nhiều trái cây và rau xanh hơn",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, eating more fruits and vegetables is the best choice for my friend.", vi: "Theo ý kiến của tôi, ăn nhiều trái cây và rau xanh hơn là lựa chọn tốt nhất cho bạn của tôi." },
        { tag: "Lý do 1", en: "First, they contain many vitamins and minerals. They are good for her health and help her feel better.", vi: "Đầu tiên, chúng chứa nhiều vitamin và khoáng chất. Chúng tốt cho sức khỏe và giúp bạn ấy cảm thấy khỏe khoắn hơn." },
        { tag: "Lý do 2", en: "Also, she can easily add them to her daily meals. They are also easy to find in supermarkets.", vi: "Ngoài ra, bạn ấy có thể dễ dàng thêm chúng vào bữa ăn hằng ngày. Chúng cũng rất dễ tìm mua ở siêu thị." },
        { tag: "Từ chối 1", en: "I do not choose cooking at home because it takes time, especially when she is busy.", vi: "Tôi không chọn tự nấu ăn tại nhà vì việc đó tốn thời gian, đặc biệt khi bạn ấy bận rộn." },
        { tag: "Từ chối 2", en: "Also, I do not choose limiting processed foods because it only means eating less of some foods, not adding more healthy food to her meals.", vi: "Ngoài ra, tôi không chọn hạn chế thực phẩm chế biến sẵn vì điều đó chỉ là ăn ít đi một số món chứ không bổ sung thêm thực phẩm lành mạnh." },
        { tag: "Kết bài", en: "For these reasons, I think eating more fruits and vegetables is the best choice for her.", vi: "Vì những lý do này, tôi nghĩ ăn nhiều trái cây và rau xanh hơn là lựa chọn tốt nhất cho bạn ấy." }
      ]
    },
    {
      id: "s14",
      num: 14,
      title: "14. Choosing a birthday party menu.",
      titleVi: "14. Chọn thực đơn cho bữa tiệc sinh nhật.",
      bestChoice: "A BBQ party",
      bestChoiceVi: "Một bữa tiệc nướng BBQ",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, a BBQ party is the best choice for the birthday party.", vi: "Theo ý kiến của tôi, tiệc nướng BBQ là lựa chọn tốt nhất cho bữa tiệc sinh nhật." },
        { tag: "Lý do 1", en: "First, everyone can enjoy delicious food together. There are many kinds of food to choose from.", vi: "Đầu tiên, mọi người có thể cùng nhau thưởng thức đồ ăn ngon. Có rất nhiều món ăn đa dạng để lựa chọn." },
        { tag: "Lý do 2", en: "Also, a BBQ party is fun because family members can cook and talk together. It can create happy memories.", vi: "Ngoài ra, tiệc BBQ rất vui vì các thành viên có thể cùng nhau nướng đồ ăn và trò chuyện, tạo nên những kỷ niệm đẹp." },
        { tag: "Từ chối 1", en: "I do not choose a home-cooked meal because it may be too simple for a birthday party.", vi: "Tôi không chọn bữa cơm nhà thông thường vì nó có thể hơi đơn giản cho một bữa tiệc sinh nhật." },
        { tag: "Từ chối 2", en: "Also, I do not choose a seafood buffet because it may cost a lot of money.", vi: "Ngoài ra, tôi không chọn buffet hải sản vì chi phí có thể rất đắt đỏ." },
        { tag: "Kết bài", en: "For these reasons, I think a BBQ party is the best choice.", vi: "Vì những lý do này, tôi nghĩ tiệc nướng BBQ là lựa chọn tốt nhất." }
      ]
    },
    {
      id: "s15",
      num: 15,
      title: "15. Choosing a type of restaurant to open.",
      titleVi: "15. Chọn loại hình nhà hàng để mở kinh doanh.",
      bestChoice: "A Vietnamese restaurant",
      bestChoiceVi: "Một nhà hàng món Việt",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, opening a Vietnamese restaurant is the best choice.", vi: "Theo ý kiến của tôi, mở một nhà hàng món Việt là lựa chọn tốt nhất." },
        { tag: "Lý do 1", en: "First, Vietnamese food is popular with both local people and foreign visitors. There are many delicious dishes to choose from.", vi: "Đầu tiên, ẩm thực Việt Nam được cả người dân địa phương lẫn du khách nước ngoài yêu thích, với rất nhiều món ngon để lựa chọn." },
        { tag: "Lý do 2", en: "Also, the ingredients are easy to find in Vietnam, so I can save money.", vi: "Ngoài ra, nguyên liệu rất dễ tìm ở Việt Nam nên tôi có thể tiết kiệm chi phí." },
        { tag: "Từ chối 1", en: "I do not choose a breakfast diner because it mainly serves customers in the morning.", vi: "Tôi không chọn quán ăn sáng vì nó chủ yếu chỉ phục vụ khách vào buổi sáng." },
        { tag: "Từ chối 2", en: "Also, I do not choose a café and bakery because there are already many similar places, so the competition may be high.", vi: "Ngoài ra, tôi không chọn quán cà phê và bánh ngọt vì đã có quá nhiều nơi tương tự nên mức độ cạnh tranh rất cao." },
        { tag: "Kết bài", en: "For these reasons, I think a Vietnamese restaurant is the best choice.", vi: "Vì những lý do này, tôi nghĩ mở nhà hàng món Việt là lựa chọn tốt nhất." }
      ]
    },
    {
      id: "s16",
      num: 16,
      title: "16. Choosing a technology gift for your friend.",
      titleVi: "16. Chọn một món quà công nghệ cho bạn của bạn.",
      bestChoice: "A new laptop",
      bestChoiceVi: "Một chiếc máy tính xách tay mới",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, a new laptop is the best choice for my friend.", vi: "Theo ý kiến của tôi, một chiếc laptop mới là lựa chọn tốt nhất cho bạn của tôi." },
        { tag: "Lý do 1", en: "First, a laptop is very useful for studying and working. He can use it to do homework, write documents and search for information.", vi: "Đầu tiên, laptop rất hữu ích cho việc học tập và làm việc. Cậu ấy có thể dùng nó để làm bài tập, soạn tài liệu và tra cứu thông tin." },
        { tag: "Lý do 2", en: "Also, he can use it for a long time. It is a good investment for his future.", vi: "Ngoài ra, cậu ấy có thể sử dụng nó trong thời gian dài. Đó là một khoản đầu tư tốt cho tương lai." },
        { tag: "Từ chối 1", en: "I do not choose a tablet because it may not be as convenient as a laptop for doing difficult tasks.", vi: "Tôi không chọn máy tính bảng vì nó có thể không tiện lợi bằng laptop khi làm các tác vụ phức tạp." },
        { tag: "Từ chối 2", en: "Also, I do not choose a smartphone because he may already have one.", vi: "Ngoài ra, tôi không chọn điện thoại thông minh vì có thể cậu ấy đã có sẵn một chiếc rồi." },
        { tag: "Kết bài", en: "For these reasons, I think a new laptop is the best choice for him.", vi: "Vì những lý do này, tôi nghĩ một chiếc laptop mới là lựa chọn tốt nhất cho cậu ấy." }
      ]
    },
    {
      id: "s17",
      num: 17,
      title: "17. Choosing technology tools to help your sister study.",
      titleVi: "17. Chọn công cụ công nghệ giúp em/chị gái học tập.",
      bestChoice: "Online learning platforms",
      bestChoiceVi: "Các nền tảng học trực tuyến",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, online learning platforms are the best choice for my sister.", vi: "Theo ý kiến của tôi, các nền tảng học trực tuyến là lựa chọn tốt nhất cho em/chị gái tôi." },
        { tag: "Lý do 1", en: "First, she can study many different subjects online. There are many useful lessons and videos.", vi: "Đầu tiên, cô ấy có thể học nhiều môn khác nhau trực tuyến với rất nhiều bài giảng và video hữu ích." },
        { tag: "Lý do 2", en: "Also, she can study anytime and anywhere. This helps her save time and prepare better for her final exams.", vi: "Ngoài ra, cô ấy có thể học mọi lúc mọi nơi. Điều này giúp tiết kiệm thời gian và ôn thi cuối kỳ tốt hơn." },
        { tag: "Từ chối 1", en: "I do not choose note-taking apps because they only help her organize information, but they do not provide many lessons.", vi: "Tôi không chọn ứng dụng ghi chú vì chúng chỉ giúp sắp xếp thông tin chứ không cung cấp nhiều bài học." },
        { tag: "Từ chối 2", en: "Also, I do not choose flashcard apps because they are mainly useful for learning new words and remembering facts.", vi: "Ngoài ra, tôi không chọn ứng dụng thẻ ghi nhớ vì chúng chủ yếu chỉ hữu ích cho việc học từ mới và ghi nhớ dữ kiện." },
        { tag: "Kết bài", en: "For these reasons, I think online learning platforms are the best choice for her.", vi: "Vì những lý do này, tôi nghĩ các nền tảng học trực tuyến là lựa chọn tốt nhất cho cô ấy." }
      ]
    },
    {
      id: "s18",
      num: 18,
      title: "18. Choosing technology to help your mother with housework.",
      titleVi: "18. Chọn thiết bị công nghệ giúp mẹ làm việc nhà.",
      bestChoice: "A robotic vacuum cleaner",
      bestChoiceVi: "Một chiếc robot hút bụi",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, a robotic vacuum cleaner is the best choice for my mother.", vi: "Theo ý kiến của tôi, robot hút bụi là lựa chọn tốt nhất cho mẹ tôi." },
        { tag: "Lý do 1", en: "First, it can clean the floor automatically. This helps her save time and energy.", vi: "Đầu tiên, nó có thể tự động lau dọn sàn nhà, giúp mẹ tiết kiệm thời gian và công sức." },
        { tag: "Lý do 2", en: "Also, she can do other housework or relax while the robot is cleaning. It is very convenient for daily life.", vi: "Ngoài ra, mẹ có thể làm việc nhà khác hoặc nghỉ ngơi trong khi robot dọn dẹp. Nó rất tiện lợi cho sinh hoạt hằng ngày." },
        { tag: "Từ chối 1", en: "I do not choose a smart home assistant because it may not help her much with housework.", vi: "Tôi không chọn trợ lý nhà thông minh vì nó không giúp được nhiều cho việc dọn dẹp nhà cửa." },
        { tag: "Từ chối 2", en: "Also, I do not choose a smart kitchen appliance because it can only help her prepare food and does not clean the house.", vi: "Ngoài ra, tôi không chọn thiết bị bếp thông minh vì nó chỉ hỗ trợ chuẩn bị đồ ăn chứ không làm sạch nhà cửa." },
        { tag: "Kết bài", en: "For these reasons, I think a robotic vacuum cleaner is the best choice for her.", vi: "Vì những lý do này, tôi nghĩ robot hút bụi là lựa chọn tốt nhất cho mẹ." }
      ]
    },
    {
      id: "s21",
      num: 21,
      title: "21. Building inexpensive houses in earthquake zones.",
      titleVi: "21. Xây dựng nhà chi phí thấp ở vùng hay xảy ra động đất.",
      bestChoice: "Houses with reinforced walls",
      bestChoiceVi: "Những ngôi nhà có tường gia cố chắc chắn",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, houses with reinforced walls are the best choice.", vi: "Theo ý kiến của tôi, những ngôi nhà có tường gia cố là lựa chọn tốt nhất." },
        { tag: "Lý do 1", en: "First, reinforced walls make houses stronger and safer during earthquakes. They can help protect people inside.", vi: "Đầu tiên, tường gia cố giúp ngôi nhà vững chắc và an toàn hơn khi xảy ra động đất, giúp bảo vệ người ở bên trong." },
        { tag: "Lý do 2", en: "Also, this solution can help reduce damage to houses and save money in the long term.", vi: "Ngoài ra, giải pháp này giúp giảm thiệt hại cho ngôi nhà và tiết kiệm tiền về lâu dài." },
        { tag: "Từ chối 1", en: "I do not choose houses with light roofs because they only make the roofs lighter, but the walls may still be weak.", vi: "Tôi không chọn nhà mái nhẹ vì nó chỉ làm phần mái nhẹ hơn trong khi tường nhà vẫn có thể yếu." },
        { tag: "Từ chối 2", en: "Also, I do not choose houses with flexible foundations because they may be more expensive to build.", vi: "Ngoài ra, tôi không chọn nhà có nền móng linh hoạt vì chi phí xây dựng có thể đắt đỏ hơn." },
        { tag: "Kết bài", en: "For these reasons, I think houses with reinforced walls are the best choice.", vi: "Vì những lý do này, tôi nghĩ nhà có tường gia cố là lựa chọn tốt nhất." }
      ]
    },
    {
      id: "s22",
      num: 22,
      title: "22. Supporting people after a terrible storm.",
      titleVi: "22. Hỗ trợ người dân sau một cơn bão lớn.",
      bestChoice: "Donating money",
      bestChoiceVi: "Quyên góp tiền",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, donating money is the best choice.", vi: "Theo ý kiến của tôi, quyên góp tiền là lựa chọn tốt nhất." },
        { tag: "Lý do 1", en: "First, the money can help people buy food, clean water, clothes and medicine. These things are very important after a storm.", vi: "Đầu tiên, số tiền đó có thể giúp người dân mua thực phẩm, nước sạch, quần áo và thuốc men. Đây là những thứ rất thiết yếu sau bão." },
        { tag: "Lý do 2", en: "Also, people can use the money to repair their houses and buy necessary things.", vi: "Ngoài ra, người dân có thể dùng tiền để sửa chữa nhà cửa và mua sắm những vật dụng cần thiết." },
        { tag: "Từ chối 1", en: "I do not choose volunteering to repair infrastructure because it may be dangerous and requires special skills.", vi: "Tôi không chọn tình nguyện sửa chữa cơ sở hạ tầng vì việc này có thể nguy hiểm và đòi hỏi kỹ năng chuyên môn." },
        { tag: "Từ chối 2", en: "Also, I do not choose planning my own fundraising event because it takes a lot of time and effort.", vi: "Ngoài ra, tôi không chọn tự tổ chức sự kiện gây quỹ vì việc đó tốn rất nhiều thời gian và công sức." },
        { tag: "Kết bài", en: "For these reasons, I think donating money is the best choice.", vi: "Vì những lý do này, tôi nghĩ quyên góp tiền là lựa chọn tốt nhất." }
      ]
    },
    {
      id: "s23",
      num: 23,
      title: "23. Encouraging students to save energy.",
      titleVi: "23. Khuyến khích học sinh, sinh viên tiết kiệm năng lượng.",
      bestChoice: "Unplugging electronic devices when not used",
      bestChoiceVi: "Rút phích cắm các thiết bị điện tử khi không sử dụng",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, unplugging electronic devices when not used is the best choice.", vi: "Theo ý kiến của tôi, rút phích cắm các thiết bị điện tử khi không sử dụng là lựa chọn tốt nhất." },
        { tag: "Lý do 1", en: "First, it helps save electricity and reduce energy waste. Students can easily do this every day.", vi: "Đầu tiên, việc này giúp tiết kiệm điện và giảm lãng phí năng lượng. Học sinh có thể dễ dàng thực hiện mỗi ngày." },
        { tag: "Lý do 2", en: "Also, it does not cost any money. Everyone can take part in this campaign.", vi: "Ngoài ra, việc này không tốn bất kỳ chi phí nào. Mọi người đều có thể tham gia chiến dịch này." },
        { tag: "Từ chối 1", en: "I do not choose installing solar panels on the roof because it costs a lot of money.", vi: "Tôi không chọn lắp đặt tấm pin năng lượng mặt trời trên mái nhà vì chi phí rất tốn kém." },
        { tag: "Từ chối 2", en: "Also, I do not choose using public transport because it mainly helps reduce air pollution, not electricity use at school.", vi: "Ngoài ra, tôi không chọn sử dụng phương tiện công cộng vì nó chủ yếu giúp giảm ô nhiễm không khí chứ không giảm lượng điện tiêu thụ ở trường." },
        { tag: "Kết bài", en: "For these reasons, I think unplugging electronic devices is the best choice.", vi: "Vì những lý do này, tôi nghĩ rút phích cắm thiết bị điện tử là lựa chọn tốt nhất." }
      ]
    },
    {
      id: "s24",
      num: 24,
      title: "24. Reducing the use of single-use plastics.",
      titleVi: "24. Giảm thiểu việc sử dụng đồ nhựa dùng một lần.",
      bestChoice: "Using reusable water bottles",
      bestChoiceVi: "Sử dụng bình nước tái sử dụng nhiều lần",
      paragraphs: [
        { tag: "Mở bài", en: "In my opinion, using reusable water bottles is the best choice for my classmates and me.", vi: "Theo ý kiến của tôi, sử dụng bình nước tái sử dụng là lựa chọn tốt nhất cho tôi và các bạn cùng lớp." },
        { tag: "Lý do 1", en: "First, we can use them every day instead of buying plastic water bottles. This helps reduce plastic waste.", vi: "Đầu tiên, chúng tôi có thể dùng bình mỗi ngày thay vì mua chai nước nhựa, giúp giảm rác thải nhựa." },
        { tag: "Lý do 2", en: "Also, they are easy to carry and can be used for a long time. We can also save money.", vi: "Ngoài ra, bình nước rất dễ mang theo và dùng được lâu dài. Chúng tôi cũng có thể tiết kiệm tiền." },
        { tag: "Từ chối 1", en: "I do not choose using cloth shopping bags because students do not go shopping every day.", vi: "Tôi không chọn dùng túi vải đi mua sắm vì học sinh, sinh viên không đi mua sắm mỗi ngày." },
        { tag: "Từ chối 2", en: "Also, I do not choose using glass or steel containers because they may be heavy and difficult to carry.", vi: "Ngoài ra, tôi không chọn hộp đựng bằng thủy tinh hoặc thép vì chúng có thể nặng và khó mang theo." },
        { tag: "Kết bài", en: "For these reasons, I think using reusable water bottles is the best choice.", vi: "Vì những lý do này, tôi nghĩ sử dụng bình nước tái sử dụng là lựa chọn tốt nhất." }
      ]
    }
  ]
};
