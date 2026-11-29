import { Component} from '@angular/core';
import { Barracomponents } from './barracomponents/barracomponents';
import { Circularcomponents } from './circularcomponents/circularcomponents';
import { Similitudbarracomponent } from './similitudbarracomponent/similitudbarracomponent';
import { Evolucionlineacomponent } from './evolucionlineacomponent/evolucionlineacomponent';
import { Distribucionsimilitudcomponent } from './distribucionsimilitudcomponent/distribucionsimilitudcomponent';

@Component({
  selector: 'app-infocomponent',
  imports: [Barracomponents, Circularcomponents, Similitudbarracomponent, Evolucionlineacomponent, Distribucionsimilitudcomponent],
  templateUrl: './infocomponent.html',
  styleUrl: './infocomponent.css',
})
export class Infocomponent {

}
