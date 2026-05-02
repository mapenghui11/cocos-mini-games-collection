import { _decorator, Component, director, Label, Node, sys } from 'cc';
import { roleController } from '../roleController';
import { bulletManager } from '../bulletManager';
const { ccclass, property } = _decorator;

@ccclass('backToMain')
export class backToMain extends Component {

    @property(Node)
    hero: Node = null;

    @property(Node)
    bulletManager: Node = null;

    backToMain() {
        let keyAssets = parseInt(sys.localStorage.getItem('mph004-keyNum'))
        let killAssets = parseInt(sys.localStorage.getItem('mph004-killNum'))

        let getKeyNum = this.hero.getComponent(roleController).diamondNum
        let getKillNum = this.bulletManager.getComponent(bulletManager).killEnemyNum

        let newKeyAssets = keyAssets + getKeyNum
        let newKillAssets = killAssets + getKillNum

        sys.localStorage.setItem('mph004-keyNum', newKeyAssets)
        sys.localStorage.setItem('mph004-killNum', newKillAssets)

        director.loadScene('mainMenu')
    }
}


