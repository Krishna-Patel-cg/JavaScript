// Q1
class MediaPlayer {
    play() {
        console.log("Playing media...");
    }
}
class VideoPlayer extends MediaPlayer {
    play() {
        console.log("Playing video with subtitles");
    }
}
const v = new VideoPlayer();
v.play();

// Q2

class NotificationService {
    send() {
        console.log("Sending notification");
    }
}
class PushNotification extends NotificationService {
    send() {
        super.send();
        console.log("Push notification delivered");
    }
}
const n = new PushNotification();
n.send();

// Q4

class Transport{
    move(){
        console.log("This is parant class")
    }
}
class train extends Transport{
    move(){
        super.move()
        console.log("This is train class")
    }
}
class Airplane extends Transport{
    move(){
        super.move()
        console.log("This is Airplane class")
    }
}
let s=new Airplane()
s.move()

// Q5

class report{
    generate(){
        console.log("Parent class")
    }
}
class PDFReport extends report{
    generate(){
        console.log("Pdf class")
    }
}
class ExcelReport extends report{
    generate(){
        console.log("Pdf class")
    }
}
let p1=new PDFReport()
p1.generate()