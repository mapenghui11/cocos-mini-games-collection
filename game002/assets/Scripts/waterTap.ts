import { all } from 'axios';
import { _decorator, Component, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('waterTap')
export class waterTap extends Component {
    addCoinsAndDiamonds() {
        let allGoid = sys.localStorage.getItem('goldCoinsNum');
        let allDiamond = sys.localStorage.getItem('diamondNum');

        console.log(allGoid, allDiamond)

        if (allGoid === null) {
            allGoid = 0;
        }
        if (allDiamond === null) {
            allDiamond = 0;
        }

        let setGoid = parseInt(allGoid) + 10000
        let setDiamond = parseInt(allDiamond) + 1000

        sys.localStorage.setItem('goldCoinsNum', setGoid)
        sys.localStorage.setItem('diamondNum', setDiamond)
    }

    update(deltaTime: number) {
        
    }
}


