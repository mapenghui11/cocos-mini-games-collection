import { _decorator, Button, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('isUnlocked')
export class isUnlocked extends Component {
    @property(Button)
    level1: Button = null;

    @property(Button)
    level2: Button = null;

    @property(Button)
    level3: Button = null;

    @property(Button)
    level4: Button = null;

    onLoad() {
        let unlockedList = sys.localStorage.getItem('mph002_unlockedLevels')
        console.log(unlockedList)

        if (this.level1 && this.level2 && this.level3 && this.level4) {
            if (unlockedList.includes('4')) {
                this.level2.interactable = true;
                this.level3.interactable = true;
                this.level4.interactable = true;
            } else if (unlockedList.includes('3')) {
                this.level2.interactable = true;
                this.level3.interactable = true;
            } else if (unlockedList.includes('2')) {
                this.level2.interactable = true;
            } 
        }
    }

    update(deltaTime: number) {
        
    }
}


