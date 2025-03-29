import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-longest-palindrome',
  templateUrl: './longest-palindrome.component.html', 
  styleUrls: ['./longest-palindrome.component.scss'] 
})
export class LongestPalindromeComponent implements OnInit {
  elementId:string;
  animationResource : any[] = [];
  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one"; 
    this.animationResource = mediaData.DsAnimations.Dynamic_Programming.Longest_Palindrome_in_a_String.resources;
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
