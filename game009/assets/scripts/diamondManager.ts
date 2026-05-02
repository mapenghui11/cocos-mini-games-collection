import { _decorator, Component, director, find, instantiate, macro, Node, Prefab } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('diamondManager')
export class diamondManager extends Component {

    @property(Prefab)
    diamondPrefab: Prefab = null;

    start() {

        this.schedule(() => {

            let randomX = this.getRandom(-1000, 1000)
            let randomY = this.getRandom(-2000, 2000)

            let diamond = instantiate(this.diamondPrefab);

            diamond.setParent(find('Canvas'));
            diamond.setPosition(randomX, randomY);
            diamond.setSiblingIndex(3);

        }, 1, macro.REPEAT_FOREVER, 0)
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}


