import { _decorator, Component, director, find, instantiate, Label, Node, Prefab, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bulletManager')
export class bulletManager extends Component {

    isRevive: boolean = true

    @property(Node)
    role: Node = null;

    @property(Node)
    mainJoystick: Node = null;

    @property(Prefab)
    bulletPrefab: Prefab = null;

    @property(Prefab)
    enemyPrefab: Prefab = null;

    killEnemyNum: number = 0;

    @property(Label)
    killEnemyNumLabel: Label = null;

    @property(Label)
    killEnemyNumLabel2: Label = null;

    bulletPosOffsetX: number = 130;
    bulletPosOffsetY: number = 12;

    start() {

        director.on('revive', ()=>{
            this.isRevive = false
        })

        director.on('revive_move', ()=>{
            this.isRevive = true
        })

        director.on('setBulletPos', (roleScaleX: number) => {

            if (this.role && this.isRevive) {
                let curRolePos = this.role.position

                let bullet = instantiate(this.bulletPrefab);

                bullet.setParent(find('Canvas'));

                bullet.setSiblingIndex(3);

                if (this.mainJoystick.position.x === 0) {
                    if (roleScaleX > 0) {
                        bullet.setPosition(curRolePos.x + this.bulletPosOffsetX, curRolePos.y + this.bulletPosOffsetY)
                    } else {
                        bullet.setPosition(curRolePos.x - this.bulletPosOffsetX, curRolePos.y + this.bulletPosOffsetY)
                    }
                }
            }
        })

        director.on('addKillNum', () => {
            this.killEnemyNum = this.killEnemyNum + 1
            this.killEnemyNumLabel.string = this.killEnemyNum.toString()
            this.killEnemyNumLabel2.string = this.killEnemyNum.toString()
        }, this)
    }
}


