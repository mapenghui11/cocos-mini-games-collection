import { _decorator, Component, director, Node, Prefab } from 'cc';
import { mainJoystickController1 } from '../mainJoystickController1';
import { buttelManager } from '../bulletManager';
import { enemyManager } from '../enemyManager';
import { roleController } from '../roleController';
const { ccclass, property } = _decorator;

@ccclass('selectRoles')
export class selectRoles extends Component {

    static heroBulletOffX: number[]  = [65, 138, 56, -50, 68]
    static heroBulletOffY: number[] = [7, 42, 26, 45, -16]

    static heroHpLevel: number[] = [100, 120, 140, 160, 180]
    static enemyHurtPointList: number[] = [5, 8, 8, 10, 100]

    selectRole1() {
        director.loadScene('fight', () => {
            this.activateHero(1)
            }
        )
    }

    selectRole2() {
        director.loadScene('fight', () => {
            this.activateHero(2)}
        )
    }

    selectRole3() {
        director.loadScene('fight', () => {
            this.activateHero(3)}
        )
    }

    selectRole4() {
        director.loadScene('fight', () => {
            this.activateHero(4)}
        )
    }

    selectRole5() {
        director.loadScene('fight', () => {
            this.activateHero(5)}
        )
    }

    activateHero(heroIndex: number) {
            let curScene = director.getScene()

            let mainJoystick = curScene.getChildByPath('Canvas/mainJoystick');
            let bulletManager = curScene.getChildByPath('Canvas/Manager/bulletManager');
            let enemyManagerNode = curScene.getChildByPath('Canvas/Manager/enemyManager');

            for (let i = 1; i <= 5; i++) {
                let hero = curScene.getChildByPath(`Canvas/allHero/hero${i}`);
                let heroImage = curScene.getChildByPath(`Canvas/heroImage/hero${i}Image`);
                if (hero && heroImage && heroIndex === 4) {
                    mainJoystick.getComponent(mainJoystickController1).roleScaleX = 0.2
                }
                if (hero && heroImage && i === heroIndex) {
                    // 切换英雄
                    hero.active = true;
                    // 切换英雄血条头像
                    heroImage.active = true;
                    // 切换摇杆控制的对象
                    mainJoystick.getComponent(mainJoystickController1).role = hero
                    // 改变子弹初始位置的偏移值
                    let bulletManagerScript = bulletManager.getComponent(buttelManager)
                    bulletManagerScript.role = hero
                    bulletManagerScript.bulletPosOffsetX = selectRoles.heroBulletOffX[i-1]
                    bulletManagerScript.bulletPosOffsetY = selectRoles.heroBulletOffY[i-1]
                    // 改变玩家的攻击力值
                    enemyManagerNode.getComponent(enemyManager).enemyHurtPoint = selectRoles.enemyHurtPointList[i-1]
                    // 改变玩家的生命力值
                    hero.getComponent(roleController).roleHp = selectRoles.heroHpLevel[i-1]
                } else {
                    hero.active = false;
                    heroImage.active = false;
                }
        }
    }
}


