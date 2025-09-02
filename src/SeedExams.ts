
import fs from 'fs';
import path from 'path';
import Container from 'typedi';
import { v4 as uuidv4 } from 'uuid';
import { ExamModel } from './models/ExamsModel'; 
import { ExamService } from './services/ExamService'; 
import { UserService } from './services/UserService';
import { UserModel } from './models/UserModel';
import { AdminUsuageService } from './services/AdminUsuageService';

const examService = new ExamService();
const DATA_DIRECTORY = '/data'; 

// Array of exams data
const exams = [
  {
    examId : 1 ,
    titleId : 1 ,
    "questions": [
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi anlamca diğerlerinden farklıdır?",
          "options": [
            "Bu kitap, edebi değeri yüksek bir eserdir.",
            "Roman, okuyucuyu derin düşüncelere sevk eder.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Kitap, sadece eğlencelik bir okuma sunar."
          ],
          "answer": "Kitap, sadece eğlencelik bir okuma sunar.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki dizelerden hangisinde 'özlem' teması daha belirgin işlenmiştir?",
          "options": [
            "Gözlerim yolda kaldı, beklerim seni.",
            "Gönlümde bir ateş, yanar durur.",
            "Yağmur sonrası toprak kokusu gibisin.",
            "Güneş doğarken umut dolu bir sabah."
          ],
          "answer": "Gözlerim yolda kaldı, beklerim seni.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Verilen metinde yazarın asıl amacı nedir?",
          "options": [
            "Okuyucuya bilgi vermek",
            "Bir durumu eleştirmek",
            "Duygusal bir etki yaratmak",
            "Bir olayı betimlemek"
          ],
          "answer": "Bir durumu eleştirmek",
          "image": "import matplotlib.pyplot as plt; plt.text(0.5, 0.5, 'Metin', fontsize=12); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_24c0f863-2482-4f4a-9391-f3bf887ae135.png"
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi dil bilgisi hatası bulunmaktadır? 'Kitapları okuduktan sonra, onları kütüphaneye geri koyarız.'",
          "options": [
            "Zaman uyumsuzluğu",
            "Nesne eksikliği",
            "Özne-yüklem uyumsuzluğu",
            "Bağlaç hatası"
          ],
          "answer": "Zaman uyumsuzluğu",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisinde 'ironi' unsuru bulunmaktadır?",
          "options": [
            "Bugün hava ne kadar da güzel, yağmur hiç durmuyor.",
            "Yazar, karakterleri çok gerçekçi bir şekilde işlemiş.",
            "Bu film, izleyicilere farklı bir bakış açısı sunuyor.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor."
          ],
          "answer": "Bugün hava ne kadar da güzel, yağmur hiç durmuyor.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi anlatım bozukluğu bulunmaktadır? 'Bu konuyu daha iyi anlamak için, detaylı bir şekilde incelemek gerekir.'",
          "options": [
            "Gereksiz sözcük kullanımı",
            "Anlam belirsizliği",
            "Yanlış bağlaç kullanımı",
            "Özne eksikliği"
          ],
          "answer": "Gereksiz sözcük kullanımı",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki parçada hangi edebi sanat kullanılmıştır? 'Gözleri, karanlık bir gecede parlayan yıldızlar gibi ışıldıyordu.'",
          "options": [
            "Teşbih",
            "Mecaz",
            "Tezat",
            "Kinaye"
          ],
          "answer": "Teşbih",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'karşılaştırma' içermektedir?",
          "options": [
            "Bu elma, diğerlerinden daha tatlı.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Roman, edebi değeri yüksek bir eserdir."
          ],
          "answer": "Bu elma, diğerlerinden daha tatlı.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi dil bilgisi hatası bulunmaktadır? 'Bu kadar çok çalışmasına rağmen, sınavı geçemedi.'",
          "options": [
            "Zaman uyumsuzluğu",
            "Nesne eksikliği",
            "Özne-yüklem uyumsuzluğu",
            "Bağlaç hatası"
          ],
          "answer": "Bağlaç hatası",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki metinde hangi anlatım tekniği kullanılmıştır? 'Yazar, olayları kronolojik sırayla anlatmak yerine, karakterlerin iç dünyasına odaklanmıştır.'",
          "options": [
            "İç monolog",
            "Geriye dönüş",
            "Önsezi",
            "Betimleme"
          ],
          "answer": "İç monolog",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'abartı' içermektedir?",
          "options": [
            "Bu kadar çok çalışmasına rağmen, sınavı geçemedi.",
            "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor."
          ],
          "answer": "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi anlatım bozukluğu bulunmaktadır? 'Bu konuyu daha iyi anlamak için, detaylı bir şekilde incelemek gerekir.'",
          "options": [
            "Gereksiz sözcük kullanımı",
            "Anlam belirsizliği",
            "Yanlış bağlaç kullanımı",
            "Özne eksikliği"
          ],
          "answer": "Gereksiz sözcük kullanımı",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki parçada hangi edebi sanat kullanılmıştır? 'Gözleri, karanlık bir gecede parlayan yıldızlar gibi ışıldıyordu.'",
          "options": [
            "Teşbih",
            "Mecaz",
            "Tezat",
            "Kinaye"
          ],
          "answer": "Teşbih",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'karşılaştırma' içermektedir?",
          "options": [
            "Bu elma, diğerlerinden daha tatlı.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Roman, edebi değeri yüksek bir eserdir."
          ],
          "answer": "Bu elma, diğerlerinden daha tatlı.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi dil bilgisi hatası bulunmaktadır? 'Bu kadar çok çalışmasına rağmen, sınavı geçemedi.'",
          "options": [
            "Zaman uyumsuzluğu",
            "Nesne eksikliği",
            "Özne-yüklem uyumsuzluğu",
            "Bağlaç hatası"
          ],
          "answer": "Bağlaç hatası",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki metinde hangi anlatım tekniği kullanılmıştır? 'Yazar, olayları kronolojik sırayla anlatmak yerine, karakterlerin iç dünyasına odaklanmıştır.'",
          "options": [
            "İç monolog",
            "Geriye dönüş",
            "Önsezi",
            "Betimleme"
          ],
          "answer": "İç monolog",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'abartı' içermektedir?",
          "options": [
            "Bu kadar çok çalışmasına rağmen, sınavı geçemedi.",
            "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor."
          ],
          "answer": "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi anlatım bozukluğu bulunmaktadır? 'Bu konuyu daha iyi anlamak için, detaylı bir şekilde incelemek gerekir.'",
          "options": [
            "Gereksiz sözcük kullanımı",
            "Anlam belirsizliği",
            "Yanlış bağlaç kullanımı",
            "Özne eksikliği"
          ],
          "answer": "Gereksiz sözcük kullanımı",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki parçada hangi edebi sanat kullanılmıştır? 'Gözleri, karanlık bir gecede parlayan yıldızlar gibi ışıldıyordu.'",
          "options": [
            "Teşbih",
            "Mecaz",
            "Tezat",
            "Kinaye"
          ],
          "answer": "Teşbih",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'karşılaştırma' içermektedir?",
          "options": [
            "Bu elma, diğerlerinden daha tatlı.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Roman, edebi değeri yüksek bir eserdir."
          ],
          "answer": "Bu elma, diğerlerinden daha tatlı.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi dil bilgisi hatası bulunmaktadır? 'Bu kadar çok çalışmasına rağmen, sınavı geçemedi.'",
          "options": [
            "Zaman uyumsuzluğu",
            "Nesne eksikliği",
            "Özne-yüklem uyumsuzluğu",
            "Bağlaç hatası"
          ],
          "answer": "Bağlaç hatası",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki metinde hangi anlatım tekniği kullanılmıştır? 'Yazar, olayları kronolojik sırayla anlatmak yerine, karakterlerin iç dünyasına odaklanmıştır.'",
          "options": [
            "İç monolog",
            "Geriye dönüş",
            "Önsezi",
            "Betimleme"
          ],
          "answer": "İç monolog",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'abartı' içermektedir?",
          "options": [
            "Bu kadar çok çalışmasına rağmen, sınavı geçemedi.",
            "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor."
          ],
          "answer": "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi anlatım bozukluğu bulunmaktadır? 'Bu konuyu daha iyi anlamak için, detaylı bir şekilde incelemek gerekir.'",
          "options": [
            "Gereksiz sözcük kullanımı",
            "Anlam belirsizliği",
            "Yanlış bağlaç kullanımı",
            "Özne eksikliği"
          ],
          "answer": "Gereksiz sözcük kullanımı",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki parçada hangi edebi sanat kullanılmıştır? 'Gözleri, karanlık bir gecede parlayan yıldızlar gibi ışıldıyordu.'",
          "options": [
            "Teşbih",
            "Mecaz",
            "Tezat",
            "Kinaye"
          ],
          "answer": "Teşbih",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'karşılaştırma' içermektedir?",
          "options": [
            "Bu elma, diğerlerinden daha tatlı.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Roman, edebi değeri yüksek bir eserdir."
          ],
          "answer": "Bu elma, diğerlerinden daha tatlı.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi dil bilgisi hatası bulunmaktadır? 'Bu kadar çok çalışmasına rağmen, sınavı geçemedi.'",
          "options": [
            "Zaman uyumsuzluğu",
            "Nesne eksikliği",
            "Özne-yüklem uyumsuzluğu",
            "Bağlaç hatası"
          ],
          "answer": "Bağlaç hatası",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki metinde hangi anlatım tekniği kullanılmıştır? 'Yazar, olayları kronolojik sırayla anlatmak yerine, karakterlerin iç dünyasına odaklanmıştır.'",
          "options": [
            "İç monolog",
            "Geriye dönüş",
            "Önsezi",
            "Betimleme"
          ],
          "answer": "İç monolog",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'abartı' içermektedir?",
          "options": [
            "Bu kadar çok çalışmasına rağmen, sınavı geçemedi.",
            "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor."
          ],
          "answer": "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi anlatım bozukluğu bulunmaktadır? 'Bu konuyu daha iyi anlamak için, detaylı bir şekilde incelemek gerekir.'",
          "options": [
            "Gereksiz sözcük kullanımı",
            "Anlam belirsizliği",
            "Yanlış bağlaç kullanımı",
            "Özne eksikliği"
          ],
          "answer": "Gereksiz sözcük kullanımı",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki parçada hangi edebi sanat kullanılmıştır? 'Gözleri, karanlık bir gecede parlayan yıldızlar gibi ışıldıyordu.'",
          "options": [
            "Teşbih",
            "Mecaz",
            "Tezat",
            "Kinaye"
          ],
          "answer": "Teşbih",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'karşılaştırma' içermektedir?",
          "options": [
            "Bu elma, diğerlerinden daha tatlı.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Roman, edebi değeri yüksek bir eserdir."
          ],
          "answer": "Bu elma, diğerlerinden daha tatlı.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi dil bilgisi hatası bulunmaktadır? 'Bu kadar çok çalışmasına rağmen, sınavı geçemedi.'",
          "options": [
            "Zaman uyumsuzluğu",
            "Nesne eksikliği",
            "Özne-yüklem uyumsuzluğu",
            "Bağlaç hatası"
          ],
          "answer": "Bağlaç hatası",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki metinde hangi anlatım tekniği kullanılmıştır? 'Yazar, olayları kronolojik sırayla anlatmak yerine, karakterlerin iç dünyasına odaklanmıştır.'",
          "options": [
            "İç monolog",
            "Geriye dönüş",
            "Önsezi",
            "Betimleme"
          ],
          "answer": "İç monolog",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'abartı' içermektedir?",
          "options": [
            "Bu kadar çok çalışmasına rağmen, sınavı geçemedi.",
            "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor."
          ],
          "answer": "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi anlatım bozukluğu bulunmaktadır? 'Bu konuyu daha iyi anlamak için, detaylı bir şekilde incelemek gerekir.'",
          "options": [
            "Gereksiz sözcük kullanımı",
            "Anlam belirsizliği",
            "Yanlış bağlaç kullanımı",
            "Özne eksikliği"
          ],
          "answer": "Gereksiz sözcük kullanımı",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki parçada hangi edebi sanat kullanılmıştır? 'Gözleri, karanlık bir gecede parlayan yıldızlar gibi ışıldıyordu.'",
          "options": [
            "Teşbih",
            "Mecaz",
            "Tezat",
            "Kinaye"
          ],
          "answer": "Teşbih",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'karşılaştırma' içermektedir?",
          "options": [
            "Bu elma, diğerlerinden daha tatlı.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Roman, edebi değeri yüksek bir eserdir."
          ],
          "answer": "Bu elma, diğerlerinden daha tatlı.",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede hangi dil bilgisi hatası bulunmaktadır? 'Bu kadar çok çalışmasına rağmen, sınavı geçemedi.'",
          "options": [
            "Zaman uyumsuzluğu",
            "Nesne eksikliği",
            "Özne-yüklem uyumsuzluğu",
            "Bağlaç hatası"
          ],
          "answer": "Bağlaç hatası",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki metinde hangi anlatım tekniği kullanılmıştır? 'Yazar, olayları kronolojik sırayla anlatmak yerine, karakterlerin iç dünyasına odaklanmıştır.'",
          "options": [
            "İç monolog",
            "Geriye dönüş",
            "Önsezi",
            "Betimleme"
          ],
          "answer": "İç monolog",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlelerden hangisi 'abartı' içermektedir?",
          "options": [
            "Bu kadar çok çalışmasına rağmen, sınavı geçemedi.",
            "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
            "Yazar, karakterleri ustalıkla işlemiştir.",
            "Kitap, okuyucuyu derin düşüncelere sevk ediyor."
          ],
          "answer": "O kadar hızlı koşuyor ki, rüzgar bile ona yetişemez.",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Osmanlı İmparatorluğu'nun yükselme döneminde, aşağıdaki padişahlardan hangisi döneminde en geniş sınırlara ulaşılmıştır?",
          "options": [
            "Fatih Sultan Mehmet",
            "Kanuni Sultan Süleyman",
            "Yavuz Sultan Selim",
            "II. Mehmet"
          ],
          "answer": "Kanuni Sultan Süleyman",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki haritada gösterilen ülke, hangi kıtada yer almaktadır?",
          "options": [
            "Asya",
            "Avrupa",
            "Afrika",
            "Güney Amerika"
          ],
          "answer": "Afrika",
          "image": "import matplotlib.pyplot as plt; plt.imshow([[0,1],[1,0]], cmap='gray'); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_9e53605c-e7e6-42de-a5c8-eafe157b3eec.png"
        },
        {
          "section": "SocialSciences",
          "question": "Sanayi Devrimi'nin Avrupa'daki sosyal yapıya etkileri arasında hangisi yer almaz?",
          "options": [
            "Kırsal nüfusun artması",
            "Kentleşmenin hızlanması",
            "İşçi sınıfının ortaya çıkışı",
            "Üretim süreçlerinin mekanikleşmesi"
          ],
          "answer": "Kırsal nüfusun artması",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki grafik, bir ülkenin yıllık nüfus artış oranlarını göstermektedir. Hangi yıl nüfus artışı en yüksek olmuştur?",
          "options": [
            "2010",
            "2012",
            "2015",
            "2018"
          ],
          "answer": "2015",
          "image": "import matplotlib.pyplot as plt; plt.plot([2010, 2012, 2015, 2018], [1.2, 1.5, 2.0, 1.8]); plt.xlabel('Yıl'); plt.ylabel('Nüfus Artış Oranı'); plt.show()",
          "imagePath": "exam_image_b535e24a-9cd3-4adc-85a8-aa90af52981e.png"
        },
        {
          "section": "SocialSciences",
          "question": "Fransız Devrimi'nin sonuçlarından biri olan 'Eşitlik, Kardeşlik, Özgürlük' ilkesi hangi ideolojinin temelini oluşturmuştur?",
          "options": [
            "Liberalizm",
            "Komünizm",
            "Faşizm",
            "Monarşizm"
          ],
          "answer": "Liberalizm",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki haritada, Türkiye'nin hangi bölgesi işaretlenmiştir?",
          "options": [
            "Ege Bölgesi",
            "Karadeniz Bölgesi",
            "Akdeniz Bölgesi",
            "Marmara Bölgesi"
          ],
          "answer": "Marmara Bölgesi",
          "image": "import matplotlib.pyplot as plt; plt.imshow([[0,0,1],[0,1,0]], cmap='Blues'); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_35d59d53-48d3-4f2b-a2f8-e086a34ecffd.png"
        },
        {
          "section": "SocialSciences",
          "question": "II. Dünya Savaşı sonrası kurulan Birleşmiş Milletler'in temel amacı nedir?",
          "options": [
            "Dünya barışını sağlamak",
            "Ekonomik iş birliğini artırmak",
            "Kültürel değişimi teşvik etmek",
            "Askeri ittifaklar kurmak"
          ],
          "answer": "Dünya barışını sağlamak",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki tabloda, 19. yüzyıl Avrupa'sında sanayi üretim miktarları verilmiştir. Hangi ülke en fazla üretim artışı göstermiştir?",
          "options": [
            "İngiltere",
            "Fransa",
            "Almanya",
            "İtalya"
          ],
          "answer": "Almanya",
          "image": "import matplotlib.pyplot as plt; plt.bar(['İngiltere', 'Fransa', 'Almanya', 'İtalya'], [100, 80, 120, 90]); plt.ylabel('Üretim Miktarı'); plt.show()",
          "imagePath": "exam_image_67f8290e-d6be-40d4-b021-3906abc3e97f.png"
        },
        {
          "section": "SocialSciences",
          "question": "Coğrafi keşifler sonucunda Avrupa'da hangi ekonomik sistem güçlenmiştir?",
          "options": [
            "Feodalizm",
            "Merkantilizm",
            "Sosyalizm",
            "Kapitalizm"
          ],
          "answer": "Merkantilizm",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki zaman çizelgesinde belirtilen olaylardan hangisi en önce gerçekleşmiştir?",
          "options": [
            "Sanayi Devrimi",
            "Amerikan Bağımsızlık Savaşı",
            "Fransız Devrimi",
            "Rönesans"
          ],
          "answer": "Rönesans",
          "image": "import matplotlib.pyplot as plt; plt.plot([1400, 1776, 1789, 1800], [1, 2, 3, 4], 'o'); plt.yticks([1, 2, 3, 4], ['Rönesans', 'Amerikan Bağımsızlık Savaşı', 'Fransız Devrimi', 'Sanayi Devrimi']); plt.xlabel('Yıl'); plt.show()",
          "imagePath": "exam_image_e1e3911c-d74f-419e-b3ed-c0ac3258a9d3.png"
        },
        {
          "section": "SocialSciences",
          "question": "Osmanlı İmparatorluğu'nda Tanzimat Fermanı'nın ilan edilmesiyle hangi alanda önemli değişiklikler yapılmıştır?",
          "options": [
            "Eğitim",
            "Tarım",
            "Sanayi",
            "Askeri"
          ],
          "answer": "Eğitim",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, Birinci Dünya Savaşı'nda İtilaf Devletleri arasında yer almıştır?",
          "options": [
            "Almanya",
            "Avusturya-Macaristan",
            "Osmanlı İmparatorluğu",
            "Fransa"
          ],
          "answer": "Fransa",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Soğuk Savaş döneminde, iki süper güç arasında yaşanan gerilim hangi iki ülke arasında olmuştur?",
          "options": [
            "ABD ve Çin",
            "ABD ve SSCB",
            "SSCB ve Almanya",
            "Çin ve Japonya"
          ],
          "answer": "ABD ve SSCB",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki olaylardan hangisi, Osmanlı İmparatorluğu'nun dağılma sürecini hızlandırmıştır?",
          "options": [
            "Viyana Kuşatması",
            "Trablusgarp Savaşı",
            "Balkan Savaşları",
            "Kırım Savaşı"
          ],
          "answer": "Balkan Savaşları",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki haritada gösterilen nehir, hangi ülkeden geçmektedir?",
          "options": [
            "Nil Nehri - Mısır",
            "Amazon Nehri - Brezilya",
            "Mississippi Nehri - ABD",
            "Yangtze Nehri - Çin"
          ],
          "answer": "Nil Nehri - Mısır",
          "image": "import matplotlib.pyplot as plt; plt.plot([0, 1], [0, 1], 'b'); plt.title('Nehir'); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_366c80bd-858c-47b1-9e09-4ce1343920f4.png"
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, Avrupa Birliği üyesi değildir?",
          "options": [
            "İsveç",
            "Norveç",
            "Danimarka",
            "Finlandiya"
          ],
          "answer": "Norveç",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki şehirlerden hangisi, İpek Yolu üzerinde yer almaktadır?",
          "options": [
            "İstanbul",
            "Venedik",
            "Samarkand",
            "Paris"
          ],
          "answer": "Samarkand",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, 20. yüzyılda sosyalist bir yönetim sistemi benimsemiştir?",
          "options": [
            "İtalya",
            "Çin",
            "Japonya",
            "Hindistan"
          ],
          "answer": "Çin",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki olaylardan hangisi, 20. yüzyılın başlarında Osmanlı İmparatorluğu'nun siyasi yapısını değiştirmiştir?",
          "options": [
            "Meşrutiyetin ilanı",
            "Cumhuriyetin ilanı",
            "Tanzimat Fermanı",
            "İstiklal Harbi"
          ],
          "answer": "Meşrutiyetin ilanı",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki haritada gösterilen bölge, hangi ülkenin toprakları içerisindedir?",
          "options": [
            "İspanya",
            "Fransa",
            "İtalya",
            "Almanya"
          ],
          "answer": "Fransa",
          "image": "import matplotlib.pyplot as plt; plt.imshow([[1,0],[0,1]], cmap='Reds'); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_6a07ece5-b7eb-4422-9b44-b61ffd6eb4f5.png"
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, NATO'nun kurucu üyeleri arasında yer alır?",
          "options": [
            "İspanya",
            "Türkiye",
            "Almanya",
            "İtalya"
          ],
          "answer": "İtalya",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki şehirlerden hangisi, Antik Yunan medeniyetine ev sahipliği yapmıştır?",
          "options": [
            "Roma",
            "Atina",
            "İstanbul",
            "Londra"
          ],
          "answer": "Atina",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, 19. yüzyılda sömürgecilik faaliyetleriyle tanınmamıştır?",
          "options": [
            "İngiltere",
            "Fransa",
            "Portekiz",
            "İsviçre"
          ],
          "answer": "İsviçre",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki olaylardan hangisi, 20. yüzyılda dünya genelinde ekonomik bir krize yol açmıştır?",
          "options": [
            "Birinci Dünya Savaşı",
            "1929 Büyük Buhran",
            "İkinci Dünya Savaşı",
            "Soğuk Savaş"
          ],
          "answer": "1929 Büyük Buhran",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, 20. yüzyılda faşist bir yönetim sistemi benimsemiştir?",
          "options": [
            "İtalya",
            "Rusya",
            "Çin",
            "Hindistan"
          ],
          "answer": "İtalya",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki şehirlerden hangisi, Osmanlı İmparatorluğu'nun başkentlerinden biri olmuştur?",
          "options": [
            "Bursa",
            "İzmir",
            "Antalya",
            "Trabzon"
          ],
          "answer": "Bursa",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, Avrupa'da Rönesans hareketinin başlamasında etkili olmuştur?",
          "options": [
            "İngiltere",
            "Fransa",
            "İtalya",
            "Almanya"
          ],
          "answer": "İtalya",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki olaylardan hangisi, Osmanlı İmparatorluğu'nun modernleşme sürecini başlatmıştır?",
          "options": [
            "Tanzimat Fermanı",
            "Meşrutiyetin ilanı",
            "Cumhuriyetin ilanı",
            "İstiklal Harbi"
          ],
          "answer": "Tanzimat Fermanı",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, 20. yüzyılda komünist bir yönetim sistemi benimsemiştir?",
          "options": [
            "Japonya",
            "Çin",
            "İtalya",
            "Hindistan"
          ],
          "answer": "Çin",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki şehirlerden hangisi, Osmanlı İmparatorluğu'nun son başkenti olmuştur?",
          "options": [
            "Edirne",
            "Bursa",
            "İstanbul",
            "Ankara"
          ],
          "answer": "İstanbul",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, 20. yüzyılda sosyalist bir yönetim sistemi benimsemiştir?",
          "options": [
            "İtalya",
            "Çin",
            "Japonya",
            "Hindistan"
          ],
          "answer": "Çin",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki olaylardan hangisi, Osmanlı İmparatorluğu'nun dağılma sürecini hızlandırmıştır?",
          "options": [
            "Viyana Kuşatması",
            "Trablusgarp Savaşı",
            "Balkan Savaşları",
            "Kırım Savaşı"
          ],
          "answer": "Balkan Savaşları",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, Avrupa Birliği üyesi değildir?",
          "options": [
            "İsveç",
            "Norveç",
            "Danimarka",
            "Finlandiya"
          ],
          "answer": "Norveç",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki şehirlerden hangisi, İpek Yolu üzerinde yer almaktadır?",
          "options": [
            "İstanbul",
            "Venedik",
            "Samarkand",
            "Paris"
          ],
          "answer": "Samarkand",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, 20. yüzyılda sosyalist bir yönetim sistemi benimsemiştir?",
          "options": [
            "İtalya",
            "Çin",
            "Japonya",
            "Hindistan"
          ],
          "answer": "Çin",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki olaylardan hangisi, 20. yüzyılın başlarında Osmanlı İmparatorluğu'nun siyasi yapısını değiştirmiştir?",
          "options": [
            "Meşrutiyetin ilanı",
            "Cumhuriyetin ilanı",
            "Tanzimat Fermanı",
            "İstiklal Harbi"
          ],
          "answer": "Meşrutiyetin ilanı",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki haritada gösterilen bölge, hangi ülkenin toprakları içerisindedir?",
          "options": [
            "İspanya",
            "Fransa",
            "İtalya",
            "Almanya"
          ],
          "answer": "Fransa",
          "image": "import matplotlib.pyplot as plt; plt.imshow([[1,0],[0,1]], cmap='Reds'); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_6132aaac-4e67-4990-964b-aa7dddcc6bcd.png"
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki ülkelerden hangisi, NATO'nun kurucu üyeleri arasında yer alır?",
          "options": [
            "İspanya",
            "Türkiye",
            "Almanya",
            "İtalya"
          ],
          "answer": "İtalya",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki şehirlerden hangisi, Antik Yunan medeniyetine ev sahipliği yapmıştır?",
          "options": [
            "Roma",
            "Atina",
            "İstanbul",
            "Londra"
          ],
          "answer": "Atina",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgenin iç açıları toplamı kaç derecedir?",
          "options": [
            "180",
            "360",
            "90",
            "270"
          ],
          "answer": "180",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dikdörtgenin alanı 48 cm² ve uzun kenarı 8 cm ise, kısa kenarı kaç cm'dir?",
          "options": [
            "6",
            "8",
            "4",
            "12"
          ],
          "answer": "6",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "x^2 - 5x + 6 = 0 denkleminin kökleri nelerdir?",
          "options": [
            "2 ve 3",
            "1 ve 6",
            "3 ve 5",
            "2 ve 5"
          ],
          "answer": "2 ve 3",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin çapı 10 cm ise, çevresi kaç cm'dir? (π = 3 alınız)",
          "options": [
            "30",
            "20",
            "15",
            "25"
          ],
          "answer": "30",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir küpün yüzey alanı 54 cm² ise, bir kenarının uzunluğu kaç cm'dir?",
          "options": [
            "3",
            "6",
            "9",
            "12"
          ],
          "answer": "3",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dik üçgende, hipotenüs 13 cm ve bir dik kenar 5 cm ise, diğer dik kenar kaç cm'dir?",
          "options": [
            "12",
            "10",
            "8",
            "9"
          ],
          "answer": "12",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dairenin yarıçapı 7 cm ise, alanı kaç cm²'dir? (π = 3 alınız)",
          "options": [
            "147",
            "154",
            "132",
            "168"
          ],
          "answer": "147",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Sinüs teoremi kullanılarak bir üçgende verilen açıların ve kenarların ilişkisini ifade eden formül nedir?",
          "options": [
            "a/sinA = b/sinB = c/sinC",
            "a^2 + b^2 = c^2",
            "a/b = c/d",
            "a*b = c*d"
          ],
          "answer": "a/sinA = b/sinB = c/sinC",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir aritmetik dizinin ilk terimi 3 ve ortak farkı 2 ise, 10. terimi nedir?",
          "options": [
            "21",
            "19",
            "23",
            "25"
          ],
          "answer": "21",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir logaritma fonksiyonu log_b(a) = c ise, a'nın b tabanına göre logaritması nedir?",
          "options": [
            "b^c",
            "c^b",
            "a^b",
            "b/a"
          ],
          "answer": "b^c",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin merkez açısı 60 derece ve yarıçapı 5 cm ise, yay uzunluğu kaç cm'dir? (π = 3 alınız)",
          "options": [
            "5",
            "10",
            "15",
            "20"
          ],
          "answer": "5",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dikdörtgen prizmanın hacmi 120 cm³ ve taban alanı 20 cm² ise, yüksekliği kaç cm'dir?",
          "options": [
            "6",
            "8",
            "4",
            "10"
          ],
          "answer": "6",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgende iki kenar 7 cm ve 10 cm, bu iki kenar arasındaki açı 90 derece ise, üçüncü kenar kaç cm'dir?",
          "options": [
            "12",
            "13",
            "14",
            "15"
          ],
          "answer": "13",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir fonksiyonun türevi nedir?",
          "options": [
            "Fonksiyonun eğimi",
            "Fonksiyonun alanı",
            "Fonksiyonun hacmi",
            "Fonksiyonun çevresi"
          ],
          "answer": "Fonksiyonun eğimi",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir kürenin hacmi 288π cm³ ise, yarıçapı kaç cm'dir?",
          "options": [
            "6",
            "8",
            "9",
            "12"
          ],
          "answer": "6",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir logaritma fonksiyonu log_2(8) kaçtır?",
          "options": [
            "3",
            "2",
            "4",
            "1"
          ],
          "answer": "3",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin çevresi 18π cm ise, yarıçapı kaç cm'dir?",
          "options": [
            "9",
            "18",
            "6",
            "12"
          ],
          "answer": "9",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgenin kenar uzunlukları 5 cm, 12 cm ve 13 cm ise, bu üçgenin türü nedir?",
          "options": [
            "Dik üçgen",
            "Eşkenar üçgen",
            "İkizkenar üçgen",
            "Çeşitkenar üçgen"
          ],
          "answer": "Dik üçgen",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir doğru parçasının orta noktasını bulmak için hangi formül kullanılır?",
          "options": [
            "(x1+x2)/2, (y1+y2)/2",
            "(x1-x2)/2, (y1-y2)/2",
            "(x1*y2, y1*x2)",
            "(x1/y2, y1/x2)"
          ],
          "answer": "(x1+x2)/2, (y1+y2)/2",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgende iki kenar 8 cm ve 15 cm, bu iki kenar arasındaki açı 90 derece ise, üçüncü kenar kaç cm'dir?",
          "options": [
            "17",
            "18",
            "19",
            "20"
          ],
          "answer": "17",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin çapı 14 cm ise, alanı kaç cm²'dir? (π = 3 alınız)",
          "options": [
            "154",
            "147",
            "132",
            "168"
          ],
          "answer": "154",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dikdörtgenin uzun kenarı 10 cm, kısa kenarı 6 cm ise, çevresi kaç cm'dir?",
          "options": [
            "32",
            "30",
            "28",
            "26"
          ],
          "answer": "32",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir kürenin yüzey alanı 144π cm² ise, yarıçapı kaç cm'dir?",
          "options": [
            "6",
            "8",
            "9",
            "12"
          ],
          "answer": "6",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgenin kenar uzunlukları 9 cm, 12 cm ve 15 cm ise, bu üçgenin türü nedir?",
          "options": [
            "Dik üçgen",
            "Eşkenar üçgen",
            "İkizkenar üçgen",
            "Çeşitkenar üçgen"
          ],
          "answer": "Dik üçgen",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir logaritma fonksiyonu log_10(1000) kaçtır?",
          "options": [
            "3",
            "2",
            "4",
            "1"
          ],
          "answer": "3",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin çevresi 24π cm ise, yarıçapı kaç cm'dir?",
          "options": [
            "12",
            "24",
            "8",
            "16"
          ],
          "answer": "12",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgenin kenar uzunlukları 7 cm, 24 cm ve 25 cm ise, bu üçgenin türü nedir?",
          "options": [
            "Dik üçgen",
            "Eşkenar üçgen",
            "İkizkenar üçgen",
            "Çeşitkenar üçgen"
          ],
          "answer": "Dik üçgen",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir doğru parçasının orta noktasını bulmak için hangi formül kullanılır?",
          "options": [
            "(x1+x2)/2, (y1+y2)/2",
            "(x1-x2)/2, (y1-y2)/2",
            "(x1*y2, y1*x2)",
            "(x1/y2, y1/x2)"
          ],
          "answer": "(x1+x2)/2, (y1+y2)/2",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgende iki kenar 9 cm ve 40 cm, bu iki kenar arasındaki açı 90 derece ise, üçüncü kenar kaç cm'dir?",
          "options": [
            "41",
            "42",
            "43",
            "44"
          ],
          "answer": "41",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin çapı 16 cm ise, alanı kaç cm²'dir? (π = 3 alınız)",
          "options": [
            "192",
            "256",
            "128",
            "144"
          ],
          "answer": "192",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dikdörtgenin uzun kenarı 12 cm, kısa kenarı 8 cm ise, çevresi kaç cm'dir?",
          "options": [
            "40",
            "38",
            "36",
            "34"
          ],
          "answer": "40",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir kürenin yüzey alanı 196π cm² ise, yarıçapı kaç cm'dir?",
          "options": [
            "7",
            "8",
            "9",
            "10"
          ],
          "answer": "7",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgenin kenar uzunlukları 11 cm, 60 cm ve 61 cm ise, bu üçgenin türü nedir?",
          "options": [
            "Dik üçgen",
            "Eşkenar üçgen",
            "İkizkenar üçgen",
            "Çeşitkenar üçgen"
          ],
          "answer": "Dik üçgen",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir logaritma fonksiyonu log_10(100) kaçtır?",
          "options": [
            "2",
            "3",
            "4",
            "1"
          ],
          "answer": "2",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin çevresi 30π cm ise, yarıçapı kaç cm'dir?",
          "options": [
            "15",
            "30",
            "10",
            "20"
          ],
          "answer": "15",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgenin kenar uzunlukları 8 cm, 15 cm ve 17 cm ise, bu üçgenin türü nedir?",
          "options": [
            "Dik üçgen",
            "Eşkenar üçgen",
            "İkizkenar üçgen",
            "Çeşitkenar üçgen"
          ],
          "answer": "Dik üçgen",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir doğru parçasının orta noktasını bulmak için hangi formül kullanılır?",
          "options": [
            "(x1+x2)/2, (y1+y2)/2",
            "(x1-x2)/2, (y1-y2)/2",
            "(x1*y2, y1*x2)",
            "(x1/y2, y1/x2)"
          ],
          "answer": "(x1+x2)/2, (y1+y2)/2",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgende iki kenar 12 cm ve 35 cm, bu iki kenar arasındaki açı 90 derece ise, üçüncü kenar kaç cm'dir?",
          "options": [
            "37",
            "38",
            "39",
            "40"
          ],
          "answer": "37",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin çapı 18 cm ise, alanı kaç cm²'dir? (π = 3 alınız)",
          "options": [
            "243",
            "324",
            "162",
            "216"
          ],
          "answer": "243",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dikdörtgenin uzun kenarı 14 cm, kısa kenarı 10 cm ise, çevresi kaç cm'dir?",
          "options": [
            "48",
            "46",
            "44",
            "42"
          ],
          "answer": "48",
          "image": ""
        },
        {
          "section": "Science",
          "question": "Bir hücrede gerçekleşen glikoliz sürecinin sonunda hangi ürünler oluşur?",
          "options": [
            "Pirüvat, ATP, NADH",
            "Laktik asit, ATP, FADH2",
            "Glukoz, ADP, NAD+",
            "Karbon dioksit, ATP, NADH"
          ],
          "answer": "Pirüvat, ATP, NADH",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir kimyasal reaksiyonun denge sabiti (K) 1'den büyükse, aşağıdaki ifadelerden hangisi doğrudur?",
          "options": [
            "Ürünler reaktanlardan daha fazladır.",
            "Reaktanlar ürünlerden daha fazladır.",
            "Reaksiyon tersine çevrilebilir.",
            "Reaksiyon endotermiktir."
          ],
          "answer": "Ürünler reaktanlardan daha fazladır.",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir elektrik devresinde, dirençler paralel bağlandığında toplam direnç nasıl hesaplanır?",
          "options": [
            "R = R1 + R2 + R3",
            "1/R = 1/R1 + 1/R2 + 1/R3",
            "R = R1 * R2 * R3",
            "R = (R1 + R2 + R3)/3"
          ],
          "answer": "1/R = 1/R1 + 1/R2 + 1/R3",
          "image": null
        },
        {
          "section": "Science",
          "question": "Fotosentez sırasında, ışık enerjisi hangi molekülün kimyasal enerjisine dönüştürülür?",
          "options": [
            "ATP",
            "NADPH",
            "Glukoz",
            "Oksijen"
          ],
          "answer": "Glukoz",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir gazın basıncı ve hacmi arasındaki ilişkiyi gösteren Boyle Yasası nedir?",
          "options": [
            "P1V1 = P2V2",
            "PV = nRT",
            "V1/T1 = V2/T2",
            "P1/T1 = P2/T2"
          ],
          "answer": "P1V1 = P2V2",
          "image": null
        },
        {
          "section": "Science",
          "question": "Aşağıdaki grafik, bir enzimatik reaksiyonun hızını substrat konsantrasyonuna göre göstermektedir. Grafiği inceleyerek, enzim doygunluğuna ulaşıldığında reaksiyon hızının nasıl değiştiğini açıklayınız.",
          "options": [
            "Reaksiyon hızı sabit kalır.",
            "Reaksiyon hızı artar.",
            "Reaksiyon hızı azalır.",
            "Reaksiyon hızı sıfır olur."
          ],
          "answer": "Reaksiyon hızı sabit kalır.",
          "image": "import matplotlib.pyplot as plt; import numpy as np; x = np.linspace(0, 10, 100); y = x / (1 + x); plt.plot(x, y); plt.xlabel('Substrat Konsantrasyonu'); plt.ylabel('Reaksiyon Hızı'); plt.title('Enzimatik Reaksiyon Hızı'); plt.show()",
          "imagePath": "exam_image_90ce2a9d-06d3-474a-a139-bceddedc4e03.png"
        },
        {
          "section": "Science",
          "question": "Bir atomun çekirdeğinde bulunan proton ve nötron sayısının toplamı hangi kavramı tanımlar?",
          "options": [
            "Atom numarası",
            "Kütle numarası",
            "İzotop numarası",
            "Elektron numarası"
          ],
          "answer": "Kütle numarası",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir maddenin sıcaklığı arttığında, moleküllerinin kinetik enerjisi nasıl değişir?",
          "options": [
            "Artar",
            "Azalır",
            "Değişmez",
            "Sıfır olur"
          ],
          "answer": "Artar",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir cismin kütlesi 10 kg ve yerçekimi ivmesi 9.8 m/s² ise, cismin ağırlığı nedir?",
          "options": [
            "98 N",
            "10 N",
            "9.8 N",
            "100 N"
          ],
          "answer": "98 N",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir maddenin kimyasal tepkimeye girme eğilimini belirleyen en önemli faktör nedir?",
          "options": [
            "Elektron dizilimi",
            "Atom numarası",
            "Kütle numarası",
            "Molekül ağırlığı"
          ],
          "answer": "Elektron dizilimi",
          "image": null
        },
        {
          "section": "Science",
          "question": "Aşağıdaki şekilde, bir elektrik devresinde dirençlerin seri bağlanması gösterilmektedir. Toplam direnç nasıl hesaplanır?",
          "options": [
            "R = R1 + R2 + R3",
            "1/R = 1/R1 + 1/R2 + 1/R3",
            "R = R1 * R2 * R3",
            "R = (R1 + R2 + R3)/3"
          ],
          "answer": "R = R1 + R2 + R3",
          "image": "import matplotlib.pyplot as plt; plt.plot([0, 1], [1, 1], 'k-'); plt.plot([1, 2], [1, 1], 'k-'); plt.plot([2, 3], [1, 1], 'k-'); plt.text(0.5, 1.1, 'R1', fontsize=12); plt.text(1.5, 1.1, 'R2', fontsize=12); plt.text(2.5, 1.1, 'R3', fontsize=12); plt.xlim(0, 3); plt.ylim(0, 2); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_b0388e65-e5c1-4a47-893b-e15fe7cc16ee.png"
        },
        {
          "section": "Science",
          "question": "Bir molekülün polar olup olmadığını belirleyen faktör nedir?",
          "options": [
            "Elektron dizilimi",
            "Molekül geometrisi",
            "Atom numarası",
            "Kütle numarası"
          ],
          "answer": "Molekül geometrisi",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir maddenin belirli bir sıcaklıkta buharlaşması için gerekli enerjiye ne ad verilir?",
          "options": [
            "Buharlaşma ısısı",
            "Erime ısısı",
            "Kaynama noktası",
            "Donma noktası"
          ],
          "answer": "Buharlaşma ısısı",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir cismin hızının zamanla değişimi hangi fiziksel büyüklüğü tanımlar?",
          "options": [
            "İvme",
            "Kuvvet",
            "Enerji",
            "Momentum"
          ],
          "answer": "İvme",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir atomun elektron diziliminde, en dış kabuktaki elektron sayısı hangi özelliği belirler?",
          "options": [
            "Kimyasal reaktivite",
            "Kütle numarası",
            "Atom numarası",
            "İzotop numarası"
          ],
          "answer": "Kimyasal reaktivite",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir çözeltinin pH değeri 3 ise, bu çözelti hangi özelliği gösterir?",
          "options": [
            "Asidik",
            "Bazik",
            "Nötr",
            "Tuzlu"
          ],
          "answer": "Asidik",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir elektrik devresinde, akımın yönü ve büyüklüğünü gösteren bir vektör diyagramı çiziniz.",
          "options": [
            "Akım vektörü",
            "Gerilim vektörü",
            "Direnç vektörü",
            "Güç vektörü"
          ],
          "answer": "Akım vektörü",
          "image": "import matplotlib.pyplot as plt; plt.quiver(0, 0, 1, 0, angles='xy', scale_units='xy', scale=1); plt.xlim(-1, 2); plt.ylim(-1, 1); plt.xlabel('X'); plt.ylabel('Y'); plt.title('Akım Vektörü'); plt.grid(); plt.show()",
          "imagePath": "exam_image_c0f473a9-0817-4bb6-92fb-da0d074fbbc8.png"
        },
        {
          "section": "Science",
          "question": "Bir maddenin yoğunluğu nasıl hesaplanır?",
          "options": [
            "Kütle/hacim",
            "Kütle/enerji",
            "Hacim/kütle",
            "Enerji/kütle"
          ],
          "answer": "Kütle/hacim",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir atomun izotopları arasında hangi fark bulunur?",
          "options": [
            "Nötron sayısı",
            "Proton sayısı",
            "Elektron sayısı",
            "Atom numarası"
          ],
          "answer": "Nötron sayısı",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir cismin potansiyel enerjisi hangi faktörlere bağlıdır?",
          "options": [
            "Kütle ve yükseklik",
            "Hız ve kütle",
            "Kuvvet ve hız",
            "Kuvvet ve kütle"
          ],
          "answer": "Kütle ve yükseklik",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir kimyasal reaksiyonun hızını artırmak için hangi yöntem kullanılabilir?",
          "options": [
            "Katalizör eklemek",
            "Sıcaklığı düşürmek",
            "Basıncı azaltmak",
            "Reaktanları seyreltmek"
          ],
          "answer": "Katalizör eklemek",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir maddenin erime noktası hangi faktörlerden etkilenir?",
          "options": [
            "Basınç ve saflık",
            "Hacim ve kütle",
            "Yoğunluk ve sıcaklık",
            "Kütle ve enerji"
          ],
          "answer": "Basınç ve saflık",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir elektrik devresinde, akımın yönü ve büyüklüğünü gösteren bir vektör diyagramı çiziniz.",
          "options": [
            "Akım vektörü",
            "Gerilim vektörü",
            "Direnç vektörü",
            "Güç vektörü"
          ],
          "answer": "Akım vektörü",
          "image": "import matplotlib.pyplot as plt; plt.quiver(0, 0, 1, 0, angles='xy', scale_units='xy', scale=1); plt.xlim(-1, 2); plt.ylim(-1, 1); plt.xlabel('X'); plt.ylabel('Y'); plt.title('Akım Vektörü'); plt.grid(); plt.show()",
          "imagePath": "exam_image_7f3ef327-a8cd-4256-b62d-6a01b95e4a31.png"
        },
        {
          "section": "Science",
          "question": "Bir maddenin yoğunluğu nasıl hesaplanır?",
          "options": [
            "Kütle/hacim",
            "Kütle/enerji",
            "Hacim/kütle",
            "Enerji/kütle"
          ],
          "answer": "Kütle/hacim",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir atomun izotopları arasında hangi fark bulunur?",
          "options": [
            "Nötron sayısı",
            "Proton sayısı",
            "Elektron sayısı",
            "Atom numarası"
          ],
          "answer": "Nötron sayısı",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir cismin potansiyel enerjisi hangi faktörlere bağlıdır?",
          "options": [
            "Kütle ve yükseklik",
            "Hız ve kütle",
            "Kuvvet ve hız",
            "Kuvvet ve kütle"
          ],
          "answer": "Kütle ve yükseklik",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir kimyasal reaksiyonun hızını artırmak için hangi yöntem kullanılabilir?",
          "options": [
            "Katalizör eklemek",
            "Sıcaklığı düşürmek",
            "Basıncı azaltmak",
            "Reaktanları seyreltmek"
          ],
          "answer": "Katalizör eklemek",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir maddenin erime noktası hangi faktörlerden etkilenir?",
          "options": [
            "Basınç ve saflık",
            "Hacim ve kütle",
            "Yoğunluk ve sıcaklık",
            "Kütle ve enerji"
          ],
          "answer": "Basınç ve saflık",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir elektrik devresinde, akımın yönü ve büyüklüğünü gösteren bir vektör diyagramı çiziniz.",
          "options": [
            "Akım vektörü",
            "Gerilim vektörü",
            "Direnç vektörü",
            "Güç vektörü"
          ],
          "answer": "Akım vektörü",
          "image": "import matplotlib.pyplot as plt; plt.quiver(0, 0, 1, 0, angles='xy', scale_units='xy', scale=1); plt.xlim(-1, 2); plt.ylim(-1, 1); plt.xlabel('X'); plt.ylabel('Y'); plt.title('Akım Vektörü'); plt.grid(); plt.show()",
          "imagePath": "exam_image_0d60d101-30ab-494b-ac6c-fb0313a24299.png"
        },
        {
          "section": "Science",
          "question": "Bir maddenin yoğunluğu nasıl hesaplanır?",
          "options": [
            "Kütle/hacim",
            "Kütle/enerji",
            "Hacim/kütle",
            "Enerji/kütle"
          ],
          "answer": "Kütle/hacim",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir atomun izotopları arasında hangi fark bulunur?",
          "options": [
            "Nötron sayısı",
            "Proton sayısı",
            "Elektron sayısı",
            "Atom numarası"
          ],
          "answer": "Nötron sayısı",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir cismin potansiyel enerjisi hangi faktörlere bağlıdır?",
          "options": [
            "Kütle ve yükseklik",
            "Hız ve kütle",
            "Kuvvet ve hız",
            "Kuvvet ve kütle"
          ],
          "answer": "Kütle ve yükseklik",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir kimyasal reaksiyonun hızını artırmak için hangi yöntem kullanılabilir?",
          "options": [
            "Katalizör eklemek",
            "Sıcaklığı düşürmek",
            "Basıncı azaltmak",
            "Reaktanları seyreltmek"
          ],
          "answer": "Katalizör eklemek",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir maddenin erime noktası hangi faktörlerden etkilenir?",
          "options": [
            "Basınç ve saflık",
            "Hacim ve kütle",
            "Yoğunluk ve sıcaklık",
            "Kütle ve enerji"
          ],
          "answer": "Basınç ve saflık",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir elektrik devresinde, akımın yönü ve büyüklüğünü gösteren bir vektör diyagramı çiziniz.",
          "options": [
            "Akım vektörü",
            "Gerilim vektörü",
            "Direnç vektörü",
            "Güç vektörü"
          ],
          "answer": "Akım vektörü",
          "image": "import matplotlib.pyplot as plt; plt.quiver(0, 0, 1, 0, angles='xy', scale_units='xy', scale=1); plt.xlim(-1, 2); plt.ylim(-1, 1); plt.xlabel('X'); plt.ylabel('Y'); plt.title('Akım Vektörü'); plt.grid(); plt.show()",
          "imagePath": "exam_image_1ea89753-1a3d-4d42-b0e7-b02ee1e45806.png"
        },
        {
          "section": "Science",
          "question": "Bir maddenin yoğunluğu nasıl hesaplanır?",
          "options": [
            "Kütle/hacim",
            "Kütle/enerji",
            "Hacim/kütle",
            "Enerji/kütle"
          ],
          "answer": "Kütle/hacim",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir atomun izotopları arasında hangi fark bulunur?",
          "options": [
            "Nötron sayısı",
            "Proton sayısı",
            "Elektron sayısı",
            "Atom numarası"
          ],
          "answer": "Nötron sayısı",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir cismin potansiyel enerjisi hangi faktörlere bağlıdır?",
          "options": [
            "Kütle ve yükseklik",
            "Hız ve kütle",
            "Kuvvet ve hız",
            "Kuvvet ve kütle"
          ],
          "answer": "Kütle ve yükseklik",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir kimyasal reaksiyonun hızını artırmak için hangi yöntem kullanılabilir?",
          "options": [
            "Katalizör eklemek",
            "Sıcaklığı düşürmek",
            "Basıncı azaltmak",
            "Reaktanları seyreltmek"
          ],
          "answer": "Katalizör eklemek",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir maddenin erime noktası hangi faktörlerden etkilenir?",
          "options": [
            "Basınç ve saflık",
            "Hacim ve kütle",
            "Yoğunluk ve sıcaklık",
            "Kütle ve enerji"
          ],
          "answer": "Basınç ve saflık",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir elektrik devresinde, akımın yönü ve büyüklüğünü gösteren bir vektör diyagramı çiziniz.",
          "options": [
            "Akım vektörü",
            "Gerilim vektörü",
            "Direnç vektörü",
            "Güç vektörü"
          ],
          "answer": "Akım vektörü",
          "image": "import matplotlib.pyplot as plt; plt.quiver(0, 0, 1, 0, angles='xy', scale_units='xy', scale=1); plt.xlim(-1, 2); plt.ylim(-1, 1); plt.xlabel('X'); plt.ylabel('Y'); plt.title('Akım Vektörü'); plt.grid(); plt.show()",
          "imagePath": "exam_image_3b13c83b-5b5b-435b-b600-cb03f23fb815.png"
        },
        {
          "section": "Science",
          "question": "Bir maddenin yoğunluğu nasıl hesaplanır?",
          "options": [
            "Kütle/hacim",
            "Kütle/enerji",
            "Hacim/kütle",
            "Enerji/kütle"
          ],
          "answer": "Kütle/hacim",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir atomun izotopları arasında hangi fark bulunur?",
          "options": [
            "Nötron sayısı",
            "Proton sayısı",
            "Elektron sayısı",
            "Atom numarası"
          ],
          "answer": "Nötron sayısı",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir cismin potansiyel enerjisi hangi faktörlere bağlıdır?",
          "options": [
            "Kütle ve yükseklik",
            "Hız ve kütle",
            "Kuvvet ve hız",
            "Kuvvet ve kütle"
          ],
          "answer": "Kütle ve yükseklik",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir kimyasal reaksiyonun hızını artırmak için hangi yöntem kullanılabilir?",
          "options": [
            "Katalizör eklemek",
            "Sıcaklığı düşürmek",
            "Basıncı azaltmak",
            "Reaktanları seyreltmek"
          ],
          "answer": "Katalizör eklemek",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir maddenin erime noktası hangi faktörlerden etkilenir?",
          "options": [
            "Basınç ve saflık",
            "Hacim ve kütle",
            "Yoğunluk ve sıcaklık",
            "Kütle ve enerji"
          ],
          "answer": "Basınç ve saflık",
          "image": null
        }
      ]
  },
  {
    examId : 2 ,
    titleId: 1,
    "questions": [
      {
        "section": "Turkish",
        "question": "Aşağıdaki cümlelerin hangisinde bir anlam daralması görülmektedir?",
        "options": [
          "Ona olan sevgim azaldı.",
          "Bu konuda emin değilim.",
          "Konuyu detaylıca anlattı.",
          "Fikrini paylaşmak istemedi."
        ],
        "answer": "Ona olan sevgim azaldı."
      },
      {
        "section": "Turkish",
        "question": "Bu parçada konuşan kişi altı çizili sözlerle, sözcüklere yönelik olarak neyi yaptığını belirtmiştir?",
        "options": [
            "Onların anlam katmanlarında dolaştığını",
            "Anlatımını yalnızca dilin çevrimindekilerle sınırlandırdığını",
            "Ses özelliklerine, anlamdan daha çok önem verdiğini",
            "Kullanıma yenilerini kattığını",
            "Duygusal boyutlu olanları sıkça kullandığını"
        ],
        "answer": "Onların anlam katmanlarında dolaştığını"
      },
      {
        "section": "Turkish",
        "question": "Bu cümlede geçen 'izlenim' kelimesinin anlamı nedir?",
        "options": [
          "Görünüş",
          "Algı",
          "Düşünce",
          "Etki"
        ],
        "answer": "Etki"
      },
      {
        "section": "Turkish",
        "question": "Aşağıdaki cümlede geçen altı çizili kelimenin cümleye kattığı anlam nedir? 'Bu kitabı okurken, yazarın kelimeleri ustalıkla kullandığını fark ettim.'",
        "options": [
          "Yazarın dili etkili kullanması",
          "Yazarın kelime dağarcığının geniş olması",
          "Yazarın anlatımının karmaşık olması",
          "Yazarın konuyu derinlemesine işlemesi"
        ],
        "answer": "Yazarın dili etkili kullanması",
        "image": ""
      },
      {
        "section": "Turkish",
        "question": "Aşağıdaki şiirden hangi duygu daha baskındır? 'Gecenin karanlığında, yıldızlar parıldarken, sessizliğin içinde kaybolurum.'",
        "options": [
          "Hüzün",
          "Sevinç",
          "Korku",
          "Öfke"
        ],
        "answer": "Hüzün",
        "image": ""
      },
      {
        "section": "Turkish",
        "question": "Verilen paragrafta anlatıcının bakış açısı nedir? 'O sabah, güneşin doğuşunu izlerken, hayatın ne kadar kısa olduğunu düşündüm.'",
        "options": [
          "Birinci tekil şahıs",
          "Üçüncü tekil şahıs",
          "İkinci tekil şahıs",
          "Üçüncü çoğul şahıs"
        ],
        "answer": "Birinci tekil şahıs",
        "image": ""
      },
      {
        "section": "Turkish",
        "question": "Aşağıdaki cümlede hangi dil bilgisi hatası bulunmaktadır? 'Kitapları okuduktan sonra, onları kütüphaneye geri koymayı unuttum.'",
        "options": [
          "Zaman uyumsuzluğu",
          "Özne-yüklem uyumsuzluğu",
          "Nesne eksikliği",
          "Bağlaç hatası"
        ],
        "answer": "Zaman uyumsuzluğu",
        "image": ""
      },
      {
        "section": "Turkish",
        "question": "Aşağıdaki metinde hangi edebi sanat kullanılmıştır? 'Deniz, gökyüzüyle kucaklaşırken, dalgalar sahile nazikçe dokunuyordu.'",
        "options": [
          "Teşbih",
          "İstiare",
          "Kişileştirme",
          "Mecaz"
        ],
        "answer": "Kişileştirme",
        "image": ""
      },
      {
        "section": "Turkish",
        "question": "Bu cümledeki anlatım bozukluğunu gideren seçenek hangisidir? 'Yazar, romanında karakterlerin duygularını ve düşüncelerini derinlemesine incelemiştir.'",
        "options": [
          "Yazar, romanında karakterlerin duygularını derinlemesine incelemiştir.",
          "Yazar, romanında karakterlerin duygularını ve düşüncelerini incelemiştir.",
          "Yazar, romanında karakterlerin duygularını ve düşüncelerini yüzeysel olarak incelemiştir.",
          "Yazar, romanında karakterlerin duygularını ve düşüncelerini detaylı bir şekilde incelemiştir."
        ],
        "answer": "Yazar, romanında karakterlerin duygularını ve düşüncelerini detaylı bir şekilde incelemiştir.",
        "image": ""
      },
      {
        "section": "Turkish",
        "question": "Aşağıdaki cümlede hangi kelime mecaz anlamda kullanılmıştır? 'Bu şehirde, zaman adeta su gibi akıp gidiyor.'",
        "options": [
          "şehirde",
          "zaman",
          "su",
          "akıp"
        ],
        "answer": "su",
        "image": ""
      },
      {
        "section": "Turkish",
        "question": "Paragrafta anlatılan olayın geçtiği zamanı belirten en uygun ifade hangisidir? 'Gün doğarken, kuşlar cıvıldamaya başladı ve şehir yavaş yavaş uyanıyordu.'",
        "options": [
          "Sabah",
          "Öğle",
          "Akşam",
          "Gece"
        ],
        "answer": "Sabah",
        "image": ""
      },
      {
        "section": "Turkish",
        "question": "Bu cümledeki anlatım bozukluğunu gideren seçenek hangisidir? 'Evin duvarları, yılların etkisiyle yıpranmış ve çatlamıştı.'",
        "options": [
          "Evin duvarları, yılların etkisiyle yıpranmıştı.",
          "Evin duvarları, yılların etkisiyle çatlamıştı.",
          "Evin duvarları, yılların etkisiyle yıpranmış ve çatlamış durumda.",
          "Evin duvarları, yılların etkisiyle yıpranmış ve çatlamış haldeydi."
        ],
        "answer": "Evin duvarları, yılların etkisiyle yıpranmış ve çatlamış haldeydi.",
        "image": ""
      },
      {
        "section": "Turkish",
        "question": "Aşağıdaki cümlede hangi edebi sanat kullanılmıştır? 'Gözleri, yıldızlar kadar parlak ve derindi.'",
        "options": [
          "Teşbih",
          "İstiare",
          "Kişileştirme",
          "Mecaz"
        ],
        "answer": "Teşbih",
        "image": ""
      },
      {
        "section": "SocialSciences",
        "question": "Aşağıdaki haritada gösterilen bölgelerden hangisi, 19. yüzyılda sanayi devriminin etkisiyle en hızlı kentleşen bölgelerden biri olmuştur?",
        "options": [
          "Bölge A",
          "Bölge B",
          "Bölge C",
          "Bölge D"
        ],
        "answer": "Bölge B",
        "image": "import matplotlib.pyplot as plt; plt.figure(); plt.plot([0, 1], [0, 1], label='Bölge A'); plt.plot([1, 0], [0, 1], label='Bölge B'); plt.legend(); plt.title('Sanayi Devrimi Haritası'); plt.show()",
        "imagePath": "exam_image_451fc877-0cbb-465a-914e-09ce43fae934.png"
      },
      {
        "section": "SocialSciences",
        "question": "Aşağıdaki grafik, 20. yüzyılın başlarında farklı ülkelerdeki nüfus artış oranlarını göstermektedir. Grafiğe göre, hangi ülke diğerlerine göre daha hızlı bir nüfus artışı göstermiştir?",
        "options": [
          "Ülke X",
          "Ülke Y",
          "Ülke Z",
          "Ülke W"
        ],
        "answer": "Ülke X",
        "image": "import matplotlib.pyplot as plt; plt.figure(); plt.bar(['Ülke X', 'Ülke Y', 'Ülke Z', 'Ülke W'], [3.5, 2.1, 1.8, 2.9]); plt.title('Nüfus Artış Oranları'); plt.show()",
        "imagePath": "exam_image_1e439014-c5e1-4b72-b9f3-483d6f392da6.png"
      },
      {
        "section": "SocialSciences",
        "question": "Aşağıdaki zaman çizelgesi, 20. yüzyılın önemli olaylarını göstermektedir. Bu olaylardan hangisi, Soğuk Savaş döneminin başlangıcı olarak kabul edilir?",
        "options": [
          "Berlin Duvarı'nın inşası",
          "NATO'nun kurulması",
          "Birleşmiş Milletler'in kurulması",
          "Marshall Planı'nın uygulanması"
        ],
        "answer": "NATO'nun kurulması",
        "image": "import matplotlib.pyplot as plt; plt.figure(); plt.plot([1945, 1949, 1955, 1961], [1, 2, 3, 4], 'o-'); plt.xticks([1945, 1949, 1955, 1961], ['BM', 'NATO', 'Varşova', 'Berlin Duvarı']); plt.title('20. Yüzyıl Olayları'); plt.show()",
        "imagePath": "exam_image_790b95d4-464d-4d71-b69d-7a6bc6cb9e9f.png"
      },
      {
        "section": "SocialSciences",
        "question": "Aşağıdaki tablo, farklı ülkelerin 2020 yılı itibarıyla kişi başına düşen enerji tüketimini göstermektedir. Hangi ülke en yüksek enerji tüketimine sahiptir?",
        "options": [
          "Ülke A",
          "Ülke B",
          "Ülke C",
          "Ülke D"
        ],
        "answer": "Ülke D",
        "image": "import pandas as pd; import matplotlib.pyplot as plt; data = {'Ülke': ['A', 'B', 'C', 'D'], 'Enerji Tüketimi': [2000, 2500, 1800, 3000]}; df = pd.DataFrame(data); df.plot.bar(x='Ülke', y='Enerji Tüketimi'); plt.title('Kişi Başına Enerji Tüketimi'); plt.show()",
        "imagePath": "exam_image_7b7f5933-7809-4c20-855f-461c65942eb6.png"
      },
      {
        "section": "SocialSciences",
        "question": "Coğrafi keşiflerin sonuçlarından biri aşağıdakilerden hangisidir?",
        "options": [
          "Feodalizmin güçlenmesi",
          "Yeni ticaret yollarının keşfi",
          "Avrupa'da nüfusun azalması",
          "Sanayi Devrimi'nin başlaması"
        ],
        "answer": "Yeni ticaret yollarının keşfi",
        "image": ""
      },
      {
        "section": "SocialSciences",
        "question": "Fransız Devrimi'nin Avrupa üzerindeki etkilerinden biri aşağıdakilerden hangisidir?",
        "options": [
          "Monarşilerin güçlenmesi",
          "Milliyetçilik akımlarının yayılması",
          "Feodal sistemin yeniden canlanması",
          "Kilise otoritesinin artması"
        ],
        "answer": "Milliyetçilik akımlarının yayılması",
        "image": ""
      },
      {
        "section": "SocialSciences",
        "question": "Aşağıdaki haritada, 18. yüzyıl sonlarında Avrupa'da meydana gelen siyasi değişiklikler gösterilmektedir. Haritaya göre, hangi ülke topraklarını genişletmiştir?",
        "options": [
          "Fransa",
          "İspanya",
          "Rusya",
          "İtalya"
        ],
        "answer": "Rusya",
        "image": "import matplotlib.pyplot as plt; plt.figure(); plt.plot([0, 1, 2], [0, 1, 0], label='Fransa'); plt.plot([1, 2, 3], [1, 0, 1], label='Rusya'); plt.legend(); plt.title('18. Yüzyıl Siyasi Değişiklikler'); plt.show()",
        "imagePath": "exam_image_45794a5c-bf1a-4fcf-ae29-dc8a2c5807f5.png"
      },
      {
        "section": "SocialSciences",
        "question": "Aşağıdaki tabloda, 19. yüzyılın sonlarında çeşitli ülkelerdeki sanayi üretim oranları verilmiştir. Hangi ülke sanayi üretiminde lider konumdadır?",
        "options": [
          "İngiltere",
          "Almanya",
          "Fransa",
          "ABD"
        ],
        "answer": "İngiltere",
        "image": "import pandas as pd; import matplotlib.pyplot as plt; data = {'Ülke': ['İngiltere', 'Almanya', 'Fransa', 'ABD'], 'Sanayi Üretimi': [500, 450, 400, 480]}; df = pd.DataFrame(data); df.plot.bar(x='Ülke', y='Sanayi Üretimi'); plt.title('19. Yüzyıl Sanayi Üretimi'); plt.show()",
        "imagePath": "exam_image_ca050457-6b19-4297-9c11-d84d543dc9f2.png"
      },
      {
        "section": "SocialSciences",
        "question": "Osmanlı İmparatorluğu'nun dağılma sürecinde, aşağıdaki antlaşmalardan hangisi imzalanarak Balkan Savaşları'nın sona ermesine neden olmuştur?",
        "options": [
          "Sevr Antlaşması",
          "Lozan Antlaşması",
          "Bükreş Antlaşması",
          "Mondros Mütarekesi"
        ],
        "answer": "Bükreş Antlaşması",
        "image": ""
      },
      {
        "section": "Social Sciences",
        "question": "Osmanlı İmparatorluğu'nda Divan-ı Hümayun'un asıl işlevi aşağıdakilerden hangisidir?",
        "options": [
          "Maliye ile ilgili konuları yönetmek",
          "Savaş ve barış kararlarını almak",
          "Dini liderleri atamak",
          "Halkın vergilerini toplamak"
        ],
        "answer": "Savaş ve barış kararlarını almak"
      },
      {
        "section": "Social Sciences",
        "question": "Bu tabloya göre K, L, M, N ve P merkezleriyle ilgili aşağıdaki bilgilerden hangisi yanlıştır?",
        "options": [
            "K’nin bağıl nem oranı % 50’dir.",
            "L’de yağış oluşmamıştır.",
            "M’de yağış oluşmuştur.",
            "En fazla buharlaşma N’dedir.",
            "En fazla yoğunlaşma miktarı P’dedir."
        ],
        "answer": "En fazla buharlaşma N’dedir.",
        "image": "import matplotlib.pyplot as plt\\nimport pandas as pd\\n\\n# Data for the table\\ndata = {\\n    'Merkez': ['K', 'L', 'M', 'N', 'P'],\\n    'Sıcaklık (°C)': [25, 15, 0, -5, -5],\\n    'Maksimum nem (g/m³)': [30, 20, 15, 10, 15],\\n    'Mutlak nem (g/m³)': [15, 10, 15, 5, 15]\\n}\\ndf = pd.DataFrame(data)\\n\\n# Plotting the table\\nplt.figure(figsize=(6, 2))\\nplt.table(cellText=df.values, colLabels=df.columns, cellLoc='center', loc='center')\\nplt.axis('off')\\nplt.show()",
        "imagePath": "exam_image_humidity_table.png"
      },
      {
        "section": "Social Sciences",
        "question": "Aşağıdakilerden hangisi Osmanlı'da eğitim ve kültür faaliyetlerinin gelişmesinde etkili olan bir kurumdur?",
        "options": [
          "Lonca Teşkilatı",
          "Ahilik",
          "Enderun Mektebi",
          "Tımar Sistemi"
        ],
        "answer": "Enderun Mektebi"
      },
      {
        "section": "Mathematics",
        "question": "Bir üçgenin iç açıları toplamı kaç derecedir?",
        "options": [
          "180",
          "360",
          "90",
          "270"
        ],
        "answer": "180",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Bir dikdörtgenin alanı 48 cm² ve çevresi 28 cm ise, kısa kenar uzunluğu kaç cm'dir?",
        "options": [
          "4",
          "6",
          "8",
          "12"
        ],
        "answer": "4",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Bir çemberin çevresi 31.4 cm ise, yarıçapı kaç cm'dir? (π ≈ 3.14)",
        "options": [
          "5",
          "10",
          "15",
          "20"
        ],
        "answer": "5",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Bir dik üçgende, hipotenüsün uzunluğu 13 cm ve bir dik kenarın uzunluğu 5 cm ise, diğer dik kenarın uzunluğu kaç cm'dir?",
        "options": [
          "12",
          "10",
          "8",
          "6"
        ],
        "answer": "12",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Bir doğru parçasının orta noktasının koordinatları (3, 4) ve bir ucu (1, 2) ise, diğer ucunun koordinatları nedir?",
        "options": [
          "(5, 6)",
          "(4, 5)",
          "(7, 8)",
          "(6, 7)"
        ],
        "answer": "(5, 6)",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Bir dikdörtgen prizmanın hacmi 120 cm³ ve taban alanı 20 cm² ise, yüksekliği kaç cm'dir?",
        "options": [
          "6",
          "5",
          "4",
          "3"
        ],
        "answer": "6",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Bir üçgenin kenar uzunlukları 7 cm, 24 cm ve 25 cm ise, bu üçgenin dik üçgen olup olmadığını belirleyiniz.",
        "options": [
          "Evet",
          "Hayır"
        ],
        "answer": "Evet",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Bir çemberin yarıçapı 6 cm ise, çemberin alanı kaç cm²'dir? (π ≈ 3.14)",
        "options": [
          "113.04",
          "28.26",
          "37.68",
          "56.52"
        ],
        "answer": "113.04",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Bir eşkenar üçgenin bir kenarının uzunluğu 10 cm ise, bu üçgenin çevresi kaç cm'dir?",
        "options": [
          "30",
          "20",
          "40",
          "25"
        ],
        "answer": "30",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Bir dikdörtgenin uzun kenarı kısa kenarının iki katı ve çevresi 36 cm ise, kısa kenar uzunluğu kaç cm'dir?",
        "options": [
          "4",
          "6",
          "8",
          "10"
        ],
        "answer": "6",
        "image": ""
      },
      {
        "section": "Mathematics",
        "question": "Aşağıdaki grafikte verilen fonksiyonun hangi özelliği doğrudur?",
        "options": [
          "Simetriktir",
          "Asimetriktir",
          "Paraboliktir",
          "Düz bir çizgidir"
        ],
        "answer": "Paraboliktir",
        "image": "import matplotlib.pyplot as plt\\nimport numpy as np\\nx = np.linspace(-10, 10, 400)\\ny = x**2 - 4\\nplt.plot(x, y)\\nplt.title('Graph of y = x^2 - 4')\\nplt.xlabel('x')\\nplt.ylabel('y')\\nplt.axhline(0, color='black',linewidth=0.5)\\nplt.axvline(0, color='black',linewidth=0.5)\\nplt.grid(color = 'gray', linestyle = '--', linewidth = 0.5)\\nplt.show()",
        "imagePath": "output2.png"
      },
      {
        "section": "Mathematics",
        "question": "a ve b pozitif tam sayıları arasında a = EBOB(2012, b) bağıntısı vardır.\n\nBuna göre,\n\nI. a tek sayı ise b çift sayıdır.\nII. a çift sayı ise b de çift sayıdır.\nIII. b çift sayı ise a da çift sayıdır.\n\nifadelerinden hangileri doğrudur?",
        "options": [
            "Yalnız I",
            "Yalnız III",
            "I ve II",
            "II ve III",
            "I, II ve III"
        ],
        "answer": "II ve III"
      },
      {
        "section": "Mathematics",
        "question": "Bir mandırada bulunan 130 litre süt, peynir yapmak için kullanıldığında kalan süt ve üretilen peynir miktarları arasındaki doğrusal bağlantının grafiği aşağıdaki gibi olmaktadır.\n\nBuna göre, bu mandırada 10 kg peynir üretildiğinde kalan süt miktarı kaç litredir?",
        "options": [
            "50",
            "60",
            "65",
            "75",
            "80"
        ],
        "answer": "60",
        "image":  "import matplotlib.pyplot as plt\\nimport numpy as np\\n\\n# Data points for the graph\\ncheese_produced = [0, 15]\\nmilk_remaining = [130, 25]\\n\\n# Plotting the relationship between cheese produced and milk remaining\\nplt.figure(figsize=(6, 6))\\nplt.plot(cheese_produced, milk_remaining, marker='o', color='black')\\nplt.plot([15, 15], [0, 25], color='gray', linestyle=':', linewidth=0.8)  # Vertical dashed line\\nplt.plot([0, 15], [25, 25], color='gray', linestyle=':', linewidth=0.8)  # Horizontal dashed line\\n\\n# Adjusting axis limits and adding arrows\\nplt.xlim(-5, 20)\\nplt.ylim(0, 140)\\nplt.xlabel('üretilen peynir (kg)')\\nplt.ylabel('kalan süt (litre)')\\nplt.title('')\\n\\n# Adding arrow styles to x and y axes\\nplt.gca().spines['bottom'].set_position(('data', 0))\\nplt.gca().spines['left'].set_position(('data', 0))\\nplt.gca().spines['right'].set_color('none')\\nplt.gca().spines['top'].set_color('none')\\nplt.annotate('', xy=(18, 0), xytext=(0, 0), arrowprops=dict(arrowstyle='->'))\\nplt.annotate('', xy=(0, 140), xytext=(0, 0), arrowprops=dict(arrowstyle='->'))\\n\\n# Custom y-ticks and x-ticks\\nplt.xticks([15], ['15'])\\nplt.yticks([25, 130], ['25', '130'])\\n\\n# Displaying the plot\\nplt.show()",
        "imagePath": "exam_image_milk_cheese_graph.png"
      },
      {
        "section": "Science",
        "question": "Aşağıdaki grafik, bir maddenin ısıtılması sırasında sıcaklık değişimini göstermektedir. Buna göre, hangi zaman aralığında madde sadece sıvı haldedir?",
        "options": [
          "A ve B arasında",
          "B ve C arasında",
          "C ve D arasında",
          "D ve E arasında"
        ],
        "answer": "D ve E arasında",
        "image": "import matplotlib.pyplot as plt\\nimport numpy as np\\ntime = ['A', 'B', 'C', 'D', 'E']\\ntemp = [20, 20, 80, 80, 100]\\nplt.plot(time, temp, marker='o')\\nplt.title('Sıcaklık-Zaman Grafiği')\\nplt.xlabel('Zaman')\\nplt.ylabel('Sıcaklık (°C)')\\nplt.grid(True)\\nplt.show()",
        "imagePath": "graph-out.png"
      },
      {
        "section": "Science",
        "question": "Aşağıdaki hangi seçenek bir hücre zarının seçici geçirgenlik özelliğini ifade eder?",
        "options": [
          "Yalnızca suyun geçişine izin verir.",
          "Bazı maddelerin geçişini sınırlar.",
          "Hücreyi destekler ve korur.",
          "Hücre içindeki organelleri düzenler."
        ],
        "answer": "Bazı maddelerin geçişini sınırlar"
      },
      {
        "section": "Science",
        "question": "Bir insanın kas hücresi ile sinir hücresi arasında aşağıdaki hangi özellik bakımından farklılık olması beklenmez?",
        "options": [
          "Hücre zarındaki protein dağılımı",
          "Sitoplazma içindeki organel yoğunluğu",
          "Kromozom sayısı",
          "Ürettikleri enzim türleri"
        ],
        "answer": "Kromozom sayısı"
      },
      {
        "section": "Science",
        "question": "Aşağıdaki grafik, bir enzim reaksiyonunun sıcaklık ile değişimini göstermektedir. Grafiğe göre, enzim aktivitesinin maksimum olduğu sıcaklık aralığı nedir?",
        "options": [
          "10-20°C",
          "30-40°C",
          "50-60°C",
          "70-80°C"
        ],
        "answer": "30-40°C",
        "image": "import matplotlib.pyplot as plt; import numpy as np; x = np.linspace(0, 100, 100); y = -0.01*(x-35)**2 + 10; plt.plot(x, y); plt.xlabel('Sıcaklık (°C)'); plt.ylabel('Enzim Aktivitesi'); plt.title('Enzim Aktivitesi ve Sıcaklık'); plt.show()",
        "imagePath": "exam_image_e497577a-5a11-4f4f-86f0-3120b711c4e0.png"
      },
      {
        "section": "Science",
        "question": "Bir hücredeki DNA replikasyonu sırasında, aşağıdaki olaylardan hangisi gerçekleşmez?",
        "options": [
          "DNA polimerazın yeni nükleotidleri eklemesi",
          "Helikazın DNA çift sarmalını açması",
          "Ribozomların protein sentezi yapması",
          "Primazın RNA primeri sentezlemesi"
        ],
        "answer": "Ribozomların protein sentezi yapması",
        "image": null
      },
      {
        "section": "Science",
        "question": "Aşağıdaki deney düzeneği, bir gazın basınç ve sıcaklık değişimini göstermektedir. Deney sonucunda, gazın basıncı sabit kalırken sıcaklık artarsa, gazın hacmi nasıl değişir?",
        "options": [
          "Artar",
          "Azalır",
          "Değişmez",
          "Önce artar sonra azalır"
        ],
        "answer": "Artar",
        "image": "import matplotlib.pyplot as plt; plt.plot([1, 2, 3], [1, 2, 3], marker='o'); plt.xlabel('Sıcaklık'); plt.ylabel('Hacim'); plt.title('Gazın Hacim ve Sıcaklık İlişkisi'); plt.show()",
        "imagePath": "exam_image_966bc3d1-25ff-46d5-9c17-b1d03aca2ae1.png"
      },
      {
        "section": "Science",
        "question": "Bir kimyasal reaksiyonun hızını etkileyen faktörlerden hangisi, reaksiyonun aktivasyon enerjisini doğrudan etkiler?",
        "options": [
          "Katalizör kullanımı",
          "Reaktantların konsantrasyonu",
          "Sıcaklık",
          "Basınç"
        ],
        "answer": "Katalizör kullanımı",
        "image": null
      },
      {
        "section": "Science",
        "question": "Bir elektrik devresinde, dirençlerin paralel bağlanması durumunda toplam direnç nasıl değişir?",
        "options": [
          "Artar",
          "Azalır",
          "Değişmez",
          "Önce artar sonra azalır"
        ],
        "answer": "Azalır",
        "image": null
      },
      {
        "section": "Science",
        "question": "Aşağıdaki grafik, bir maddenin faz değişimlerini göstermektedir. Grafiğe göre, maddenin erime noktası hangi sıcaklıkta gerçekleşmektedir?",
        "options": [
          "0°C",
          "50°C",
          "100°C",
          "150°C"
        ],
        "answer": "50°C",
        "image": "import matplotlib.pyplot as plt; x = [0, 50, 100, 150]; y = [0, 0, 100, 100]; plt.plot(x, y, marker='o'); plt.xlabel('Sıcaklık (°C)'); plt.ylabel('Enerji'); plt.title('Faz Değişim Grafiği'); plt.show()",
        "imagePath": "exam_image_79651211-237b-44e4-a244-1777ed698135.png"
      },
      {
        "section": "Science",
        "question": "Fotosentez sürecinde, ışık enerjisi hangi molekül tarafından emilir?",
        "options": [
          "Klorofil",
          "Karotenoid",
          "Sitokrom",
          "NADP+"
        ],
        "answer": "Klorofil",
        "image": null
      },
      {
        "section": "Science",
        "question": "Bir atomun elektron diziliminde, en dış enerji seviyesindeki elektron sayısı neyi belirler?",
        "options": [
          "Atomun kimyasal özelliklerini",
          "Atomun kütlesini",
          "Atomun çekirdek yükünü",
          "Atomun izotop numarasını"
        ],
        "answer": "Atomun kimyasal özelliklerini",
        "image": null
      },
      {
        "section": "Science",
        "question": "Bir maddenin yoğunluğu, aşağıdaki hangi iki fiziksel büyüklüğün oranı ile ifade edilir?",
        "options": [
          "Kütle ve hacim",
          "Kütle ve sıcaklık",
          "Hacim ve basınç",
          "Basınç ve sıcaklık"
        ],
        "answer": "Kütle ve hacim",
        "image": null
      },
      {
        "section": "Science",
        "question": "Aşağıdaki deney düzeneği, bir sıvının kaynama noktasını ölçmek için kullanılmaktadır. Deneyde, sıvının kaynama noktasını etkileyen faktörlerden biri nedir?",
        "options": [
          "Sıvının saflığı",
          "Sıvının rengi",
          "Sıvının viskozitesi",
          "Sıvının yoğunluğu"
        ],
        "answer": "Sıvının saflığı",
        "image": null
      }      
    ]
  },
  {
    examId : 3 , 
    titleId: 1,
    "questions": [
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede altı çizili sözle anlatılmak istenen nedir? 'Bazı insanlar yapabileceklerinin farkında olmadan, sürekli bir özgüven eksikliği içinde yaşarlar.'",
          "options": [
            "İnsanın kendine güven duyması önemlidir.",
            "Kendini bilmenin bir sınırı vardır.",
            "Kişi kendi yeteneklerini doğru değerlendirmelidir.",
            "Bazı insanlar kendilerini fazla güvenli hisseder.",
            "Özgüven eksikliği başarısızlığa yol açar."
          ],
          "answer": "Kişi kendi yeteneklerini doğru değerlendirmelidir."
        },
        {
          "section": "Turkish",
          "question": "Bir şairin kendini en iyi ifade ettiği alan aşağıdakilerden hangisidir?",
          "options": [
            "Günlük hayatta",
            "Yazılarında",
            "Sözlü anlatımlarında",
            "Resimlerinde",
            "Arkadaş çevresinde"
          ],
          "answer": "Yazılarında"
        },
        {
          "section": "Turkish",
          "question": "2011’in sonuna doğru gösterime giren bu film, geleneksel sinemanın kullandığı tekniklere bağlı kalmadan, bir hayatta kalma savaşımını insanda yoğunlaşarak anlatıyor.\n\nBu cümleden söz konusu filmle ilgili aşağıdakilerin hangisi çıkarılabilir?",
          "options": [
              "Belirli bir izleyici kitlesine seslenmek amaçlanmıştır.",
              "Yeni çekim yöntemlerine başvurulmuştur.",
              "Bugüne değin beyaz perdeye taşınmamış bir sorun işlenmiştir.",
              "Oyuncuların gösterdiği başarıyla çok boyutlu bir yapı kazanmıştır."
          ],
          "answer": "Yeni çekim yöntemlerine başvurulmuştur."
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede geçen altı çizili kelimenin cümleye kattığı anlam nedir? \"Bu eser, yazarın en derin ve karmaşık duygularını <strong>ustalıkla</strong> ifade ettiği bir başyapıttır.\"",
          "options": [
            "Sanatsal",
            "Yüzeysel",
            "Duygusal",
            "Mekanik"
          ],
          "answer": "Sanatsal",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki paragrafta geçen \"gizli\" kelimesi hangi anlamda kullanılmıştır? \"Yazar, romanında karakterlerin iç dünyalarını gizli bir şekilde okuyucuya sunar.\"",
          "options": [
            "Saklı",
            "Belirsiz",
            "Açık",
            "Görünür"
          ],
          "answer": "Saklı",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümledeki anlatım bozukluğunu bulunuz: \"Kitap, hem tarihi olayları hem de karakterlerin psikolojisini başarılı bir şekilde anlatmaktadır.\"",
          "options": [
            "Tarihi olaylar",
            "Karakterlerin psikolojisi",
            "Başarılı anlatım",
            "Anlatım bozukluğu yok"
          ],
          "answer": "Anlatım bozukluğu yok",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede altı çizili kelimenin hangi anlamda kullanıldığını belirleyiniz: \"Yazar, romanında <strong>betimleme</strong> sanatını ustalıkla kullanmıştır.\"",
          "options": [
            "Tasvir",
            "Eleştiri",
            "Öyküleme",
            "Açıklama"
          ],
          "answer": "Tasvir",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki metinde geçen \"ironi\" kelimesinin anlamını belirleyiniz: \"Yazar, karakterin trajik durumunu ironi yoluyla okuyucuya aktarmıştır.\"",
          "options": [
            "Alay",
            "Ciddiyet",
            "Üzüntü",
            "Sevinç"
          ],
          "answer": "Alay",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede geçen \"çelişki\" kelimesinin cümleye kattığı anlam nedir? \"Romanın sonunda karakterin yaşadığı çelişki, okuyucuda derin bir etki bırakır.\"",
          "options": [
            "Tutarsızlık",
            "Uyum",
            "Kararlılık",
            "Netlik"
          ],
          "answer": "Tutarsızlık",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede geçen \"belirsizlik\" kelimesinin hangi anlamda kullanıldığını belirleyiniz: \"Yazar, hikayenin sonunu belirsizlik içinde bırakmıştır.\"",
          "options": [
            "Kesinlik",
            "Muğlaklık",
            "Açıklık",
            "Netlik"
          ],
          "answer": "Muğlaklık",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede geçen \"tezat\" kelimesinin cümleye kattığı anlam nedir? \"Yazar, karakterlerin iç dünyasındaki tezatları ustalıkla işler.\"",
          "options": [
            "Uyum",
            "Zıtlık",
            "Benzerlik",
            "Tutarlılık"
          ],
          "answer": "Zıtlık",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede geçen \"vurgulamak\" kelimesinin hangi anlamda kullanıldığını belirleyiniz: \"Yazar, karakterin duygularını vurgulamak için çeşitli edebi teknikler kullanmıştır.\"",
          "options": [
            "Öne çıkarmak",
            "Gizlemek",
            "Unutturmak",
            "Zayıflatmak"
          ],
          "answer": "Öne çıkarmak",
          "image": ""
        },
        {
          "section": "Turkish",
          "question": "Aşağıdaki cümlede geçen \"paradoks\" kelimesinin cümleye kattığı anlam nedir? \"Yazar, hikayede paradoksal bir durum yaratmıştır.\"",
          "options": [
            "Çelişki",
            "Uyumluluk",
            "Açıklık",
            "Basitlik"
          ],
          "answer": "Çelişki",
          "image": ""
        },
        {
          "section": "Social Sciences",
          "question": "Osmanlı Devleti'nin Rumeli'ye geçtikten sonra uyguladığı iskân politikasının amacı neydi?",
          "options": [
            "Anadolu'yu korumak",
            "Rumeli'yi Türkleştirmek",
            "Avrupa ile ticareti artırmak",
            "Güney sınırlarını güvenceye almak",
            "Doğu seferlerine destek sağlamak"
          ],
          "answer": "Rumeli'yi Türkleştirmek"
        },
        {
          "section": "SocialSciences",
          "question": "Osmanlı İmparatorluğu'nun yükselme döneminde, coğrafi keşiflerin etkisiyle Avrupa'da ortaya çıkan ekonomik değişiklikler nelerdir?",
          "options": [
            "Feodal sistemin güçlenmesi",
            "Ticaret yollarının değişmesi",
            "Sanayi Devrimi'nin başlaması",
            "Köle ticaretinin sona ermesi"
          ],
          "answer": "Ticaret yollarının değişmesi",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki haritada gösterilen bölgelerden hangisi, 19. yüzyılda sanayi devriminin en yoğun yaşandığı yerlerden biridir?",
          "options": [
            "Güney Amerika",
            "Batı Avrupa",
            "Orta Asya",
            "Kuzey Afrika"
          ],
          "answer": "Batı Avrupa",
          "image": "import matplotlib.pyplot as plt; plt.figure(figsize=(5,5)); plt.plot([0,1],[0,1],'k-'); plt.text(0.5,0.5,'Batı Avrupa',fontsize=12,ha='center'); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_f61279a1-11ad-4a42-af9c-4a5de55f54cd.png"
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki grafik, 20. yüzyılın başlarında dünya nüfus artışını göstermektedir. Bu dönemde nüfus artışının temel nedenlerinden biri nedir?",
          "options": [
            "Tarımda makineleşme",
            "Savaşların azalması",
            "Tıp alanındaki gelişmeler",
            "Sanayi üretiminin düşmesi"
          ],
          "answer": "Tıp alanındaki gelişmeler",
          "image": "import matplotlib.pyplot as plt; plt.plot([1900,1950,2000],[1.6,2.5,6.1],'o-'); plt.title('Dünya Nüfus Artışı'); plt.xlabel('Yıl'); plt.ylabel('Milyar'); plt.show()",
          "imagePath": "exam_image_b783f732-060f-4bf1-a485-5aa91e4157e0.png"
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki tarih şeridi, önemli tarihi olayları göstermektedir. Bu olaylardan hangisi, Avrupa'da feodalizmin zayıflamasına katkıda bulunmuştur?",
          "options": [
            "Magna Carta'nın imzalanması",
            "Rönesans'ın başlaması",
            "Amerika'nın keşfi",
            "Sanayi Devrimi"
          ],
          "answer": "Rönesans'ın başlaması",
          "image": "import matplotlib.pyplot as plt; plt.hlines(1,1200,1900); plt.text(1215,1,'Magna Carta',va='bottom'); plt.text(1450,1,'Rönesans',va='bottom'); plt.text(1492,1,'Amerika',va='bottom'); plt.text(1760,1,'Sanayi Devrimi',va='bottom'); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_c5b3102f-7c5e-479a-9263-3b216512e1f4.png"
        },
        {
          "section": "SocialSciences",
          "question": "Soğuk Savaş döneminde, iki süper güç arasındaki çatışmanın temel nedenlerinden biri nedir?",
          "options": [
            "Ekonomik rekabet",
            "Dini farklılıklar",
            "Kültürel benzerlikler",
            "Coğrafi yakınlık"
          ],
          "answer": "Ekonomik rekabet",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki haritada gösterilen Akdeniz bölgesinde, tarih boyunca hangi medeniyetler etkili olmuştur?",
          "options": [
            "Maya ve İnka",
            "Roma ve Fenike",
            "Çin ve Japon",
            "Viking ve Slav"
          ],
          "answer": "Roma ve Fenike",
          "image": "import matplotlib.pyplot as plt; plt.figure(figsize=(5,5)); plt.plot([0,1],[0,1],'k-'); plt.text(0.5,0.5,'Akdeniz Bölgesi',fontsize=12,ha='center'); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_6694c970-5cff-484d-b45d-d77400204538.png"
        },
        {
          "section": "SocialSciences",
          "question": "İkinci Dünya Savaşı sonrası kurulan Birleşmiş Milletler'in temel amacı nedir?",
          "options": [
            "Ekonomik işbirliğini artırmak",
            "Kültürel mirası korumak",
            "Uluslararası barışı sağlamak",
            "Teknolojik gelişmeyi hızlandırmak"
          ],
          "answer": "Uluslararası barışı sağlamak",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki tabloda, 20. yüzyılın başlarında bazı ülkelerin sanayi üretimindeki artış oranları verilmiştir. Bu verilere göre hangi ülke sanayi devriminden en fazla etkilenmiştir?",
          "options": [
            "İngiltere",
            "Almanya",
            "Fransa",
            "Rusya"
          ],
          "answer": "Almanya",
          "image": "import matplotlib.pyplot as plt; plt.bar(['İngiltere','Almanya','Fransa','Rusya'],[20,35,25,15]); plt.title('Sanayi Üretim Artış Oranları'); plt.xlabel('Ülkeler'); plt.ylabel('Artış Oranı (%)'); plt.show()",
          "imagePath": "exam_image_56af0e06-436d-433b-884d-d985e4bfbd2a.png"
        },
        {
          "section": "SocialSciences",
          "question": "Osmanlı İmparatorluğu'nun çöküş sürecinde etkili olan iç faktörlerden biri nedir?",
          "options": [
            "Avrupa'nın askeri üstünlüğü",
            "Merkezi otoritenin zayıflaması",
            "Yeni ticaret yollarının keşfi",
            "Kolonicilik hareketleri"
          ],
          "answer": "Merkezi otoritenin zayıflaması",
          "image": ""
        },
        {
          "section": "SocialSciences",
          "question": "Aşağıdaki grafik, 20. yüzyılın ortalarında farklı bölgelerdeki nüfus yoğunluğunu göstermektedir. Hangi bölge, bu dönemde en yüksek nüfus yoğunluğuna sahiptir?",
          "options": [
            "Asya",
            "Afrika",
            "Avrupa",
            "Güney Amerika"
          ],
          "answer": "Asya",
          "image": "import matplotlib.pyplot as plt; plt.bar(['Asya','Afrika','Avrupa','Güney Amerika'],[60,30,40,20]); plt.title('Nüfus Yoğunluğu'); plt.xlabel('Bölgeler'); plt.ylabel('Yoğunluk (milyon/km²)'); plt.show()",
          "imagePath": "exam_image_5d2f7d76-a398-4d33-9982-7b82cea1878f.png"
        },
        {
          "section": "Social Sciences",
          "question": "Coğrafi konumu nedeniyle ticarette önemli bir yer edinmiş olan şehir aşağıdakilerden hangisidir?",
          "options": [
            "İstanbul",
            "Ankara",
            "İzmir",
            "Bursa",
            "Konya"
          ],
          "answer": "İstanbul"
        },
        {
          "section": "Social Sciences",
          "question": "Yukarıdaki topoğrafya haritasında taralı alandaki alüvyal topraklarda horizonların oluşmamasının nedeni aşağıdakilerden hangisidir?",
          "options": [
              "Eğim azaldığı yerlerde oluşması",
              "Mineral ve organik madde bakımından zengin olması",
              "Taban suyunun yüksek olması",
              "Akarsuların getirdiği malzemelerle sürekli yenilenmiş olması"
          ],
          "answer": "Akarsuların getirdiği malzemelerle sürekli yenilenmiş olması",
          "image": "import matplotlib.pyplot as plt\\nimport numpy as np\\n\\n# Creating a simple topographic contour plot\\nx = np.linspace(-5, 5, 100)\\ny = np.linspace(-5, 5, 100)\\nX, Y = np.meshgrid(x, y)\\nZ = np.sin(np.sqrt(X**2 + Y**2))\\n\\nplt.figure(figsize=(6, 6))\\ncp = plt.contour(X, Y, Z, levels=[0.5, 1.0], colors='black')\\nplt.clabel(cp, inline=True, fontsize=8)\\nplt.fill_between([-5, 5], -5, 5, color='gray', alpha=0.3)\\nplt.text(0, -4, 'Deniz', ha='center', fontsize=12)\\nplt.show()",
          "imagePath": "deniz_100_50.png"
        },
        {
          "section": "Mathematics",
          "question": "Bir üçgenin iç açıları toplamı 180 derecedir. Bir üçgenin iki açısı 45 ve 55 derece ise, üçüncü açısı kaç derecedir?",
          "options": [
            "80",
            "90",
            "100",
            "110"
          ],
          "answer": "80",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dikdörtgenin uzun kenarı 12 cm, kısa kenarı 5 cm'dir. Bu dikdörtgenin alanı kaç cm²'dir?",
          "options": [
            "60",
            "70",
            "80",
            "90"
          ],
          "answer": "60",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin yarıçapı 7 cm'dir. Çemberin çevresi kaç cm'dir? (π = 3.14 alınız)",
          "options": [
            "21.98",
            "43.96",
            "50.24",
            "56.52"
          ],
          "answer": "43.96",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dik üçgende, hipotenüs 13 cm ve bir dik kenar 5 cm ise, diğer dik kenar kaç cm'dir?",
          "options": [
            "10",
            "12",
            "8",
            "9"
          ],
          "answer": "12",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir kare ile bir eşkenar üçgenin çevreleri eşittir. Karenin bir kenarı 6 cm ise, eşkenar üçgenin bir kenarı kaç cm'dir?",
          "options": [
            "6",
            "8",
            "9",
            "12"
          ],
          "answer": "8",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir fonksiyon f(x) = 2x + 3 olsun. f(5) kaçtır?",
          "options": [
            "10",
            "11",
            "12",
            "13"
          ],
          "answer": "13",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dikdörtgen prizmanın hacmi 240 cm³ ve taban alanı 30 cm² ise, yüksekliği kaç cm'dir?",
          "options": [
            "6",
            "7",
            "8",
            "9"
          ],
          "answer": "8",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir çemberin çapı 10 cm ise, yarıçapı kaç cm'dir?",
          "options": [
            "4",
            "5",
            "6",
            "7"
          ],
          "answer": "5",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir doğru parçasının uzunluğu 20 cm'dir. Bu doğru parçası 5 eşit parçaya bölünürse, her bir parçanın uzunluğu kaç cm olur?",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "answer": "4",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Bir dik üçgende, bir dik kenar 9 cm ve diğer dik kenar 12 cm ise, hipotenüs kaç cm'dir?",
          "options": [
            "15",
            "16",
            "17",
            "18"
          ],
          "answer": "15",
          "image": ""
        },
        {
          "section": "Mathematics",
          "question": "Eğer f(x) = 3x + 5 ve g(x) = x - 4 fonksiyonları verilirse, (fog)(x) fonksiyonunun değeri nedir?",
          "options": [
            "3x - 7",
            "3x + 1",
            "3x + 11",
            "x - 2",
            "x + 1"
          ],
          "answer": "3x + 1"
        },
        {
          "section": "Mathematics",
          "question": "Aşağıda verilen fonksiyonun grafiği hangi seçenekte doğru olarak verilmiştir?",
          "options": [
              " Grafikte y = x^2 - 4 paraboli pozitif y ekseninde simetriktir.",
              " Grafikte y = x^2 - 4 paraboli negatif y eksenine simetriktir.",
              " Grafikte y = x^2 - 4 paraboli x ekseni üzerinde simetriktir.",
              " Grafikte y = x^2 - 4 doğrusal bir grafik gösterir."
          ],
          "answer": "Option B",
          "image": "import matplotlib.pyplot as plt\\nimport numpy as np\\nx = np.linspace(-10, 10, 400)\\ny = x**2 - 4\\nplt.plot(x, y)\\nplt.title('Graph of y = x^2 - 4')\\nplt.xlabel('x')\\nplt.ylabel('y')\\nplt.axhline(0, color='black',linewidth=0.5)\\nplt.axvline(0, color='black',linewidth=0.5)\\nplt.grid(color = 'gray', linestyle = '--', linewidth = 0.5)\\nplt.show()",
          "imagePath": "exam_image_math_graph.png"
        },
        {
          "section": "Mathematics",
          "question": "Aşağıdaki grafikte, beş kişinin boyları ile ilgili bazı bilgiler verilmiştir. Bu kişilerle ilgili aşağıdakiler bilinmektedir.\n\n- Ayşe ve Kemal aynı boydadır.\n- Bora, Kemal’den 2 cm kısadır.\n- Elif, Mehmet’ten 6 cm uzundur.\n- Mehmet, Ayşe’den 3 cm uzundur.\n\nBuna göre, bu kişilerin boy ortalaması kaç cm’dir?",
          "options": [
              "164",
              "165",
              "166",
              "167"
          ],
          "answer": "167",
          "image": "import matplotlib.pyplot as plt\\nimport numpy as np\\n\\npeople = ['Ayşe', 'Kemal', 'Bora', 'Elif', 'Mehmet']\\nheights = [174, 174, 172, 180, 177]\\nplt.figure(figsize=(6, 4))\\nplt.bar(people, heights, color='gray', width=0.4)\\nplt.axhline(y=174, color='black', linestyle='--', linewidth=0.8)\\nplt.text(-0.5, 174, '174', color='black', fontsize=10, verticalalignment='center')\\nplt.ylabel('Boy (cm)')\\nplt.xlabel('Kişi')\\nplt.gca().set_yticks([174])\\nplt.gca().spines['top'].set_visible(False)\\nplt.gca().spines['right'].set_visible(False)\\nplt.show()",
          "imagePath": "exam_image_height_average_question.png"
        },
        {
          "section": "Science",
          "question": "Bir atomun elektron alma eğilimi ile ilgili aşağıdaki bilgilerden hangisi doğrudur?",
          "options": [
            "Atom yarıçapı arttıkça elektron alma eğilimi artar.",
            "Atom kütlesi arttıkça elektron alma eğilimi azalır.",
            "Atom yarıçapı arttıkça elektron alma eğilimi azalır.",
            "Atom çekirdek yükü arttıkça elektron alma eğilimi artar.",
            "Atom çekirdek yükü arttıkça elektron alma eğilimi azalır."
          ],
          "answer": "Atom yarıçapı arttıkça elektron alma eğilimi azalır."
        },
        {
          "section": "Science",
          "question": "Yukarıdaki grafik hangi fiziksel büyüklükler arasındaki ilişkiyi göstermektedir?",
          "options": [
            "Hız ve Zaman",
            "Kuvvet ve Mesafe",
            "Basınç ve Hacim",
            "Sıcaklık ve Enerji",
            "Akım ve Gerilim"
          ],
          "answer": "Hız ve Zaman",
          "image": "import matplotlib.pyplot as plt\\nimport numpy as np\\ntime = np.linspace(0, 10, 100)\\nspeed = 3 * time\\nplt.plot(time, speed)\\nplt.title('Speed vs. Time')\\nplt.xlabel('Time (s)')\\nplt.ylabel('Speed (m/s)')\\nplt.grid(True)\\nplt.show()",
          "imagePath": "exam_image_physics_graph.png"
        },
        {
          "section": "Science",
          "question": "Aşağıda, arı bir katının ısıtılmasıyla ilgili sıcaklık-zaman grafiği verilmiştir.\n\nBuna göre, aşağıdaki ifadelerden hangisi yanlıştır?",
          "options": [
              "a, katının ayırt edici bir özelliğidir.",
              "b, katının kütlesiyle değişir.",
              "b-c aralığında maddenin katı ve sıvı hâlleri birlikte bulunur.",
              "b anından önce madde katı hâldedir.",
              "d anında madde tamamen sıvı hâldedir."
          ],
          "answer": "b, katının kütlesiyle değişir.",
          "image": "import matplotlib.pyplot as plt\\nimport numpy as np\\n\\n# Temperature-time data points\\ntime = ['a', 'b', 'c', 'd']\\ntemperatures = [0, 20, 20, 80]\\nplt.figure(figsize=(6, 4))\\nplt.plot(time, temperatures, marker='o', linestyle='-', color='black')\\nplt.xlabel('Zaman')\\nplt.ylabel('Sıcaklık (°C)')\\nplt.title('Sıcaklık-Zaman Grafiği')\\nplt.axhline(20, color='gray', linestyle='--', linewidth=0.8)\\nplt.show()",
          "imagePath": "exam_image_temperature_time_graph.png"
        },
        {
          "section": "Science",
          "question": "Aşağıdaki grafikte bir enzim reaksiyonunun sıcaklıkla değişimi gösterilmektedir. Grafiğe göre, enzimin optimum sıcaklığı nedir?",
          "options": [
            "20°C",
            "37°C",
            "50°C",
            "60°C"
          ],
          "answer": "37°C",
          "image": "import matplotlib.pyplot as plt; import numpy as np; x = np.array([10, 20, 30, 40, 50, 60, 70]); y = np.array([10, 20, 35, 50, 35, 20, 10]); plt.plot(x, y); plt.xlabel('Sıcaklık (°C)'); plt.ylabel('Reaksiyon Hızı'); plt.title('Enzim Aktivitesi'); plt.show()",
          "imagePath": "exam_image_6b709ca8-c12f-4a28-ae04-304bbd277c6b.png"
        },
        {
          "section": "Science",
          "question": "Bir hücredeki mitokondri sayısının artması hangi durumla ilişkilidir?",
          "options": [
            "Enerji ihtiyacının artması",
            "Protein sentezinin azalması",
            "DNA replikasyonunun durması",
            "Fotosentez hızının artması"
          ],
          "answer": "Enerji ihtiyacının artması",
          "image": null
        },
        {
          "section": "Science",
          "question": "Aşağıdaki deney düzeneğinde, bir metal çubuğun elektriksel direnci sıcaklıkla nasıl değişir?",
          "options": [
            "Sıcaklık arttıkça direnç azalır",
            "Sıcaklık arttıkça direnç artar",
            "Sıcaklık arttıkça direnç değişmez",
            "Sıcaklık arttıkça direnç önce artar sonra azalır"
          ],
          "answer": "Sıcaklık arttıkça direnç artar",
          "image": "import matplotlib.pyplot as plt; x = [0, 20, 40, 60, 80, 100]; y = [10, 12, 15, 19, 24, 30]; plt.plot(x, y); plt.xlabel('Sıcaklık (°C)'); plt.ylabel('Direnç (Ohm)'); plt.title('Metal Çubuğun Direnci'); plt.show()",
          "imagePath": "exam_image_2373f923-4f83-4412-914b-a9d796f8892c.png"
        },
        {
          "section": "Science",
          "question": "Bir kimyasal tepkimede, tepkime hızını artırmak için hangi yöntem kullanılabilir?",
          "options": [
            "Tepkime sıcaklığını düşürmek",
            "Katalizör eklemek",
            "Ürünlerin konsantrasyonunu artırmak",
            "Basıncı azaltmak"
          ],
          "answer": "Katalizör eklemek",
          "image": null
        },
        {
          "section": "Science",
          "question": "Aşağıdaki DNA replikasyon sürecini gösteren diyagramda, hangi enzim DNA'nın iki ipliğini açar?",
          "options": [
            "DNA polimeraz",
            "Helikaz",
            "Ligaz",
            "Primaz"
          ],
          "answer": "Helikaz",
          "image": "import matplotlib.pyplot as plt; plt.figure(figsize=(6,4)); plt.text(0.5, 0.8, 'DNA', fontsize=12, ha='center'); plt.text(0.5, 0.6, 'Helikaz', fontsize=12, ha='center', color='red'); plt.arrow(0.5, 0.7, 0, -0.1, head_width=0.05, head_length=0.05, fc='red', ec='red'); plt.xlim(0, 1); plt.ylim(0, 1); plt.axis('off'); plt.show()",
          "imagePath": "exam_image_0dbd3a7b-70f7-4d7e-b023-6b1814cdd7fa.png"
        },
        {
          "section": "Science",
          "question": "Fotosentez sürecinde, ışık enerjisi hangi molekül tarafından emilir?",
          "options": [
            "Klorofil",
            "ATP",
            "NADPH",
            "Glukoz"
          ],
          "answer": "Klorofil",
          "image": null
        },
        {
          "section": "Science",
          "question": "Bir atomun elektron diziliminde, en dıştaki enerji seviyesinde kaç elektron bulunursa atom kararlı hale gelir?",
          "options": [
            "2",
            "4",
            "6",
            "8"
          ],
          "answer": "8",
          "image": null
        },
        {
          "section": "Science",
          "question": "Aşağıdaki grafik, bir maddenin hal değişimini göstermektedir. Hangi noktada madde tamamen gaz haline geçmiştir?",
          "options": [
            "A",
            "B",
            "C",
            "D"
          ],
          "answer": "D",
          "image": "import matplotlib.pyplot as plt; x = ['A', 'B', 'C', 'D']; y = [0, 25, 50, 100]; plt.plot(x, y, marker='o'); plt.xlabel('Nokta'); plt.ylabel('Sıcaklık (°C)'); plt.title('Hal Değişimi'); plt.show()",
          "imagePath": "exam_image_b7d9ce3a-02de-45c5-945a-44fc8ed228f8.png"
        },
        {
          "section": "Science",
          "question": "Bir elektrik devresinde, akımın yönü hangi parçanın işlevine bağlı olarak değişir?",
          "options": [
            "Direnç",
            "Kondansatör",
            "Diyot",
            "Transformatör"
          ],
          "answer": "Diyot",
          "image": null
        },
        {
          "section": "Science",
          "question": "Aşağıdaki deney düzeneğinde, bir sıvının kaynama noktası nasıl belirlenir?",
          "options": [
            "Sıvının buharlaşma hızını ölçerek",
            "Sıvının sıcaklığını sabit tutarak",
            "Sıvının sıcaklığını kaynama başlayana kadar artırarak",
            "Sıvının hacmini ölçerek"
          ],
          "answer": "Sıvının sıcaklığını kaynama başlayana kadar artırarak",
          "image": "import matplotlib.pyplot as plt; plt.figure(figsize=(6,4)); plt.plot([0, 1, 2, 3, 4], [20, 40, 60, 80, 100], marker='o'); plt.xlabel('Zaman (dakika)'); plt.ylabel('Sıcaklık (°C)'); plt.title('Kaynama Noktası Deneyi'); plt.axhline(y=100, color='r', linestyle='--'); plt.show()",
          "imagePath": "exam_image_4c4c28c6-3b39-49fe-aac3-e1c5a8c3d856.png"
        }
      ]
    },
    {
      examId : 4 ,
      titleId : 1 ,
      "questions": 
      [
      {
      "section": "Turkish",
      "question": "Aşağıdaki cümlede altı çizili kelimenin cümleye kattığı anlam nedir? 'Bu kitap, hayatımda okuduğum en etkileyici eserlerden biri.'",
      "options": [
        "Öznel bir değerlendirme",
        "Nesnel bir bilgi",
        "Genel bir kanı",
        "Kesin bir yargı"
      ],
      "answer": "Öznel bir değerlendirme",
      "image": ""
      },
      {
      "section": "Turkish",
      "question": "Aşağıdaki paragrafta anlatılmak istenen temel düşünce nedir? 'Doğa, insana huzur veren bir öğretmendir. Onun sessizliği, insanın iç sesini duymasına olanak tanır. Doğanın kucağında geçirilen zaman, ruhun dinginliğe kavuşmasını sağlar.'",
      "options": [
        "Doğa, insanın iç huzurunu bulmasına yardımcı olur.",
        "Doğa, sessizliği ile insanı rahatsız eder.",
        "Doğa, insanı yalnızlığa iter.",
        "Doğa, insanın fiziksel sağlığını iyileştirir."
      ],
      "answer": "Doğa, insanın iç huzurunu bulmasına yardımcı olur.",
      "image": ""
    },
    {
      "section": "Turkish",
      "question": "Aşağıdaki cümlede geçen 'ancak' bağlacının cümleye kattığı anlam nedir? 'Ona defalarca söyledim, ancak beni dinlemedi.'",
      "options": [
        "Karşıtlık",
        "Sebep-sonuç",
        "Amaç-sonuç",
        "Koşul"
      ],
      "answer": "Karşıtlık",
      "image": ""
    },
    {
      "section": "Turkish",
      "question": "Aşağıdaki dizelerde geçen 'zaman' kavramı hangi anlamda kullanılmıştır? 'Zaman akar, biz dururuz; zaman geçer, biz bekleriz.'",
      "options": [
        "Fiziksel zaman",
        "Psikolojik zaman",
        "Tarihsel zaman",
        "Mekanik zaman"
      ],
      "answer": "Psikolojik zaman",
      "image": ""
    },
    {
      "section": "Turkish",
      "question": "Aşağıdaki cümledeki anlatım bozukluğunu gideren seçenek hangisidir? 'Kitapları okuduktan sonra kütüphaneye geri koymayı unutmayınız.'",
      "options": [
        "Kitapları okuduktan sonra kütüphaneye koymayı unutmayınız.",
        "Kitapları okuduktan sonra kütüphaneye geri bırakmayı unutmayınız.",
        "Kitapları okuduktan sonra kütüphaneye yerleştirmeyi unutmayınız.",
        "Kitapları okuduktan sonra kütüphaneye bırakmayı unutmayınız."
      ],
      "answer": "Kitapları okuduktan sonra kütüphaneye bırakmayı unutmayınız.",
      "image": ""
    },
    {
      "section": "Turkish",
      "question": "Aşağıdaki cümlede geçen 'yine de' ifadesinin işlevi nedir? 'Hava çok soğuktu, yine de dışarı çıktık.'",
      "options": [
        "Koşul belirtme",
        "Karşıtlık belirtme",
        "Amaç belirtme",
        "Sebep belirtme"
      ],
      "answer": "Karşıtlık belirtme",
      "image": ""
    },
    {
      "section": "Turkish",
      "question": "Aşağıdaki metinde altı çizili kelimenin cümleye kattığı anlam nedir? 'Bu şehirde yaşamak, insanın ruhunu besleyen bir deneyimdir.'",
      "options": [
        "Mecazi anlam",
        "Gerçek anlam",
        "Yan anlam",
        "Terim anlam"
      ],
      "answer": "Mecazi anlam",
      "image": ""
    },
    {
      "section": "Turkish",
      "question": "Aşağıdaki cümledeki anlatım bozukluğunu gideren seçenek hangisidir? 'O kadar çok çalıştı ki, sonunda başarılı oldu.'",
      "options": [
        "Çok çalıştı ve sonunda başarılı oldu.",
        "O kadar çalıştı ki, sonunda başarılı oldu.",
        "Çok çalıştı, sonunda başarılı oldu.",
        "Çalıştı ve sonunda başarılı oldu."
      ],
      "answer": "O kadar çalıştı ki, sonunda başarılı oldu.",
      "image": ""
    },
    {
      "section": "Turkish",
      "question": "Aşağıdaki paragrafta hangi anlatım biçimi kullanılmıştır? 'Bir sabah uyandığımda, penceremden içeri süzülen güneş ışıklarıyla odam aydınlanmıştı. Kuşların cıvıltısı, yeni bir günün habercisiydi.'",
      "options": [
        "Betimleyici anlatım",
        "Öyküleyici anlatım",
        "Açıklayıcı anlatım",
        "Tartışmacı anlatım"
      ],
      "answer": "Betimleyici anlatım",
      "image": ""
    },
    {
      "section": "Turkish",
      "question": "Aşağıdaki cümlede geçen 'belki' kelimesinin cümleye kattığı anlam nedir? 'Belki de bu işte bir yanlışlık vardır.'",
      "options": [
        "Kesinlik",
        "Olasılık",
        "Şüphe",
        "Kararlılık"
      ],
      "answer": "Olasılık",
      "image": ""
    },
    {
      "section": "SocialSciences",
      "question": "Osmanlı İmparatorluğu'nun yükselme döneminde, ekonomik ve askeri gücünü artırmasında etkili olan faktörlerden biri aşağıdakilerden hangisidir?",
      "options": [
        "Deniz ticaret yollarının kontrolü",
        "Sanayi devrimi",
        "Feodal sistemin çöküşü",
        "Kolonilerin kurulması"
      ],
      "answer": "Deniz ticaret yollarının kontrolü",
      "image": null
    },
    {
      "section": "SocialSciences",
      "question": "Aşağıdaki haritada gösterilen bölgelerden hangisi, 19. yüzyılda sanayi devriminin etkisiyle hızlı bir şekilde sanayileşmiştir?",
      "options": [
        "İngiltere",
        "İtalya",
        "İspanya",
        "Rusya"
      ],
      "answer": "İngiltere",
      "image": "import matplotlib.pyplot as plt; plt.imshow([[0, 1], [1, 0]], cmap='gray'); plt.title('Sanayi Devrimi Haritası'); plt.show()",
      "imagePath": "exam_image_aebc4df0-da4b-4bb4-9103-cfcb9863d9a0.png"
    },
    {
      "section": "SocialSciences",
      "question": "Aşağıdaki grafik, 20. yüzyılın başlarında farklı ülkelerdeki nüfus artış oranlarını göstermektedir. Hangi ülke en yüksek nüfus artış oranına sahiptir?",
      "options": [
        "Almanya",
        "Fransa",
        "Rusya",
        "İngiltere"
      ],
      "answer": "Rusya",
      "image": "import matplotlib.pyplot as plt; plt.bar(['Almanya', 'Fransa', 'Rusya', 'İngiltere'], [1.2, 1.1, 1.5, 1.3]); plt.title('Nüfus Artış Oranları'); plt.show()",
      "imagePath": "exam_image_b76a3c56-6e66-4b14-a2db-3e4a7ac74a02.png"
    },
    {
      "section": "SocialSciences",
      "question": "Aşağıdaki zaman çizelgesinde, Orta Çağ Avrupa'sında gerçekleşen önemli olaylar verilmiştir. Hangi olay, Avrupa'da feodal sistemin güçlenmesine doğrudan katkıda bulunmuştur?",
      "options": [
        "Haçlı Seferleri",
        "Rönesans",
        "Reform Hareketleri",
        "Coğrafi Keşifler"
      ],
      "answer": "Haçlı Seferleri",
      "image": "import matplotlib.pyplot as plt; plt.plot([1000, 1200, 1400, 1600], [1, 2, 3, 4], marker='o'); plt.title('Orta Çağ Avrupa Zaman Çizelgesi'); plt.show()",
      "imagePath": "exam_image_f22acc9e-299a-4619-89c4-7be454f052d7.png"
    },
    {
      "section": "SocialSciences",
      "question": "Aşağıdaki harita, 18. yüzyılda Avrupa'da meydana gelen önemli siyasi değişiklikleri göstermektedir. Bu değişikliklerden hangisi, Fransız Devrimi'nin doğrudan bir sonucu olarak gerçekleşmiştir?",
      "options": [
        "İngiltere'nin sömürge genişlemesi",
        "Almanya'nın birleşmesi",
        "Fransa'da monarşinin sona ermesi",
        "Rusya'nın genişlemesi"
      ],
      "answer": "Fransa'da monarşinin sona ermesi",
      "image": "import matplotlib.pyplot as plt; plt.imshow([[1, 0], [0, 1]], cmap='gray'); plt.title('18. Yüzyıl Avrupa Haritası'); plt.show()",
      "imagePath": "exam_image_6040caa8-1bf0-4de9-827b-62cf79cc3dfe.png"
    },
    {
      "section": "SocialSciences",
      "question": "Coğrafi keşifler sonucunda, Amerika kıtasında kurulan ilk kalıcı İngiliz kolonisi aşağıdakilerden hangisidir?",
      "options": [
        "Jamestown",
        "Plymouth",
        "Roanoke",
        "New Amsterdam"
      ],
      "answer": "Jamestown",
      "image": null
    },
    {
      "section": "SocialSciences",
      "question": "Sanayi Devrimi'nin Avrupa'da sosyal yapıyı nasıl etkilediği konusunda aşağıdaki ifadelerden hangisi doğrudur?",
      "options": [
        "Kırsal nüfusun artması",
        "Kentleşmenin hızlanması",
        "Zanaatkarların sayısının artması",
        "Tarımın önem kazanması"
      ],
      "answer": "Kentleşmenin hızlanması",
      "image": null
    },
    {
      "section": "SocialSciences",
      "question": "Osmanlı İmparatorluğu'nun çöküş sürecinde, imparatorluğun toprak kayıplarının en fazla yaşandığı dönem aşağıdakilerden hangisidir?",
      "options": [
        "17. yüzyıl",
        "18. yüzyıl",
        "19. yüzyıl",
        "20. yüzyıl"
      ],
      "answer": "19. yüzyıl",
      "image": null
    },
    {
      "section": "SocialSciences",
      "question": "Aşağıdaki ülkelerden hangisi, 20. yüzyılın başlarında Balkan Savaşları'nda Osmanlı İmparatorluğu'na karşı savaşan devletlerden biri değildir?",
      "options": [
        "Bulgaristan",
        "Yunanistan",
        "Sırbistan",
        "İtalya"
      ],
      "answer": "İtalya",
      "image": null
    },
    {
      "section": "SocialSciences",
      "question": "Aşağıdaki grafik, 19. yüzyılın sonlarında Avrupa'da gerçekleşen sanayi üretim artışını göstermektedir. Hangi ülke bu dönemde sanayi üretiminde en hızlı artışı göstermiştir?",
      "options": [
        "Fransa",
        "Almanya",
        "İngiltere",
        "İtalya"
      ],
      "answer": "Almanya",
      "image": "import matplotlib.pyplot as plt; plt.plot(['Fransa', 'Almanya', 'İngiltere', 'İtalya'], [2, 5, 3, 1], marker='o'); plt.title('Sanayi Üretim Artışı'); plt.show()",
      "imagePath": "exam_image_d3d3e6e0-1161-4171-9cae-67de864975ee.png"
    },
    {
      "section": "Mathematics",
      "question": "Bir üçgenin iç açıları toplamı 180 derece olduğuna göre, bir üçgenin iki iç açısı sırasıyla 45 derece ve 75 derece ise üçüncü açısı kaç derecedir?",
      "options": [
        "60",
        "70",
        "80",
        "90"
      ],
      "answer": "60",
      "image": ""
    },
    {
      "section": "Mathematics",
      "question": "Bir dikdörtgenin uzun kenarı kısa kenarının 3 katıdır. Dikdörtgenin çevresi 48 cm ise kısa kenar kaç cm'dir?",
      "options": [
        "4",
        "6",
        "8",
        "10"
      ],
      "answer": "6",
      "image": ""
    },
    {
      "section": "Mathematics",
      "question": "Bir çemberin çapı 10 cm ise, çemberin çevresi kaç cm'dir? (π = 3.14 alınız)",
      "options": [
        "31.4",
        "15.7",
        "20",
        "25"
      ],
      "answer": "31.4",
      "image": "import matplotlib.pyplot as plt; import numpy as np; theta = np.linspace(0, 2*np.pi, 100); r = 5; x1 = r*np.cos(theta); x2 = r*np.sin(theta); plt.plot(x1, x2); plt.gca().set_aspect('equal'); plt.show()",
      "imagePath": "exam_image_d3ce615d-cb29-4f44-8c2a-91a9d1e8811c.png"
    },
    {
      "section": "Mathematics",
      "question": "Bir dik üçgende, hipotenüs uzunluğu 13 cm ve bir dik kenar uzunluğu 5 cm ise, diğer dik kenar uzunluğu kaç cm'dir?",
      "options": [
        "12",
        "10",
        "8",
        "6"
      ],
      "answer": "12",
      "image": "import matplotlib.pyplot as plt; plt.plot([0, 5, 0, 0], [0, 0, 12, 0], 'b'); plt.gca().set_aspect('equal'); plt.show()",
      "imagePath": "exam_image_f9879cc8-a8e0-42d0-b3ba-456e369a1bb4.png"
    },
    {
      "section": "Mathematics",
      "question": "Bir parabolün denklemi y = x^2 - 4x + 3 ise, bu parabolün tepe noktasının koordinatları nedir?",
      "options": [
        "(2, -1)",
        "(1, 0)",
        "(2, 3)",
        "(0, 3)"
      ],
      "answer": "(2, -1)",
      "image": "import matplotlib.pyplot as plt; import numpy as np; x = np.linspace(-1, 5, 400); y = x**2 - 4*x + 3; plt.plot(x, y); plt.scatter(2, -1, color='red'); plt.show()",
      "imagePath": "exam_image_3b3ab85f-130d-4932-a2ff-e6a5d134fb0d.png"
    },
    {
      "section": "Mathematics",
      "question": "Bir prizmanın taban alanı 20 cm^2 ve yüksekliği 10 cm ise, prizmanın hacmi kaç cm^3'tür?",
      "options": [
        "200",
        "150",
        "250",
        "300"
      ],
      "answer": "200",
      "image": ""
    },
    {
      "section": "Mathematics",
      "question": "Bir logaritma ifadesi log_2(32) kaçtır?",
      "options": [
        "5",
        "6",
        "4",
        "3"
      ],
      "answer": "5",
      "image": ""
    },
    {
      "section": "Mathematics",
      "question": "Bir kürenin hacmi 288π cm^3 ise, kürenin yarıçapı kaç cm'dir? (π = 3.14 alınız)",
      "options": [
        "6",
        "8",
        "9",
        "10"
      ],
      "answer": "6",
      "image": "import matplotlib.pyplot as plt; from mpl_toolkits.mplot3d import Axes3D; import numpy as np; fig = plt.figure(); ax = fig.add_subplot(111, projection='3d'); u = np.linspace(0, 2 * np.pi, 100); v = np.linspace(0, np.pi, 100); x = 6 * np.outer(np.cos(u), np.sin(v)); y = 6 * np.outer(np.sin(u), np.sin(v)); z = 6 * np.outer(np.ones(np.size(u)), np.cos(v)); ax.plot_surface(x, y, z, color='b'); plt.show()",
      "imagePath": "exam_image_ad715772-54ba-478c-bd0e-34b68c7347fb.png"
    },
    {
      "section": "Mathematics",
      "question": "Bir doğrusal denklemin eğimi 3 ve y-eksenini kestiği nokta (0, -2) ise, bu doğrunun denklemi nedir?",
      "options": [
        "y = 3x - 2",
        "y = 3x + 2",
        "y = -3x - 2",
        "y = -3x + 2"
      ],
      "answer": "y = 3x - 2",
      "image": "import matplotlib.pyplot as plt; x = np.linspace(-2, 2, 100); y = 3*x - 2; plt.plot(x, y); plt.axhline(0, color='black',linewidth=0.5); plt.axvline(0, color='black',linewidth=0.5); plt.grid(color = 'gray', linestyle = '--', linewidth = 0.5); plt.show()",
      "imagePath": "exam_image_d6617538-e360-4063-9f93-77d169f61ef6.png"
    },
    {
      "section": "Mathematics",
      "question": "Bir eşkenar dörtgenin bir köşegen uzunluğu 10 cm ve diğer köşegen uzunluğu 24 cm ise, bu eşkenar dörtgenin alanı kaç cm^2'dir?",
      "options": [
        "120",
        "240",
        "100",
        "60"
      ],
      "answer": "120",
      "image": "import matplotlib.pyplot as plt; plt.plot([0, 5, 10, 5, 0], [0, 12, 0, -12, 0], 'b'); plt.gca().set_aspect('equal'); plt.show()",
      "imagePath": "exam_image_f1372484-8852-4089-a493-e74285ed9113.png"
    },
    {
      "section": "Science",
      "question": "Bir hücredeki mitokondrilerin sayısının artması, hücrenin hangi özelliği ile doğrudan ilişkilidir?",
      "options": [
        "Protein sentezi",
        "Enerji üretimi",
        "Hücre bölünmesi",
        "Genetik bilgi aktarımı"
      ],
      "answer": "Enerji üretimi",
      "image": null
    },
    {
      "section": "Science",
      "question": "Aşağıdaki grafik, bir enzimatik reaksiyonun sıcaklıkla değişimini göstermektedir. Grafiğe göre, enzim aktivitesinin maksimum olduğu sıcaklık nedir?",
      "options": [
        "20°C",
        "37°C",
        "50°C",
        "70°C"
      ],
      "answer": "37°C",
      "image": "import matplotlib.pyplot as plt; import numpy as np; x = np.linspace(0, 100, 100); y = np.exp(-(x-37)**2/100); plt.plot(x, y); plt.title('Enzim Aktivitesi'); plt.xlabel('Sıcaklık (°C)'); plt.ylabel('Aktivite'); plt.show()",
      "imagePath": "exam_image_4bdd85b8-aa9a-4ced-8b8d-57039a2a05c7.png"
    },
    {
      "section": "Science",
      "question": "Bir deneyde, bir metalin asit ile tepkimesi sonucu açığa çıkan gaz miktarı ölçülmüştür. Deney sonuçlarına göre, gaz miktarının zamanla değişimini gösteren grafik aşağıdaki gibidir. Bu deneyde hangi faktör gaz çıkış hızını artırabilir?",
      "options": [
        "Asit konsantrasyonunu artırmak",
        "Metal yüzey alanını azaltmak",
        "Tepkime sıcaklığını düşürmek",
        "Asit miktarını azaltmak"
      ],
      "answer": "Asit konsantrasyonunu artırmak",
      "image": "import matplotlib.pyplot as plt; import numpy as np; time = np.linspace(0, 10, 100); gas = np.log(time + 1); plt.plot(time, gas); plt.title('Gaz Miktarı Zaman Grafiği'); plt.xlabel('Zaman (dakika)'); plt.ylabel('Gaz Miktarı (mol)'); plt.show()",
      "imagePath": "exam_image_1e490255-83e7-4b27-8330-2f0d3b97f6b6.png"
    },
    {
      "section": "Science",
      "question": "Bir elektrik devresinde, dirençlerin paralel bağlanması durumunda toplam direnç nasıl değişir?",
      "options": [
        "Artar",
        "Azalır",
        "Değişmez",
        "Sıfır olur"
      ],
      "answer": "Azalır",
      "image": null
    },
    {
      "section": "Science",
      "question": "Fotosentez sürecinde klorofilin rolü nedir?",
      "options": [
        "Karbon dioksiti oksijene çevirmek",
        "Işık enerjisini kimyasal enerjiye dönüştürmek",
        "Su moleküllerini parçalamak",
        "Glukoz sentezlemek"
      ],
      "answer": "Işık enerjisini kimyasal enerjiye dönüştürmek",
      "image": null
    },
    {
      "section": "Science",
      "question": "Aşağıdaki deney düzeneğinde, bir sarkacın salınım süresi ölçülmektedir. Sarkacın uzunluğu arttıkça salınım süresi nasıl değişir?",
      "options": [
        "Artar",
        "Azalır",
        "Değişmez",
        "Sıfır olur"
      ],
      "answer": "Artar",
      "image": "import matplotlib.pyplot as plt; import numpy as np; length = np.linspace(0.1, 2, 100); period = 2 * np.pi * np.sqrt(length / 9.81); plt.plot(length, period); plt.title('Sarkacın Salınım Süresi'); plt.xlabel('Uzunluk (m)'); plt.ylabel('Süre (s)'); plt.show()",
      "imagePath": "exam_image_aaf434ab-64a3-42fe-9889-57067e26038c.png"
    },
    {
      "section": "Science",
      "question": "Bir kimyasal tepkimede, katalizörün rolü nedir?",
      "options": [
        "Tepkimeyi hızlandırmak",
        "Tepkimeyi yavaşlatmak",
        "Tepkimeyi durdurmak",
        "Tepkimeyi başlatmak"
      ],
      "answer": "Tepkimeyi hızlandırmak",
      "image": null
    },
    {
      "section": "Science",
      "question": "Bir hücrede protein sentezi sırasında mRNA'nın rolü nedir?",
      "options": [
        "Genetik bilgiyi ribozoma taşımak",
        "Amino asitleri bağlamak",
        "Proteinleri parçalamak",
        "DNA'yı kopyalamak"
      ],
      "answer": "Genetik bilgiyi ribozoma taşımak",
      "image": null
    },
    {
      "section": "Science",
      "question": "Aşağıdaki grafik, bir maddenin ısıtılması sırasında sıcaklık değişimini göstermektedir. Grafiğe göre, maddenin erime noktası nedir?",
      "options": [
        "20°C",
        "50°C",
        "80°C",
        "100°C"
      ],
      "answer": "50°C",
      "image": "import matplotlib.pyplot as plt; import numpy as np; temperature = [20, 50, 50, 80, 100]; time = [0, 2, 4, 6, 8]; plt.plot(time, temperature); plt.title('Maddenin Isıtılması'); plt.xlabel('Zaman (dakika)'); plt.ylabel('Sıcaklık (°C)'); plt.show()",
      "imagePath": "exam_image_0f4c7dd8-aac4-470c-a6fe-06994b74c5c3.png"
    },
    {
      "section": "Science",
      "question": "Bir atomun çekirdeğinde bulunan nötron sayısının artması, atomun hangi özelliğini doğrudan etkiler?",
      "options": [
        "Atom numarası",
        "Kütle numarası",
        "Kimyasal özellikler",
        "Elektron sayısı"
      ],
      "answer": "Kütle numarası",
      "image": null
    }
  ]
    }
];

