import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-longest-increasing-subsequence',
  templateUrl: './longest-increasing-subsequence.component.html', 
  styleUrls: ['./longest-increasing-subsequence.component.scss'] 
})
export class LongestIncreasingSubsequenceComponent implements OnInit {
  elementId:string;
  animationResource : any[] = [];
  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one";
    this.animationResource = mediaData.DsAnimations.Dynamic_Programming.Longest_Increasing_Subsequence.resources; 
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
