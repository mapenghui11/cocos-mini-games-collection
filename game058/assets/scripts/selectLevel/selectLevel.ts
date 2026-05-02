import { _decorator, Button, Component, director, Label, Node, ProgressBar, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('selectLevel')
export class selectLevel extends Component {

    @property(Node)
    allLevel: Node = null;

    start() {

        let unlockLevel = sys.localStorage.getItem("game058-unlockLevel")
        unlockLevel = JSON.parse(unlockLevel)

        if (unlockLevel === null) {
            unlockLevel = [1]
            sys.localStorage.setItem("game058-unlockLevel", JSON.stringify(unlockLevel))
        }

        for (let i = 1; i < 6; i++) {
            if (unlockLevel.includes(i)) {
                let levelButton = this.allLevel.getChildByName(`level${i}`)
                levelButton.getComponent(Button).interactable = true
            }
        }

        let curLevel = sys.localStorage.getItem("game058-curLevel")
        director.getScene().getChildByPath(`Canvas/ScrollView/view/content/allLevel/level${curLevel}/selected`).active = true
    }


    selectLevel(index: number) {
        let allLevel = director.getScene().getChildByPath('Canvas/ScrollView/view/content/allLevel')
        for (let j = 1; j < 6; j++) {
            allLevel.getChildByPath(`level${j}/selected`).active = false
        }

        allLevel.getChildByPath(`level${index}/selected`).active = true
        sys.localStorage.setItem("game058-curLevel", index)
    }


    level1() {
        this.selectLevel(1)
    }

    level2() {
        this.selectLevel(2)
    }

    level3() {
        this.selectLevel(3)
    }

    level4() {
        this.selectLevel(4)
    }

    level5() {
        this.selectLevel(5)
    }

    startGame() {
        let curLevel = parseInt(sys.localStorage.getItem("game058-curLevel"))
        director.loadScene(`game${curLevel}`)
    }

    backButton() {
        director.loadScene('mainPage')
    }
}

