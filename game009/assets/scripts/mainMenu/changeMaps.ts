import { _decorator, Button, Component, director, Node, sys, Tween, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('changeMaps')
export class changeMaps extends Component {

    // 屏幕宽度
    width: number = 1242;
    // 切换地图的时间
    changeTime: number = 0.3;

    @property(Node)
    allMaps: Node = null;

    @property(Node)
    mapsName: Node = null;

    @property(Button)
    startGame: Button = null;

    mapMoveRight() {
        let lockedMap = sys.localStorage.getItem('mph004-lockedMap')
        // console.log(lockedMap)
        let curMapPos = this.allMaps.position;
        for (let i = 0; i < 3; i++) {
            // console.log((i + 2).toString())
            if (curMapPos.x === -this.width * i) {
                this.moveRight(curMapPos, i);
                director.getScene().getChildByPath(`Canvas/mapsName/name${i+2}`).active = true
                if (lockedMap.includes((i+2).toString())) {
                    this.startGame.interactable = true;
                } else {
                    this.startGame.interactable = false;
                }
                break; 
            }
        }
    }

    mapMoveLeft() {
        let lockedMap = sys.localStorage.getItem('mph004-lockedMap')
        let startGameBtn = director.getScene().getChildByPath('Canvas/startGame');
        let curMapPos = this.allMaps.position;
        for (let i = 3; i > 0; i--) {
            console.log(i)
            if (curMapPos.x === -this.width * i) {
                this.moveLeft(curMapPos, i);
                director.getScene().getChildByPath(`Canvas/mapsName/name${i+1}`).active = false
                if (lockedMap.includes((i).toString())) {
                    startGameBtn.getComponent(Button).interactable = true;
                } else {
                    startGameBtn.getComponent(Button).interactable = false;
                }
                break; 
            }
        }
    }
    
    moveRight(curMapPos: Vec3, i: number) {
        let tween = new Tween(this.allMaps);
        tween.to(this.changeTime, { position: new Vec3(curMapPos.x - this.width, curMapPos.y, 0) })
        tween.start(); 
    }
    moveLeft(curMapPos: Vec3, i: number) {
        let tween = new Tween(this.allMaps);
        tween.to(this.changeTime, { position: new Vec3(curMapPos.x + this.width, curMapPos.y, 0) })
        tween.start(); 
    }
}


