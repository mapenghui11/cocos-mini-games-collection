import { _decorator, Component, Node, sys, Label} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initData')
export class initData extends Component {

    @property(Label)    
    physicalLabel: Label = null;

    @property(Label)    
    highestScoreLabel: Label = null;

    start() {

        // sys.localStorage.clear()

        let diamondNum = sys.localStorage.getItem("game049-diamondNum")
        if (diamondNum === null) {
            sys.localStorage.setItem("game049-diamondNum", 0)
        }

        for (let i = 1; i < 6; i++) {
            let skillNum = sys.localStorage.getItem(`game049-skill${i}Num`)
            if (skillNum === null) {
                sys.localStorage.setItem(`game049-skill${i}Num`, 0)
            }
        }

    }

    update(deltaTime: number) {
        
    }
}

