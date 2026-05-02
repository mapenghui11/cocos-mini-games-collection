import { _decorator, Component, director, find, instantiate, Label, macro, Node, Prefab, Sprite, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttelManager')
export class buttelManager extends Component {

    @property(Node)
    mainJoystick: Node = null;

    @property(Prefab)
    bulletPrefab: Prefab = null;

    @property(Prefab)
    enemyPrefab: Prefab = null;

    @property(Label)
    killEnemyNumLabel: Label = null;

    targetEnemyPos: Vec3 = null;

    isAttack: boolean = false;

    killEnemyNum: number = 0;

    role: Node = null;

    bulletPosOffsetX: number = 65;
    bulletPosOffsetY: number = 7;

    start() {

        director.on('setBulletPos', (roelScaleX: number) => {

            if (this.role) {
                let curRolePos = this.role.position

                let bullet = instantiate(this.bulletPrefab);

                bullet.setParent(find('Canvas'));

                bullet.setSiblingIndex(4);

                if (roelScaleX > 0) {
                    bullet.setPosition(curRolePos.x + this.bulletPosOffsetX, curRolePos.y + this.bulletPosOffsetY)
                } else {
                    bullet.setPosition(curRolePos.x - this.bulletPosOffsetX, curRolePos.y + this.bulletPosOffsetY)
                }

            }
        })

        director.on('addKillNum', () => {
            console.log('监听到增加killnum', this.killEnemyNum)
            this.killEnemyNum = this.killEnemyNum + 1
        }, this)

        director.on('getKillEnemyNum', () => {
            this.killEnemyNumLabel.string = this.killEnemyNum.toString()
        }, this)
    }
}


