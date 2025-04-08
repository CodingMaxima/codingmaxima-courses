import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-maximum-product-subarray',
  templateUrl: './maximum-product-subarray.component.html', 
  styleUrls: ['./maximum-product-subarray.component.scss'] 
})
export class MaximumProductSubarrayComponent implements OnInit {
  elementId:string;
  animationResource : any[] = [];
  elementId2:string;
  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one"; 
    this.elementId2="approach1";
    this.animationResource = mediaData.DsAnimations.Dynamic_Programming.Nth_Fibonacci_Number.resources;
  }

  mainTab(event:Event){
    this.elementId=(event.target as Element).id;
    this.elementId2="approach1";
  }
  tabChange(event:Event){
    this.elementId2 = (event.target as Element).id;
  }

  selectedApproach: string = 'approach1'; // Default to Approach 1
  selectedLanguage: string = 'java'; // Default to Java

  selectApproach(approach: string) {
    this.selectedApproach = approach;
    this.selectedLanguage = 'java'; // Reset to default language tab
  }

  selectLanguage(language: string) {
    this.selectedLanguage = language;
  }

  ngOnInit(): void {
  }

  setVideoSpeed(speed: number){
    var video = <HTMLMediaElement>document.getElementById('play');
    video.playbackRate = speed;
  }
}
