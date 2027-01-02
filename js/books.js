/* 이번 주 책 (이북 읽기) — 읽기 화면과 책 내용이 모두 이 파일에 있어요.
   학생 화면(index.html)은 DSBooks.card(QL_BOOK 값, 레슨 번호, 학생ID)로 카드를 넣고, DSBooks.open(책, ctx)로 열어요.
   책 추가: BOOKS에 한 권을 넣고 그림을 books/{dir}/1.. 순서로 둬요. 포인트와 레슨 완료 수에는 들어가지 않아요. */
(function () {
  const FKB = 'https://freekidsbooks.org/wp-content/uploads/';
  const OWN = { by: '글·그림: 대구상인 캠퍼스 (DS)', lic: '' };
  const CHANGED = '바꾼 점: 그림 크기를 줄이고, 글을 그림 밖으로 옮겼어요.';
  const BOOKS = [
    { id: 'gappu', dir: 'gappu', ext: 'jpg', lv: 'SD1-2', lesson: 1, title: "Gappu Can't Dance", ko: '공연 춤을 연습하는 Gappu', task: 'page',
      credit: { by: '글: Menaka Raman · 그림: Krishna Chandran', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2021/06/gappu-can-t-dance-pratham-FKB.pdf', lic: 'CC BY 4.0' },
      pages: [
        ["Gappu Can't Dance"],
        ["Komal Ma'am is showing 1A dance steps for Wednesday's class play."],
        ['Thaka dhimi thai!', '“Lift your left hand high.”'],
        ['Uh-oh!', 'Gappu lifts her right hand.', "Gappu can't dance!"],
        ['Bippity bop bop boom!', '“Run fast around the room.”'],
        ['Uh-oh!', 'Gappu is too slow.', "Gappu can't dance!"],
        ['Thaka-dina-din tak!', '“Everybody jump up.”'],
        ['Uh-oh!', 'Gappu sits down.', "Gappu can't dance!"],
        ['Dooby doop diddly din din!', '“Put your right leg in.”'],
        ['Uh-oh!', 'Gappu puts her right leg out.', "Gappu can't dance!"],
        ['Everyone giggles and points, as Gappu gets it wrong.', "But Komal Ma'am knows what to do.", 'She tells the class, “Follow Gappu!”'],
        ['Thaka dhimi thai! Some hands low, some hands high.', 'Bippity bop bop boom! Fast and slow around the room.', "Thaka-dina-din tak! It doesn't matter if you're down or up.", 'Dooby doop diddly din din! Just make sure you join in.'],
        ['Gappu CAN dance.', 'And so can you!']],
      quiz: [
        ['What are the kids getting ready for?', ['a class play', 'a test', 'a birthday party'], 0],
        ['The teacher says, “Everybody jump up.” What does Gappu do?', ['She jumps up.', 'She sits down.', 'She goes home.'], 1],
        ['What does the teacher tell the class at the end?', ['“Stop dancing!”', '“Go home!”', '“Follow Gappu!”'], 2]] },
    { id: 'grandma-dance', dir: 'grandma-dance', ext: 'svg', lv: 'SD1-2', lesson: 2, title: "Grandma Can Dance!", ko: "할머니가 무대에 올라요", task: 'page', credit: OWN,
      pages: [
        ["Mia and her friends are in a dance group.", "The show is today!"],
        ["Mia's phone rings.", "It is Sam.", "“I'm sick,” he says. “I can't dance today.”"],
        ["“Oh no!” says Mia. “The dance needs four people.”", "Now there are only three."],
        ["“Who can dance with us?” Joy asks.", "Mia's brother can't. He is too small.", "The dog can't. He only runs in circles!"],
        ["“I can dance,” says Grandma.", "The kids look at Grandma.", "“You can?” Mia asks."],
        ["Grandma turns on the music.", "She steps left. She steps right.", "She spins and claps!", "“Wow!” the kids shout."],
        ["“You step too fast, Ben,” Grandma says.", "“Listen to the beat. One, two, three, four!”", "Now everyone dances together."],
        ["At the show, Grandma dances in the front.", "She jumps up high.", "People clap and clap!"],
        ["“Where did you learn to dance?” Mia asks.", "Grandma shows her an old picture.", "Young Grandma is onstage, and she is dancing!"]],
      quiz: [
        ["Why can't Sam dance today?", ["He is too small.", "He is sick.", "He has no shoes."], 1],
        ["How many people does the dance need?", ["four", "three", "five"], 0],
        ["What is in the old picture?", ["Mia's brother", "a dog in a show", "Young Grandma dancing onstage"], 2]] },
    { id: 'music-stopped', dir: 'music-stopped', ext: 'svg', lv: 'SD1-2', lesson: 3, title: "The Music Stopped!", ko: "공연 중에 음악이 뚝 끊겼어요", task: 'page', credit: OWN,
      pages: [
        ["Tonight is the school concert.", "Kai and Nora are onstage.", "“Are you ready?” Kai asks."],
        ["The music starts.", "Kai and Nora spin in circles.", "They wave their arms to the music."],
        ["Then it is quiet.", "The music stopped!"],
        ["Kai looks at Nora. Nora looks at Kai.", "The audience looks at them too.", "What can they do now?"],
        ["Mr. Park pushes a button.", "He pushes it again.", "“It doesn't work!” he says."],
        ["Clap. Clap. Clap, clap, clap!", "Someone is clapping.", "It is a little girl!"],
        ["Her mom claps too. Then her dad claps.", "Soon everyone in the audience claps to the beat."],
        ["Nora smiles. “That's our music!”", "Kai steps to the beat.", "They jump up high and spin again."],
        ["The dance ends, and everyone shouts, “Hooray!”", "“Who made the music?” Mr. Park asks.", "Kai points at the audience. “They did!”"]],
      quiz: [
        ["What happens in the middle of the dance?", ["Nora falls down.", "The music stops.", "The lights go out."], 1],
        ["Who claps first?", ["a little girl", "Mr. Park", "Kai"], 0],
        ["Kai says, “They did!” Who are “they”?", ["the teachers", "Kai and Nora", "the people in the audience"], 2]] },
    { id: 'rain-song', dir: 'rain-song', ext: 'jpg', lv: 'SD1-2', lesson: 4, title: "Singing in the Rain", ko: "노래를 부르면 비가 와요", task: 'page',
      credit: { by: '글: Mala Kumar, Manisha Chaudhry · 그림: Rajiv Eipe', pub: '© Pratham Books, 2015 · StoryWeaver', src: FKB + '2019/09/Singing-in-the-Rain-FKB-Stories.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고, 글을 그림 밖으로 옮겼어요. 잘못된 철자 하나를 고쳤어요.' },
      pages: [
        ["Singing in the Rain"],
        ["Sukhiya Kaka lived in a village called Bitauna.", "Bitauna was famous all over Rajasthan for its singers.", "No celebration was complete without Sukhiya Kaka's sweet songs.", "Today he had been invited to village Jhalaura."],
        ["Sukhiya Kaka twirled his big moustache and set off.", "He was singing raag Malhar. ...Come to me o rolling clouds..."],
        ["Suddenly, he heard, dhupp dhupp dhupp dhupp!", "Was someone giving a beat to his song?", "Dinoo, the dinosaur came running towards him.", "Sukhiya Kaka was so happy to see him!"],
        ["You don't get such a BIG listener every day! ...", "Come to me o rolling clouds, shower me with lovely rain!", "Sukhiya Kaka and Dinoo sang a duet and did a little jig to keep time."],
        ["The clouds just had to listen to them!", "Lightning flashed and the wind danced.", "Dark clouds came rolling in.", "Sukhiya Kaka and Dinoo laughed with joy."],
        ["As the rain came pouring down, Sukhiya Kaka and Dinoo shared a small umbrella.", "Then off they went to Jhalaura following the smell of yummy pakoras, singing ...O thank you for the lovely rain...O..la la la."]],
      quiz: [
        ["Who runs to Sukhiya Kaka?", ["a lion", "a dinosaur", "a cow"], 1],
        ["What do Sukhiya Kaka and Dinoo do together?", ["They sing and dance.", "They read a book.", "They go to sleep."], 0],
        ["What happens after they sing?", ["It snows.", "The sun gets hot.", "It rains."], 2]] },
    { id: 'pizza-7', dir: 'pizza-7', ext: 'svg', lv: 'SD1-2', lesson: 5, title: "Pizza for Number 7", ko: "길 잃은 피자 배달원을 도와줘요", task: 'page', credit: OWN,
      pages: [
        ["Dani is from Brazil.", "His family moved here last week.", "He doesn't know anyone yet."],
        ["Dani is by his front door.", "A woman stops her bike.", "She has a pizza box."],
        ["“Excuse me,” she says. “Where is number 7?”", "“I just started this job. I'm lost!”", "“I'm new here too,” Dani says."],
        ["“But I can help you,” says Dani.", "“Let's look at the numbers.”", "Here is number 3. Here is number 5."],
        ["They walk by the bakery.", "They walk by the hair salon.", "There are no numbers here!"],
        ["They go back to number 5.", "But the next house is number 9!", "“Where is number 7?” the woman asks."],
        ["Dani looks behind a big tree.", "There is a house with a blue door.", "“Here it is! Number 7!” he exclaims."],
        ["Knock, knock! A boy opens the door.", "“My pizza!” he says. “No one can find my house!”", "“I can!” says Dani."],
        ["“Do you want some pizza?” the boy asks.", "Now Dani knows where number 7 is.", "And he has a new friend!"]],
      quiz: [
        ["Why is the woman lost?", ["Her bike is broken.", "She is new at her job.", "It is dark outside."], 1],
        ["Where is number 7?", ["behind a big tree", "next to the bakery", "in the hair salon"], 0],
        ["What does Dani get at the end?", ["a new bike", "a new job", "a new friend"], 2]] },
    { id: 'laundry-day', dir: 'laundry-day', ext: 'jpg', lv: 'SD1-2', lesson: 6, title: "Laundry Day", ko: "온 동네가 빨래하는 날", task: 'page',
      credit: { by: '글: Mathangi Subramanian · 그림: Shambhavi Singh', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2019/03/laundry-day_FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고, 글만 있던 쪽을 그림 쪽과 합쳤어요.' },
      pages: [
        ["Laundry Day"],
        ["My name is Mary.", "This is where I live."],
        ["Today is a new day.", "That means it's time to do the washing."],
        ["Everyone's arms are covered in bubbles."],
        ["Soapy puddles make rainbows in the streets."],
        ["Grace Aunty washes her uniform.", "Tomorrow she will wear it to her clinic."],
        ["Jauna Aunty hangs up the blanket her grandmother wove in her village.", "The yarn is dyed the colours of Jauna Aunty's home."],
        ["Fatima Aunty's line is draped with scarves.", "They will smell sweet when she wraps them around her head."],
        ["Zakir Chacha's autowalla uniform hangs outside his house.", "He sews a missing button onto the clean shirt."],
        ["At Geetha Aunty's house, cotton saris sway in the breeze.", "They sound like birds flapping their wings."],
        ["Joseph Uncle's line is covered with socks.", "They keep his feet warm during his shift as a security guard."],
        ["My brother, David, and I start washing our school uniforms.", "We scrub away the ink stains on the pockets and the chalk dust on the sleeves."],
        ["Tomorrow, our clothes will get dirty again.", "But right now, everything is clean."]],
      quiz: [
        ["What is everyone doing today?", ["cooking dinner", "washing clothes", "painting a house"], 1],
        ["What does Zakir Chacha sew onto his shirt?", ["a button", "a pocket", "a flower"], 0],
        ["What will happen to the clothes tomorrow?", ["They will be gone.", "They will be too small.", "They will get dirty again."], 2]] },
    { id: 'cat-map', dir: 'cat-map', ext: 'svg', lv: 'SD1-2', lesson: 7, title: 'The Cat with a Map', ko: '지도를 가진 고양이를 따라가요', task: 'page', credit: OWN,
      pages: [
        ['Hana moved here last week.', "She doesn't know the neighborhood yet."],
        ['Someone knocks on the door.', 'Knock, knock!', 'Hana opens it.', 'It is a cat!'],
        ['The cat has a small bag.', 'In the bag, there is a map.', '“Is this your map?” Hana asks.', 'The cat jumps up and walks away.', '“Wait for me!” Hana shouts.'],
        ['She follows the cat around the neighborhood.', 'They walk by the hair salon.', 'A woman waves.', 'Hana waves back.'],
        ['They stop at the stationery store.', "“Hi, Button!” a boy says. “Who's your friend?”", "“I'm Hana,” she says. “I just moved here.”", "“I'm Leo,” the boy says. “Button greets everyone!”"],
        ['Hana looks at the map.', 'There is a red star on it.', '“What is this place?” she asks.', '“I know!” Leo says. “Follow me!”'],
        ['It is the bakery!', 'Button sits down by the door.', 'The baker laughs and gives Button a fish.'],
        ['“Button shows new people around,” the baker says.', '“Then I give him a fish. Welcome, Hana!”'],
        ['At home, Hana takes a clean paper.', 'She draws the roads and the stores.', 'She draws two new friends too.']],
      quiz: [
        ["What is in the cat's bag?", ['a fish', 'a map', 'a donut'], 1],
        ['Where is the red star on the map?', ['the hair salon', 'the stationery store', 'the bakery'], 2],
        ['Why does the baker give Button a fish?', ['Button shows new people around.', 'Button is lost.', 'Button draws a map.'], 0]] },
    { id: 'make-things', dir: 'make-things', ext: 'jpg', lv: 'SD1-2', lesson: 8, title: "I Can Make Things!", ko: "나는 그리고 만들 수 있어요", task: 'page',
      credit: { by: '글: Mini Shrinivasan · 그림: Tanvee Nabar', pub: '© Pratham Books, 2013 · StoryWeaver', src: FKB + '2019/11/FKB-Stories-I-Can-Make-Things.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고 빈 곳을 잘라 냈어요. 글을 그림 밖으로 옮겼어요.' },
      pages: [
        ["I Can Make Things!"],
        ["I am a big boy now.", "I can draw and I can make things."],
        ["I draw my mother, she sits still."],
        ["I draw my sister, she does not sit still."],
        ["I draw many things."],
        ["But I am told not to draw on the wall."],
        ["I can make things."],
        ["I make a drawing of a cat, she is fat."],
        ["I make a fish.", "It is small."],
        ["I make paper boats, birds and planes."],
        ["I make houses and trains."],
        ["My sister makes a mess!", "I can make many things.", "But my sister cannot!"]],
      quiz: [
        ["Who sits still for the boy?", ["his sister", "his mother", "his cat"], 1],
        ["Where can't the boy draw?", ["on the wall", "on paper", "at the table"], 0],
        ["What does his sister make?", ["a train", "a fish", "a mess"], 2]] },
    { id: 'busy-day', dir: 'busy-day', ext: 'jpg', lv: 'SP1-2', lesson: 1, title: "A Very Busy Day", ko: '엄마와 시내로 쇼핑을 가요', task: 'retell', credit: { by: '글: Chisanga Mukuka · 그림: El Marto · 디자인: Christian Mokuba · 편집: Joey Kok', pub: '© Book Dash, 2019 · bookdash.org', src: FKB + '2020/05/a-very-busy-day_en_BookDash-FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림을 자르고 크기를 줄였어요. 글을 그림 밖으로 옮겼어요.' },
      pages: [
        ["A Very Busy Day"],
        ["Today is a very busy day!", "Mama and I have lots of things to do and see."],
        ["We walk to the station and find people in a queue.", "Old people and young people, loud people and quiet people, all going to town."],
        ["Through the minibus window, I see cars driving by.", "Fast cars and slow cars, big cars and small cars."],
        ["There are so many buildings in town!", "Tall ones and short ones, glass ones and brick ones, everywhere I look."],
        ["Mama and I walk in and out of shops.", "Shops for clothes and shops for books, shops for bags and all sorts of things."],
        ["Mama tries on some shoes.", "Red shoes and green shoes, high shoes and low shoes."],
        ["Hello! Bonjour! Ola! Jambo!"],
        [],
        ["In a big store, we fill a trolley with food.", "Boxes of cereal, and sacks of fruit.", "Bags of flour and bottles of juice."],
        ["Mama shows me the toys and asks me to choose!", "There are soft toys and round toys, loud toys and fast toys."],
        ["Today we've bought lots of things!", "Bags of food and bags of clothes.", "A pair of shoes and even some treats."],
        ["Back at home, in our quiet house, I take out the special gift that Mama bought just for me!"]],
      quiz: [
        ["Where do the girl and Mama go?", ["to town", "to school", "to the beach"], 0],
        ["What does Mama try on?", ["hats", "shoes", "shirts"], 1],
        ["What does the girl do at the end?", ["She goes back to the store.", "She makes dinner.", "She takes out her special gift."], 2]] },
    { id: 'missing-money', dir: 'missing-money', ext: 'svg', lv: 'SP1-2', lesson: 2, title: "The Case of the Missing Money", ko: '사라진 용돈의 범인을 찾아요', task: 'retell', credit: OWN,
      pages: [
        ["Jisu opened her wallet. It was empty again!", "“My allowance is gone!” she shouted. “Someone took it!”"],
        ["Her brother Jun put on his detective hat.", "“I don't see a thief,” he said. “But I can help you find one.”"],
        ["He gave her a small notebook.", "“Write down every expense,” he said. “Don't forget anything!”"],
        ["On Monday, Jisu got ten dollars.", "She wrote the total in her notebook.", "After school, she bought a snack for two dollars. She wrote that down too."],
        ["On Tuesday, she bought a pen for one dollar and a soda for one dollar.", "On Wednesday, she bought two more snacks.", "“Snacks don't cost much,” she said."],
        ["On Thursday, Jisu opened her wallet.", "She had only two dollars!", "“The thief came back!” she shouted."],
        ["“Let's look at your notebook,” Jun said.", "They subtracted each expense from the total.", "“You have two dollars left,” Jun said. “That's right. Nobody took your money.”"],
        ["Jisu looked at the list again.", "Snack, snack, snack!", "“Oh no,” she said. “I am the thief!”"],
        ["The next week, Jisu made a plan.", "She bought only one snack, and she saved five dollars.", "“Case closed!” Jun said."]],
      quiz: [
        ["What did Jun give Jisu?", ["ten dollars", "a small notebook", "a snack"], 1],
        ["How much money did Jisu have on Thursday?", ["two dollars", "five dollars", "ten dollars"], 0],
        ["Where did Jisu's money go?", ["Jun took it.", "She lost it at school.", "She spent it on snacks and other things."], 2]] },
    { id: 'empty-jar', dir: 'empty-jar', ext: 'svg', lv: 'SP1-2', lesson: 3, title: 'The Empty Jar', ko: '망원경을 사려고 돈을 모아요', task: 'retell', credit: OWN,
      pages: [
        ['Every Friday, Grandma gave Sora five dollars.', 'By Saturday, the money was always gone.'],
        ['One afternoon, Sora saw a telescope in a shop window.', 'It cost sixty dollars.', '“Grandma, can I borrow sixty dollars?” she asked.', '“No way!” Grandma laughed. “But I can loan you this.”', 'It was an empty jar.'],
        ['“A jar?” Sora said. “Saving up will take forever!”', '“Not forever,” Grandma replied. “Just twelve weeks.”'],
        ['So Sora started saving.', 'The first week was easy.', 'The second week was hard, because her friends all bought ice cream.', 'Next, she drew a line on the jar for every five dollars.'],
        ['After six weeks, the jar was half full.', 'Then her brother Min ran in. He looked worried.', "“I broke my friend's kite,” he said.", '“I owe him ten dollars, and I only have two.”'],
        ['Sora looked at the jar for a long time.', 'Then she took out eight dollars.', '“You can pay me back,” she said. “One dollar every week.”'],
        ['Min paid her back every week, just like he promised.', 'Finally, the jar was full.', 'Sora had enough!'],
        ['That night, Sora, Min, and Grandma looked at the moon through the telescope.', '“It looks so close!” Min said.'],
        ['Sora washed the empty jar and gave it to Min.', "“It's your turn,” she said.", '“What are you saving up for?”']],
      quiz: [
        ['How much did the telescope cost?', ['five dollars', 'ten dollars', 'sixty dollars'], 2],
        ['Why did Min need money?', ["He broke his friend's kite.", 'He wanted ice cream.', 'He lost the jar.'], 0],
        ['What did Sora do at the end?', ['She bought a new jar.', 'She gave the jar to Min.', 'She borrowed more money.'], 1]] },
    { id: 'tiny-chair', dir: 'tiny-chair', ext: 'svg', lv: 'SP1-2', lesson: 4, title: "The Tiny Chair", ko: '온라인으로 의자를 주문했는데…', task: 'retell', credit: OWN,
      pages: [
        ["Mina's desk chair was broken.", "“I need a new chair,” she said."],
        ["“Do we have to go to the store?” Mina asked.", "“No,” Dad said. “Let's try shopping online.”", "He turned on the computer."],
        ["The online shop had a big selection.", "There were red chairs, green chairs, and purple chairs.", "“Look at this blue one!” Mina said. “It costs only five dollars!”"],
        ["“That's very cheap,” Dad said. “Did you check the size?”", "“It looks perfect!” Mina said. “Can we order it?”", "So they ordered the blue chair."],
        ["Two days later, a box came.", "It was a very small box.", "“Where is the rest of it?” Mina asked."],
        ["She opened the box.", "Inside, there was a beautiful blue chair.", "It was as small as her hand!"],
        ["Mina looked at the website again.", "Under the price, it said, “Chair for dolls.”", "“Oh,” she said. “I didn't read that part.”"],
        ["This time, Mina read everything.", "She checked the size, the color, and the price.", "Then they ordered a real chair."],
        ["Now Mina sits on her big blue chair.", "And who sits on the tiny chair?", "Her hamster does!"]],
      quiz: [
        ["Why did Mina need a new chair?", ["Her chair was broken.", "Her chair was too big.", "Her hamster wanted one."], 0],
        ["Why was the blue chair so cheap?", ["It was old.", "It was broken.", "It was for dolls."], 2],
        ["What did Mina do the second time?", ["She went to a store.", "She checked the size, the color, and the price.", "She ordered two chairs."], 1]] },
    { id: 'sun-off', dir: 'sun-off', ext: 'svg', lv: 'SP1-2', lesson: 5, title: "Who Turned Off the Sun?", ko: '낮인데 갑자기 어두워졌어요', task: 'retell', credit: OWN,
      pages: [
        ["It was a sunny afternoon.", "Bora and her little brother Jay played soccer in the park."],
        ["Jay kicked the ball high.", "Then he looked around. “Why is it getting dark?” he asked. “It's only two o'clock!”"],
        ["The birds stopped singing. The air felt cold.", "A street light turned on.", "“Who turned off the sun?” Jay cried."],
        ["“Don't look at the sun!” Bora said. “It can hurt your eyes.”", "“Let's go home. I can show you what is happening.”"],
        ["At home, Bora turned on a lamp.", "“Imagine this lamp is the sun,” she said.", "“The soccer ball is Earth, and the ping-pong ball is the moon.”"],
        ["Bora moved the small ball slowly around the big ball.", "“The moon goes around Earth,” she said."],
        ["Then the small ball moved between the lamp and the soccer ball.", "“Look! The moon casts a shadow on Earth!” Jay said.", "“Yes, and we are in that shadow,” Bora said. “It's called a solar eclipse.”"],
        ["Soon, light came in through the window.", "The birds started to sing again."],
        ["“So the moon did it!” Jay said. “Does it happen every day?”", "“No,” Bora laughed. “But we can play soccer every day. Let's go!”"]],
      quiz: [
        ["What happened while they played soccer?", ["It started to rain.", "It got dark.", "They lost the ball."], 1],
        ["What was the lamp in Bora's model?", ["the sun", "the moon", "Earth"], 0],
        ["When does a solar eclipse happen?", ["when Earth stops spinning", "when the sun goes around the moon", "when the moon is between Earth and the sun"], 2]] },
    { id: 'unni', dir: 'unni', ext: 'jpg', lv: 'SP1-2', lesson: 6, title: "Unni's Wish", ko: '전기가 없는 집에 사는 Unni의 소원', task: 'retell', credit: { by: '글: Meryl Garcia · 그림: Fahad Faizal', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2024/06/2406-unni-s-wish-FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고, 글을 그림 밖으로 옮겼어요. 책 뒤의 정보 글을 줄이고 퀴즈를 새로 만들었어요.' },
      pages: [
        ["Unni's Wish"],
        ["THUMP, THUMP, THUMP!", "The noise wakes up Unni and he looks out of the window.", "Some men are digging and hammering near his home. There are thick wires and wooden poles all around them.", "Unni wonders if they are building a new house in the forest."],
        ["Unni finds Amma pressing his school uniform with a clothes iron full of hot coal.", "“Amma, who are these men working outside our home?” asks Unni.", "“You'll find out soon. Now go and eat your idlis before they become cold,” replies Amma, with a mysterious smile."],
        ["After breakfast, Unni pulls on his warm uniform. “Bye, Amma!”", "Unni hurries through the forest towards the coffee estate. His best friend Ammu lives here. There she is, waving at him!", "“Let's race!” says Ammu. And off they go!"],
        ["The two friends zip through the coffee plants. They circle around the big mango tree. They hop across the stream.", "And finally, they reach the road that leads to school."],
        ["Unni listens to Ammu humming a tune as they walk to class.", "It's from her favourite cartoon show on TV. “The boy in the cartoon fights villains using his magic glasses!” she explains.", "Unni wonders when he will have a TV at home."],
        ["TRINGGGGG! The school bell rings.", "Unni and Ammu hurry to catch the bench under the fan. What a wonderful breeze!", "Unni imagines sleeping under a fan at home. It would be great in the summer!"],
        ["At break time, Unni and his friends run out to play. It's a very hot day and they soon get thirsty. They go to Kuttan Chettan's shop to buy lime juice.", "BRRR! The glass feels cold in Unni's sticky hands!", "“If we had a fridge at home, Amma's lime juice would taste this good,” Unni mumbles to himself."],
        ["Unni's head is bursting with questions. He decides to find Janaki Miss.", "“Kuttan Chettan's shop has a fridge but we don't have one at home. There's a fan at school but we don't have one in our room. Ammu has a TV at home but I don't. Why is that, Miss?” asks Unni."],
        ["“Where do you live?” Janaki Miss asks.", "“In the forest, Miss. Beyond the coffee estate.”", "“Oho! Lights, fans, fridges and TVs need electricity to work. It sounds like your home doesn't have an electricity connection.”", "“But why?” asks Unni.", "Janaki Miss replies, “Electricity comes through wires from the village power station. Since you live deep in the forest, it is difficult for the wires to reach your home.”", "Unni is disappointed."],
        ["After school, the two friends race back to Ammu's home in the coffee estate. The sun is setting.", "Ammu turns on the tubelight. “I'm going to go study now,” she says.", "“It's getting dark. Let me get home quickly. I need to light the kerosene lamp,” says Unni, sighing."],
        ["Outside their house, Unni sees his father talking to some men. It's the men who made all that noise in the morning.", "“What is happening, Acha?” Unni asks."],
        ["Everyone turns and smiles at him.", "Amma points to a switch on the wall. Unni presses the switch and...", "TA DA! THE ROOM LIGHTS UP!", "Everyone claps. This can only mean one thing...", "“I can't believe it!” says Unni. “Our house finally has electricity!”"],
        ["Unni can now study under the tubelight,", "sleep under the fan,", "drink chilled lime juice,", "and finally watch the adventures of the superhero with magic glasses!"],
        ["Did You Know?", "Electricity can be created in many ways. In India, it is mainly produced by burning coal.", "We also generate electricity from water, wind and sunlight."]],
      quiz: [
        ["Why doesn't Unni have a TV or a fan at home?", ["His home has no electricity.", "His mother does not like them.", "The shop does not sell them."], 0],
        ["What are the men near Unni's home doing?", ["building a new school", "bringing electricity to his home", "picking coffee"], 1],
        ["What happens when Unni presses the switch?", ["The bell rings.", "The TV breaks.", "The room lights up."], 2]] },
    { id: 'stage-fright', dir: 'stage-fright', ext: 'jpg', lv: 'SP1-2', lesson: 7, title: 'Stage Fright', ko: '무대가 무서운 Champa의 노래', task: 'retell',
      credit: { by: '글: Yamini Vijayan · 그림: Somesh Kumar', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2020/05/stage-fright-pratham-FKB.pdf', lic: 'CC BY 4.0' },
      pages: [
        ['Stage Fright'],
        ['Champa loves singing more than anything else in the whole wide world.', 'She sings in the bathroom. And on the roof.', 'She sings to the hills. And to the moon.'],
        ['She sings like a lion. And like a bee.', 'She sings through rain. And through heat.', 'When Champa sings, she is filled with the most marvellous feeling in the world.'],
        ["One day, when Champa sings, Basant's eyes light up.", '“I have an amazing idea!” he says.'],
        ["Basant is Champa's best friend and he is always bursting with ideas.", 'Some are terrific. And some are terrible.'],
        ['“You should sing on Annual Day!” says Basant.', '“What a terrible idea!” says Champa.', '“Why not! You love to sing.”', "Champa hasn't told Basant about the only time she got on stage and nearly fainted with fear."],
        ["“I...I can't sing in front of so many people. I don't even sing in front of Ma and Pa!”", '“You do sing around me! All you need is a little practice, Champa.”'],
        ['“Should I?”', '“YES! YES! YES!”', '“What if Mahi and Paras laugh at me?”', "“If they do, it just makes them silly and mean. You're an amazing singer.”"],
        ['The very thought of singing in front of a crowd fills her stomach with butterflies.', 'Champa is excited and terrified at the same time.', 'But she loves singing so much! She decides to give it a try.'],
        ['Champa practises long and hard.', 'She rolls out of bed with a soft hum.'],
        ['She sings while multiplying and dividing.'],
        ['She makes her voice go up and down and down and up while taking the goats out to graze.'],
        ['She sings through her mouth.', 'She sings through her nose.', 'She even sings upside down!'],
        ["Everyone at home is excited about Champa's big day. They give her advice.", '“Take looooong and deep breaths before you sing.”', '“Give the audience your widest smile. Just be yourself.”', '“Throw a broken plate at the door and eat 12 grapes. For luck!”'],
        ['The day before her performance, Champa holds a special rehearsal.', 'It is a roaring success!'],
        ["Finally, it's Annual Day.", 'Champa is wearing the sweater that her grandfather knit specially for the show.'],
        ["When it's her turn to sing, her tongue feels rubbery.", 'The stage is too big! The lights are too bright!', 'There are too many people in the audience!', "Champa's throat tightens and her hands are clammy."],
        ['She remembers to smile at the audience.', 'When she begins to sing, out comes a whisper.', 'It is as if someone has swallowed her voice!'],
        ['Champa takes a long and deep breath and tries again...'],
        ['...and out comes a SQUEAK!', 'There is a loud gasp from the audience.', "Champa's heart pounds loudly. Thud! Thud! Thud!", 'Her head starts to spin.'],
        ["That's when she sees Basant, waving wildly at her.", 'She is so glad to see him.', 'So she tries again.'],
        ['At first, the song comes softly.', 'Although her voice is shaky, it sounds somewhat right.', 'Then slowly, the music flows out of her, smooth and strong and melodic.', 'It does not matter that the stage is too big. Or that the lights are too bright.', 'Or even that the audience has a LOT of people.'],
        ['Champa lets her voice go wild and free.', 'And as she does, she is filled with the most marvellous feeling in the world.']],
      quiz: [
        ['Why does Champa say no to singing on Annual Day at first?', ['She does not like songs.', 'She is afraid of singing on stage.', 'She is too busy with the goats.'], 1],
        ['What happens when she first begins to sing on the big day?', ['Only a whisper comes out.', 'Everyone sings with her.', 'The lights go off.'], 0],
        ['What helps Champa try again?', ['She eats 12 grapes.', 'Her teacher sings for her.', 'She sees Basant waving at her.'], 2]] },
    { id: 'lamplighter', dir: 'lamplighter', ext: 'svg', lv: 'SP1-2', lesson: 8, title: "The Last Lamplighter", ko: '거리의 불을 켜던 할아버지', task: 'retell', credit: OWN,
      pages: [
        ["Long ago, the city streets were dark at night.", "Every evening, Grandpa Tom walked along the streets with his long pole."],
        ["He stopped at every street light and turned on the gas.", "One by one, the lights glowed.", "“Good evening, Tom!” people called."],
        ["His granddaughter Lucy liked to help him. She carried the oil lamp.", "“You keep the city safe, Grandpa,” she said."],
        ["One day, workers put up new electric lights.", "They were bright, and they turned on all by themselves."],
        ["The city didn't need lamplighters anymore.", "Grandpa placed his long pole by the door.", "“My job is finished,” he said."],
        ["Then, one winter night, a big storm hit the city.", "Crack! All the electric lights turned off."],
        ["The streets were dark and dangerous again.", "“People can't find their way home,” Lucy said. “Do we still have our oil lamps?”", "Grandpa smiled. “We do!” he said."],
        ["Grandpa and Lucy placed oil lamps along the street.", "One by one, the lights glowed.", "People followed them and walked home safely."],
        ["The next morning, the electric lights worked again.", "But people still remembered that night.", "“Thank you, Tom!” they called. “You are still our lamplighter!”"]],
      quiz: [
        ["What was Grandpa Tom's job?", ["He sold oil lamps.", "He fixed houses.", "He turned on the street lights."], 2],
        ["Why did Grandpa's job finish?", ["The city put up electric lights.", "He moved to a new city.", "He lost his long pole."], 0],
        ["What did Grandpa and Lucy do on the night of the storm?", ["They stayed at home.", "They placed oil lamps along the street.", "They fixed the electric lights."], 1]] }];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = id => BOOKS.find(b => b.id === id);
  const img = (b, i) => `books/${b.dir}/${i + 1}.${b.ext}`;
  const words = b => b.pages.flat().join(' ').split(/\s+/).length;
  const STEPS = [['First', '처음에 무슨 일이 있었나요?'], ['Next', '그다음에는요?'], ['Then', '그러고 나서 어떻게 됐나요?'], ['Finally', '마지막에는 어떻게 끝났나요?']];

  /* 기록: 이 기기에만 남겨요 (읽음, 퀴즈 처음 결과, 녹음 보냄, 줄거리 메모) */
  const lsk = sid => 'ds-books' + (sid ? ':' + sid : '');
  const recs = sid => { try { return JSON.parse(localStorage.getItem(lsk(sid)) || '{}') || {} } catch (e) { return {} } };
  const mark = (sid, id, v) => { try { const r = recs(sid); r[id] = { ...r[id], ...v }; localStorage.setItem(lsk(sid), JSON.stringify(r)) } catch (e) { } };

  /* 미리보기처럼 학생 화면의 say가 없을 때 쓰는 자동 음성 */
  const TTS = {
    say(t, rate, end) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = rate || .9; if (end) u.onend = end; speechSynthesis.speak(u) } catch (e) { } },
    hush() { try { speechSynthesis.cancel() } catch (e) { } } };

  const css = `.dsb{position:fixed;inset:0;z-index:20;background:var(--bg,#fff9ef);overflow-y:auto;overscroll-behavior:contain}
.dsb .w{max-width:860px;margin:0 auto;padding:12px 16px 32px}
.dsb .hd{display:flex;align-items:center;gap:12px;margin-bottom:10px}.dsb .hd b{flex:1;font:400 20px/1.2 Jua,sans-serif;overflow-wrap:anywhere}
.dsb .x{width:48px;height:48px;border-radius:16px;background:var(--card);border:2px solid var(--line);font-size:22px;flex:none}
.dsb .pg{font-size:15px;color:var(--sub);white-space:nowrap}
.dsb .im{display:block;width:100%;max-height:52vh;object-fit:contain;border-radius:20px}
.dsb .tx{margin:12px 0 0}.dsb .sn{display:block;width:100%;text-align:left;border-radius:12px;padding:6px 10px;font-size:clamp(20px,2.8vw,25px);line-height:1.45;white-space:pre-line}
.dsb .sn:hover,.dsb .sn.hl{background:#ffc83d55}
.dsb .nav{display:flex;gap:10px;align-items:center;margin-top:14px}.dsb .nav .main,.dsb .nav .ghost{margin:0;flex:1}.dsb .nav .speak{margin:0;flex:none}
.dsb .main:disabled{opacity:.4}
.dsb .th{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;margin-top:12px}.dsb .th button{border:3px solid var(--line);border-radius:16px;overflow:hidden;padding:0;background:var(--card);font-size:14px}.dsb .th img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}.dsb .th [aria-pressed=true]{border-color:var(--sun);background:#ffc83d55}
.dsb .st4{display:grid;gap:10px;margin-top:12px}.dsb .st4 div{border:2px solid var(--line);border-radius:16px;background:var(--card);padding:10px 14px}.dsb .st4 b{font:400 22px Jua,sans-serif;margin-right:8px}.dsb .st4 textarea{display:block;width:100%;margin-top:6px;border:2px solid var(--line);border-radius:12px;background:var(--bg,#fff9ef);color:inherit;padding:8px 12px;font:inherit;font-size:18px;line-height:1.4;min-height:46px;resize:none;field-sizing:content;max-height:120px}.dsb .st4 textarea[readonly]{border-style:dashed}
.dsb .cr{font-size:13px;color:var(--sub);margin-top:18px;border-top:2px solid var(--line);padding-top:12px;overflow-wrap:anywhere}.dsb .cr a{color:inherit}
.bkcard{display:flex;gap:16px;align-items:center;width:100%;text-align:left;background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--shadow);margin-bottom:12px}
.bkcard img{width:132px;aspect-ratio:4/3;object-fit:cover;border-radius:14px;flex:none}.bkcard b{display:block;font:400 21px/1.2 Jua,sans-serif}.bkcard small{color:var(--sub);font-size:14px;display:block;margin-top:2px}.bkcard .go{color:var(--brand);font-weight:700;font-size:15px;margin-top:6px;display:block}
@media(max-width:480px){.bkcard img{width:104px}.dsb .nav{flex-wrap:wrap}.dsb .nav .speak{order:-1;width:100%;justify-content:center}}`;
  const addCss = () => { if (document.getElementById('dsb-css')) return; const s = document.createElement('style'); s.id = 'dsb-css'; s.textContent = css; document.head.appendChild(s) };

  function cardOf(b, sid) {
    const r = recs(sid)[b.id] || {};
    const st = r.sent ? '✓ 다 했어요 · 다시 읽기' : r.quiz ? `퀴즈 ${r.quiz[0]}/${r.quiz[1]} · 녹음이 남았어요` : r.read ? '다 읽었어요 · 퀴즈가 남았어요' : '읽기 시작';
    return `<button class="bkcard" data-book="${b.id}"><img src="${img(b, 0)}" alt="" loading="lazy"><span><b>${esc(b.title)}</b><small>${esc(b.ko)}</small><small>${b.pages.length}쪽 · ${words(b)}단어</small><span class="go">${st}</span></span></button>`;
  }
  function card(lv, lesson, sid) {
    const L = BOOKS.filter(b => b.lv === lv && b.lesson === lesson);
    if (!L.length) return '';
    addCss();
    return `<p class="sec">Book of the Week <span>이번 주 책 · 선택 활동</span></p>${L.map(b => cardOf(b, sid)).join('')}`;
  }

  let V = null;
  const TT = () => V.ctx.say ? V.ctx : TTS;
  const hush = () => { V && V.run++; try { TT().hush() } catch (e) { } };
  function open(id, ctx) {
    const b = byId(id); if (!b) return;
    close(true); addCss();
    const el = document.createElement('div'); el.className = 'dsb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', b.title);
    V = { b, ctx: ctx || {}, el, step: 'read', p: 0, run: 0, q: 0, pick: null, ok: 0, rec: null, page: null, last: document.activeElement };
    V.sid = V.ctx.me ? V.ctx.me.sid : '';
    V.note = [...((recs(V.sid)[id] || {}).note || [])];
    /* 학생 화면의 전역 클릭·키 처리와 섞이지 않게 여기서 멈춰요 */
    for (const t of ['click', 'keydown', 'input', 'change', 'submit']) el.addEventListener(t, e => { e.stopPropagation(); if (t === 'click') onClick(e); if (t === 'change') onFile(e); if (t === 'input') onNote(e) });
    document.addEventListener('keydown', onKey);
    let x0 = null; el.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null }, { passive: true });
    el.addEventListener('touchend', e => { if (!x0 || !V || V.step !== 'read') return; const t = e.changedTouches[0], dx = t.clientX - x0[0], dy = t.clientY - x0[1]; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) turn(dx < 0 ? 1 : -1) });
    document.body.appendChild(el); V.ov = document.body.style.overflow; document.body.style.overflow = 'hidden';
    draw();
  }
  function close(quiet) {
    if (!V) return; hush(); const v = V;
    try { if (v.mr && v.mr.state !== 'inactive') { v.drop = true; v.mr.stop() } } catch (e) { }
    if (v.rec) URL.revokeObjectURL(v.rec.url);
    document.removeEventListener('keydown', onKey); document.body.style.overflow = v.ov || ''; v.el.remove(); V = null;
    if (!quiet) { v.ctx.onClose && v.ctx.onClose(); try { v.last && v.last.isConnected && v.last.focus() } catch (e) { } }
  }
  const onKey = e => { if (!V) return; if (e.key === 'Escape') close(); else if (V.step === 'read' && e.key === 'ArrowRight') turn(1); else if (V.step === 'read' && e.key === 'ArrowLeft') turn(-1) };
  function turn(d) { const n = V.p + d; if (n < 0) return; hush(); if (n >= V.b.pages.length) { mark(V.sid, V.b.id, { read: 1 }); V.step = 'quiz'; V.q = 0; V.pick = null; V.ok = 0 } else V.p = n; draw() }
  function playPage() {
    hush(); const S = V.b.pages[V.p], run = V.run; let k = 0;
    const step = () => { if (!V || V.run !== run) return; V.el.querySelectorAll('.sn').forEach((x, i) => x.classList.toggle('hl', i === k)); if (k >= S.length) return; TT().say(S[k], .85, () => { k++; step() }) };
    step();
  }
  const credit = b => `<div class="cr"><b>${esc(b.title)}</b><br>${esc(b.credit.by)}${b.credit.pub ? `<br>${esc(b.credit.pub)}` : ''}${b.credit.lic ? `<br><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">${b.credit.lic}</a> · <a href="${b.credit.src}" target="_blank" rel="noopener">원본 보기</a><br>${b.credit.chg || CHANGED}` : ''}</div>`;
  function draw() {
    const { b, el } = V; let h = '', pg = '';
    if (V.step === 'read') {
      const n = b.pages.length; pg = `${V.p + 1} / ${n}`;
      h = `<img class="im" src="${img(b, V.p)}" alt=""><div class="tx" lang="en">${b.pages[V.p].map((s, i) => `<button class="sn" data-s="${i}">${esc(s)}</button>`).join('')}</div>
      <div class="nav"><button class="ghost" data-a="prev"${V.p ? '' : ' disabled style="opacity:.4"'}>이전</button>${b.pages[V.p].length ? '<button class="speak" data-a="play">▶ 읽어 주기</button>' : ''}<button class="main" data-a="next">${V.p + 1 < n ? '다음' : '퀴즈 풀기'}</button></div>
      ${V.p === 0 ? '<p class="hint">문장을 누르면 그 문장만 들을 수 있어요.</p>' : ''}${V.p === 0 || V.p === n - 1 ? credit(b) : ''}`;
      if (V.p + 1 < n) new Image().src = img(b, V.p + 1);
    } else if (V.step === 'quiz') {
      const [q, o, a] = b.quiz[V.q]; pg = `퀴즈 ${V.q + 1} / ${b.quiz.length}`;
      h = `<div class="qcard"><p class="kind">책 내용 문제</p><p class="q small" lang="en">${esc(q)}</p><div class="opts" lang="en">${o.map((t, i) => `<button class="opt${V.pick === null ? '' : i === a ? ' ok' : i === V.pick ? ' no' : ''}" data-o="${i}"${V.pick === null ? '' : ' disabled'}>${esc(t)}</button>`).join('')}</div>
      ${V.pick === null ? '' : `<div class="fb ${V.pick === a ? 'ok' : 'no'}"><div>${V.pick === a ? 'Great job!' : "Nice try! Let's check."}${V.pick === a ? '' : `<span>정답: ${esc(o[a])}</span>`}</div></div><button class="main" data-a="qnext">${V.q + 1 < b.quiz.length ? '다음' : '녹음하러 가기'}</button>`}</div>`;
    } else if (V.step === 'rec') {
      pg = '녹음';
      if (b.task === 'page') h = `<p class="atitle">Read My Favorite Page</p><p class="asub">마음에 드는 쪽을 고르고, 소리 내어 읽어 녹음해요</p>` + (V.page === null
        ? `<div class="th">${b.pages.map((_, i) => `<button data-pg="${i}"><img src="${img(b, i)}" alt="" loading="lazy">${i + 1}쪽</button>`).join('')}</div>`
        : `<img class="im" style="max-height:34vh" src="${img(b, V.page)}" alt=""><div class="tx" lang="en">${b.pages[V.page].map((s, i) => `<button class="sn" data-s="${i}">${esc(s)}</button>`).join('')}</div>${V.recing || V.sending || V.done ? '' : '<button class="ghost" data-a="repick">다른 쪽 고르기</button>'}`);
      else h = `<p class="atitle">Tell the Story</p><p class="asub">책을 보지 않고, 네 문장 이상으로 줄거리를 이어 말해요</p>${V.done ? '' : '<p class="hint">낱말만 짧게 메모하고, 보면서 말해요. 메모는 선생님께 보내지 않아요.</p>'}<div class="st4">${STEPS.map(([e, k], i) => `<div><label for="dsb-n${i}"><b lang="en">${e},</b><span class="hint">${k}</span></label><textarea id="dsb-n${i}" data-n="${i}" rows="1" maxlength="150" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="짧게 메모해요"${V.recing || V.sending || V.done ? ' readonly' : ''}>${esc(V.note[i] || '')}</textarea></div>`).join('')}</div>`;
      if (b.task !== 'page' || V.page !== null) h += recUi();
    }
    el.innerHTML = `<div class="w"><div class="hd"><button class="x" data-a="close" aria-label="책 닫기">✕</button><b lang="en">${esc(b.title)}</b><span class="pg">${pg}</span></div>${h}</div>`;
    const key = V.step + V.p + V.q + V.page; if (key !== V.key) { V.key = key; el.scrollTop = 0; const f = el.querySelector('.x'); f && f.focus({ preventScroll: true }) }
  }
  function recUi() {
    const on = !!V.ctx.me;
    if (V.done) return `<div class="fb ok"><div>${on ? '선생님께 보냈어요!<span>선생님이 듣고 확인해요.</span>' : '녹음까지 끝냈어요!<span>시험 모드라서 선생님께 보내지는 않았어요.</span>'}</div></div><button class="main" data-a="close">책 닫기</button><button class="ghost" data-a="again">처음부터 다시 읽기</button>${credit(V.b)}`;
    let h = '';
    if (V.recing) return `<button class="main tbtn stop" data-a="stop">■ 녹음 멈추기</button><p class="hint">녹음 중이에요. 다 말하면 멈추기를 눌러요.</p>`;
    if (V.nomic) h += `<p class="hint" style="color:var(--no)">이 화면에서는 마이크를 바로 쓸 수 없어요. 휴대폰 녹음 앱으로 녹음한 뒤 파일을 골라 올려 주세요.</p><label class="main" style="display:grid;place-items:center;cursor:pointer">녹음 파일 올리기<input type="file" accept="audio/*" hidden></label>`;
    else if (!V.sending) h += `<button class="${V.rec ? 'ghost' : 'main'}" data-a="rec">🎙 ${V.rec ? '다시 녹음하기' : '녹음하기'}</button>`;
    if (V.rec) h += `<div class="card" style="margin-top:14px"><b>내 녹음</b><audio controls src="${V.rec.url}" style="width:100%;margin-top:8px"></audio></div><button class="main${V.sending ? ' sending' : ''}" data-a="send">${V.sending ? '보내는 중…' : on ? '선생님께 보내기' : '끝내기'}</button>`;
    if (V.err) h += `<p class="hint" style="color:var(--no)">${esc(V.err)}</p>`;
    return h;
  }
  const setRec = (blob, sec) => { if (V.rec) URL.revokeObjectURL(V.rec.url); V.rec = { blob, url: URL.createObjectURL(blob), sec }; V.err = '' };
  /* 줄거리 메모: 말할 때 보려고 적는 것이라 이 기기에만 남기고 보내지 않아요 */
  function onNote(e) { const n = e.target.dataset.n; if (n === undefined || !V) return; V.note[+n] = e.target.value; mark(V.sid, V.b.id, { note: STEPS.map((_, i) => V.note[i] || '') }) }
  function onFile(e) { const f = e.target.files && e.target.files[0]; if (!f) return; setRec(f, 0); draw() }
  function onClick(e) {
    const t = e.target.closest('button'); if (!t || !V) return; const d = t.dataset, v = V;
    if (d.s !== undefined) { hush(); const S = v.b.pages[v.step === 'read' ? v.p : v.page]; v.el.querySelectorAll('.sn').forEach(x => x.classList.toggle('hl', x === t)); TT().say(S[+d.s], .85, () => t.classList.remove('hl')); return }
    if (d.o !== undefined && v.pick === null) { v.pick = +d.o; if (v.pick === v.b.quiz[v.q][2]) v.ok++; draw(); return }
    if (d.pg !== undefined) { v.page = +d.pg; draw(); return }
    switch (d.a) {
      case 'close': close(); break;
      case 'prev': turn(-1); break;
      case 'next': turn(1); break;
      case 'play': playPage(); break;
      case 'repick': hush(); v.page = null; if (v.rec) { URL.revokeObjectURL(v.rec.url); v.rec = null } draw(); break;
      case 'again': Object.assign(v, { step: 'read', p: 0, done: false, page: null, rec: null, err: '' }); draw(); break;
      case 'qnext': if (v.q + 1 < v.b.quiz.length) { v.q++; v.pick = null } else {
        const first = !(recs(v.sid)[v.b.id] || {}).quiz, n = v.b.quiz.length;
        if (first) mark(v.sid, v.b.id, { quiz: [v.ok, n] });
        if (v.ctx.me && v.ctx.queueSub) v.ctx.queueSub({ lesson: v.b.lesson, act: 'E', actName: `이번 주 책 · ${v.b.title}`, kind: 'quiz', ok: v.ok, n, status: 'auto', first, ai: { status: 'off' } });
        v.step = 'rec'
      } draw(); break;
      case 'rec': startRec(); break;
      case 'stop': try { v.mr.stop() } catch (er) { v.recing = false; draw() } break;
      case 'send': send(); break;
    }
  }
  function startRec() {
    hush(); const v = V, fail = () => { if (V !== v) return; v.nomic = true; v.recing = false; draw() };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) return fail();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(st => {
      if (V !== v) { st.getTracks().forEach(t => t.stop()); return }
      const mr = new MediaRecorder(st), ch = [], t0 = performance.now(); v.mr = mr;
      mr.ondataavailable = e => ch.push(e.data);
      mr.onstop = () => { st.getTracks().forEach(t => t.stop()); if (v.drop || V !== v) return; v.recing = false; setRec(new Blob(ch, { type: mr.mimeType || 'audio/webm' }), (performance.now() - t0) / 1000); draw() };
      mr.start(); v.recing = true; draw();
    }).catch(fail);
  }
  function send() {
    const v = V, b = v.b; if (!v.rec || v.sending) return;
    const ok = () => { mark(v.sid, b.id, { sent: 1 }); if (V !== v) return; v.sending = false; v.done = true; draw() };
    if (!v.ctx.me) return ok();
    v.sending = true; v.err = ''; draw();
    const Q = v.ctx.QL, what = b.task === 'page' ? `${v.page + 1}쪽 읽기` : '줄거리 말하기', ai = !!(window.QL_AI && QL_AI.rec && v.ctx.me.ai === true);
    const texts = ai ? [b.task === 'page' ? { tag: '읽을 글', q: '', a: b.pages[v.page].join(' ').slice(0, 2500) } : { tag: '책 내용', q: b.title, a: b.pages.map(p => p.join(' ')).join('\n').slice(0, 8000) }] : undefined;
    Q.uploadAudio(v.rec.blob, 'E', b.lesson, ai).then(audio => Q.submit(v.ctx.me, { lesson: b.lesson, act: 'E', actName: `이번 주 책 · ${b.title} · ${what}`, kind: 'audio', audio, sec: Math.round((v.rec.sec || 0) * 10) / 10, texts, status: 'new', ai: { status: ai ? 'wait' : 'off' } })).then(ok, e => {
      console.warn(e); if (V !== v) return; v.sending = false; const c = String(e && e.code || '');
      v.err = !navigator.onLine || /network|retry-limit/.test(c) ? '보내지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.' : `보내지 못했어요. 선생님께 이 문구를 알려 주세요: ${c || 'unknown'}`; draw() });
  }

  window.DSBooks = { BOOKS, card, open, close };

  /* 선생님 미리보기: 주소 끝에 ?books=1 을 붙이면 로그인 없이 책을 모두 볼 수 있어요 (제출 안 됨) */
  if (new URLSearchParams(location.search).get('books') === '1') addEventListener('DOMContentLoaded', () => {
    addCss(); const el = document.createElement('div'); el.className = 'dsb'; el.style.zIndex = 15;
    const list = () => { el.innerHTML = `<div class="w"><p class="atitle">이번 주 책 미리보기</p><p class="asub">선생님 확인용이에요. 녹음과 퀴즈는 보내지지 않아요.</p>${BOOKS.map(b => `<p class="sec">${b.lv.replace("-2", " 2권")} L${b.lesson}</p>${cardOf(b, '')}`).join('')}</div>` };
    list(); el.addEventListener('click', e => { e.stopPropagation(); const t = e.target.closest('[data-book]'); if (t) open(t.dataset.book, { onClose: list }) }); document.body.appendChild(el);
  });
})();
