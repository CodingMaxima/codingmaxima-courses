import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-spirallevelorder',
  templateUrl: './spirallevelorder.component.html', 
  styleUrls: ['./spirallevelorder.component.scss'] 
})
export class SpirallevelorderComponent implements OnInit {
  elementId:string;
  animationResource : any[] = [];
  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one"; 
    this.animationResource = mediaData.DsAnimations.Stacks.Level_order_traversal_in_spiral_form.resources;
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