const seedExams = async () => {
  try {
    console.log('Processing multiple exams for seeding...');
    const userService = Container.get(UserService); // Service to fetch admin users
    const adminUsageService = Container.get(AdminUsuageService); // Service to manage admin usage records

    // Retrieve all admins
    const allAdmins = await userService.getAllAdmins();

    for (const exam of exams) {
      console.log(`Checking if exam with ID ${exam.examId} exists...`);

      // Check if the exam already exists in the database
      const existingExam = await ExamModel.findOne({ where: { examid: exam.examId } });
      if (existingExam) {
        console.log(`Exam with ID ${exam.examId} already exists. Skipping insertion.`);
        continue;
      }

      console.log(`Exam with ID ${exam.examId} does not exist. Proceeding with insertion...`);

      // Process images for each question
      for (const question of exam.questions) {
        if (question.image) {
          try {
            console.log(`Generating image for question: ${question.question}`);

            // Call the generateImage method from ExamService
            const imagePath = await examService.generateImage(question.image);
            question.imagePath = imagePath;

            console.log(`Image generated and saved at: ${question.imagePath}`);
          } catch (error) {
            console.error(`Failed to generate image for question: ${question.question}. Error:`, error);
          }
        }
      }

      // Save the updated exam data to a JSON file
      const uniqueId = uuidv4();
      const examFileName = `exam_${uniqueId}.json`;
      const examFilePath = path.join(DATA_DIRECTORY, examFileName);

      fs.writeFileSync(examFilePath, JSON.stringify(exam, null, 2), 'utf8');
      console.log(`Updated exam data saved to file: ${examFilePath}`);

      // Save the exam to the database
      const examRecord = await ExamModel.create({
        examid: exam.examId,
        titleid: exam.titleId,
        examdata: examFileName,
        created_at: new Date(),
      });

      console.log(`Exam saved to database with ID: ${examRecord.examid}`);

      // Add this exam as an unused exam for all admins
      const usageRecords = allAdmins.map((admin: UserModel) => ({
        adminid: admin.userid,
        examid: examRecord.examid,
        isUsed: false,
      }));

      await adminUsageService.bulkCreateUsageRecords(usageRecords);
      console.log(`Added exam with ID ${examRecord.examid} to unused exams for all admins.`);
    }

    console.log('All exams processed successfully.');
  } catch (error) {
    console.error('Error seeding exams:', error);
  }
};

export default seedExams;
