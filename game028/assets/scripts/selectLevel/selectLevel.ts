import { _decorator, Button, Component, director, Node, sys, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('selectLevel')
export class selectLevel extends Component {
    // 手机屏幕宽度
    width: number = 640;

    // 切换地图的时间
    changeLevelTime = 0.3;

    // 当前显示的关卡模块
    curLevel: number = 1;

    levelMoveRight() {
        let curLevelPos = this.node.position;
        for (let i = 0; i < 4; i++) {
            if (curLevelPos.x === -this.width * i) {
                this.moveRight(curLevelPos, i);
                director.getScene().getChildByPath(`Canvas/allSeason/season${i+2}`).active = true
                this.curLevel = i+2
            } 
        }
    }

    levelMoveLeft() {

        let curLevelPos = this.node.position;
        for (let i = 4; i > 0; i--) {
            if (curLevelPos.x === -this.width * i) {
                this.moveLeft(curLevelPos, i);
                director.getScene().getChildByPath(`Canvas/allSeason/season${i}`).active = true
                this.curLevel = i
            }
        }
    }

    moveRight(curLevelPos: Vec3, i: number) {
        let tween = new Tween(this.node);
        tween.to(this.changeLevelTime, { position: new Vec3(curLevelPos.x - this.width, curLevelPos.y, 0)}, {
            onComplete: () => {
                for (let i = 1; i < 6; i++) {
                    if (i !== this.curLevel) {
                        director.getScene().getChildByPath(`Canvas/allSeason/season${i}`).active = false
                    }
                }
            }
        })
        tween.start(); 
    }

    moveLeft(curLevelPos: Vec3, i: number) {

        let tween = new Tween(this.node);
        tween.to(this.changeLevelTime, { position: new Vec3(curLevelPos.x + this.width, curLevelPos.y, 0)}, {
            onComplete: () => {
                for (let i = 1; i < 6; i++) {
                    if (i !== this.curLevel) {
                        director.getScene().getChildByPath(`Canvas/allSeason/season${i}`).active = false
                    }
                }
            }
        })
        tween.start(); 
    }
}

