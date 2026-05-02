import { _decorator, Button, Component, director, Label, Node, ProgressBar, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('selectLevel')
export class selectLevel extends Component {

    @property(Node)
    allLevel: Node = null;

    start() {

        let unlockLevel = sys.localStorage.getItem("game055-unlockLevel")
        unlockLevel = JSON.parse(unlockLevel)

        if (unlockLevel === null) {
            unlockLevel = [1]
            sys.localStorage.setItem("game055-unlockLevel", JSON.stringify(unlockLevel))
        }

        for (let i = 1; i < 6; i++) {
            if (unlockLevel.includes(i)) {
                let levelButton = this.allLevel.getChildByName(`level${i}`)
                levelButton.getComponent(Button).interactable = true

                let schedule = parseInt(sys.localStorage.getItem(`game055-schedule${i}`))

                console.log(i, schedule)

                let scheduleProgressBar = levelButton.getChildByName('ProgressBar')
                scheduleProgressBar.getComponent(ProgressBar).progress = schedule / 100
                scheduleProgressBar.getChildByName('schedule').getComponent(Label).string = `${schedule} %`

                scheduleProgressBar.active = true
            }
        }
    }

    level1() {
        sys.localStorage.setItem('game055-curLevel', 1)
        director.loadScene('game')
    }

    level2() {
        sys.localStorage.setItem('game055-curLevel', 2)
        director.loadScene('game')
    }

    level3() {
        sys.localStorage.setItem('game055-curLevel', 3)
        director.loadScene('game')
    }

    level4() {
        sys.localStorage.setItem('game055-curLevel', 4)
        director.loadScene('game')
    }

    level5() {
        sys.localStorage.setItem('game055-curLevel', 5)
        director.loadScene('game')
    }

    backButton() {
        director.loadScene('mainPage')
    }
}

