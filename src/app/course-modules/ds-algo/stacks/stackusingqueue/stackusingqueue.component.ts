import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-stackusingqueue',
  templateUrl: './stackusingqueue.component.html', 
  styleUrls: ['./stackusingqueue.component.scss'] 
})
export class StackusingqueueComponent implements OnInit {
  elementId:string;
  animationResource : any[] = [];
  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one"; 
    this.animationResource = mediaData.DsAnimations.Stacks.Stack_using_two_queues.resources;
  }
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
