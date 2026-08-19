import { Pipe, PipeTransform } from '@angular/core';
import { Movies } from '../../core/models/movies/movies.interface';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(arr:any[],word:string): any[]{
    return arr.filter((item)=>item.title.toLowerCase().includes(word.toLowerCase()));
  }

}
