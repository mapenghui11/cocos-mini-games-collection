import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('selectLevel')
export class selectLevel extends Component {

    @property(Label)
    curLevelLabel: Label = null;

    start() {
        let curLevel = sys.localStorage.getItem("game041-curLevel")
        if (curLevel === null) {
            sys.localStorage.setItem("game041-curLevel", 3)
            curLevel = sys.localStorage.getItem("game041-curLevel")
        }

        this.curLevelLabel.string = curLevel
    }

    levelUp() {
        let curLevel = sys.localStorage.getItem("game041-curLevel")
        if (parseInt(curLevel) === 9) {
            return
        } else {
            sys.localStorage.setItem("game041-curLevel", parseInt(curLevel) + 3)
            curLevel = sys.localStorage.getItem("game041-curLevel")

            this.curLevelLabel.string = curLevel
        }
    }

    levelDown() {
        let curLevel = sys.localStorage.getItem("game041-curLevel")
        if (parseInt(curLevel) === 3) {
            return
        } else {
            sys.localStorage.setItem("game041-curLevel", parseInt(curLevel) - 3)
            curLevel = sys.localStorage.getItem("game041-curLevel")

            this.curLevelLabel.string = curLevel
        }
    }
}

