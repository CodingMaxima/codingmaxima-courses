import { Component, OnInit} from '@angular/core';

@Component({
  selector: 'app-arrayto-bst',
  templateUrl: './arrayto-bst.component.html',
  styleUrls: ['./arrayto-bst.component.scss']
})
export class ArraytoBSTComponent implements OnInit {
  elementId:string;
  constructor() { this.elementId = "one"; }
  tabChange(event:Event){
    this.elementId = (event.target as Element).id;
  }

  ngOnInit(): void {
  }

  setVideoSpeed(speed: number){
    var video = <HTMLMediaElement>document.getElementById('play');
    video.playbackRate = speed;
  }
}
