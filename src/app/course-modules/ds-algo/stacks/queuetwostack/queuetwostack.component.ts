import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-queuetwostack',
  templateUrl: './queuetwostack.component.html', 
  styleUrls: ['./queuetwostack.component.scss'] 
})
export class QueuetwostackComponent implements OnInit {
  elementId:string;
  animationResource : any[] = [];
  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one"; 
    this.animationResource = mediaData.DsAnimations.Stacks.Queue_using_two_Stacks.resources;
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
