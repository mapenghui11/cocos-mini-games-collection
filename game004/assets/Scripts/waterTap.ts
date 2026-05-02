import { _decorator, Component, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('waterTap')
export class waterTap extends Component {
    addCoinsAndDiamonds() {
        let allGoid = sys.localStorage.getItem('mph002_goldNumber');
        let allDiamond = sys.localStorage.getItem('mph002_diamondNumber');

        if (allGoid === null) {
            allGoid = 0;
        }
        if (allDiamond === null) {
            allDiamond = 0;
        }

        let setGoid = parseInt(allGoid) + 5000
        let setDiamond = parseInt(allDiamond) + 2000

        console.log(setGoid, setDiamond)

        sys.localStorage.setItem('mph002_goldNumber', setGoid)
        sys.localStorage.setItem('mph002_diamondNumber', setDiamond)
    }

    update(deltaTime: number) {
        
    }
}


