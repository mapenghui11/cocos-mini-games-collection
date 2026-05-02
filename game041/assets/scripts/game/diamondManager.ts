import { _decorator, Component, director, find, instantiate, macro, Node, Prefab } from 'cc';
import { preload } from '../preload/preload';
const { ccclass, property } = _decorator;

@ccclass('diamondManager')
export class diamondManager extends Component {

    isMapsMove: boolean = true;
    
    @property(Prefab)
    diamondPrefab: Prefab = null;

    start() {
        director.on('isMapsMove', (result: boolean) => {
            this.isMapsMove = result
        }, this)  
        
        this.schedule(() => {
            if (this.isMapsMove) {
                let diamond = instantiate(this.diamondPrefab);
                diamond.setParent(find('Canvas'));
                diamond.setSiblingIndex(4)
                diamond.setPosition(this.getRandom(360, 900), this.getRandom(-200, -50));
            } else {
                return;
            }
        }, 5, macro.REPEAT_FOREVER, 0)
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    update(deltaTime: number) {
        
    }
}

