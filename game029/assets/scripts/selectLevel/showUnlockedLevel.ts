import { _decorator, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showUnlockedLevel')
export class showUnlockedLevel extends Component {

    @property(Label)
    starNumLabel: Label = null;

    onLoad() {
        let unlockedLevel = sys.localStorage.getItem('game029-unlockedLevel')
        let starNum = sys.localStorage.getItem("game029-starNum")


        if (starNum === null) {
            sys.localStorage.setItem("game029-starNum", 0)
            starNum = sys.localStorage.getItem("game029-starNum")
        }
        if (unlockedLevel === null) {
            unlockedLevel = JSON.stringify([1]);
            sys.localStorage.setItem('game029-unlockedLevel', unlockedLevel);
        }

        let unlockedLevelArr = JSON.parse(unlockedLevel)

        for (let i = 2; i < unlockedLevelArr.length + 1; i++) {
            
            let targetLevel = director.getScene().getChildByPath(`Canvas/allLevel/level${i}`)
            targetLevel.getComponent(Button).interactable = true
        }

        this.starNumLabel.string = `${starNum}`
    }

    update(deltaTime: number) {
        
    }
}

