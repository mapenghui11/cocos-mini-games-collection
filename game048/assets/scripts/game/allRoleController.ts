import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('allRoleController')
export class allRoleController extends Component {

    role: Node = null;

    scale: number = 0;

    wall: Node = null;

    curLevel: number = null;

    highestScore: number = null;

    start() {
        let curRole = parseInt(sys.localStorage.getItem('game048-curRole'))

        for (let i = 1; i < 5; i++) {
            let role = director.getScene().getChildByPath(`Canvas/allRole/role${i}`)
            role.active = i === curRole ? true : false
        }

        this.role = this.node.getChildByName(`role${curRole}`)

        this.scale = this.role.scale.x

        this.wall = director.getScene().getChildByPath('Canvas/bg/wall')

        let collider = this.role.getComponent(Collider2D)

        this.highestScore = parseInt(sys.localStorage.getItem('game048-highestScore'))
        this.curLevel = parseInt(sys.localStorage.getItem('game048-curLevel'))
        console.log('当前Level:', this.curLevel)

        if (this.curLevel === 1) {
            collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact1, this)
        } else if (this.curLevel === 2) {
            collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact2, this)
        } else if (this.curLevel === 3) {
            collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact3, this)
        } else if (this.curLevel === 4) {
            collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact4, this)
        } else if (this.curLevel === 5) {
            collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact5, this)
        } else if (this.curLevel === 6) {
            collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact6, this)
        }
    }

    onBeginContact1(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {
            let wall = director.getScene().getChildByPath('Canvas/bg/wall')
            let portal2 = director.getScene().getChildByPath('Canvas/allPortal/portal2')

            this.scheduleOnce(() => {
                portal2.active = true
                this.scheduleOnce(() => {
                    wall.active = true
                }, 0.5)
            }, 0)

        } else if (box_collier.tag === 2) {
            director.loadScene('game2')

        } else if (box_collier.tag === 0) {
            director.emit('gameOver')
        }
    }

    onBeginContact2(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {

            let wall = director.getScene().getChildByPath('Canvas/bg/wall')
            let portal2 = director.getScene().getChildByPath('Canvas/allPortal/portal2')

            this.scheduleOnce(() => {
                portal2.active = true
                this.scheduleOnce(() => {
                    wall.active = true
                }, 0.5)
            }, 0)

        } else if (box_collier.tag === 2) {
            this.scheduleOnce(() => {
                let portal3 = director.getScene().getChildByPath('Canvas/allPortal/portal3')
                portal3.active = true
            }, 0)
        } else if (box_collier.tag === 3) {
            director.loadScene('game3')
        } else if (box_collier.tag === 0) {
            director.emit('gameOver')

            // 保存进度
            if (this.curLevel > this.highestScore) {
                let coinNum = sys.localStorage.getItem('game048-coinNum')
                sys.localStorage.setItem('game048-coinNum', parseInt(coinNum) + 2)
            }
        }
    }

    onBeginContact3(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {

            let wall = director.getScene().getChildByPath('Canvas/bg/wall')
            let portal2 = director.getScene().getChildByPath('Canvas/allPortal/portal2')

            this.scheduleOnce(() => {
                portal2.active = true
                this.scheduleOnce(() => {
                    wall.active = true
                }, 0.5)
            }, 0)

        } else if (box_collier.tag === 2) {
            director.loadScene('game4')
        } else if (box_collier.tag === 0) {
            director.emit('gameOver')

            if (this.curLevel > this.highestScore) {
                let coinNum = sys.localStorage.getItem('game048-coinNum')
                sys.localStorage.setItem('game048-coinNum', parseInt(coinNum) + 5)
            }
        }
    }

    onBeginContact4(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {

            let portal2 = director.getScene().getChildByPath('Canvas/allPortal/portal2')

            this.scheduleOnce(() => {
                portal2.active = true
                this.scheduleOnce(() => {
                    this.wall.active = true
                    this.setWallActiveFalse()
                }, 0.5)
            }, 0)

        } else if (box_collier.tag === 2) {
            this.scheduleOnce(() => {
                let portal3 = director.getScene().getChildByPath('Canvas/allPortal/portal3')
                portal3.active = true
            }, 0)
        } else if (box_collier.tag === 3) {
            this.scheduleOnce(() => {
                let portal4 = director.getScene().getChildByPath('Canvas/allPortal/portal4')
                portal4.active = true
            }, 0)
        } else if (box_collier.tag === 4) {
            director.loadScene('game5')
        } else if (box_collier.tag === 0) {
            director.emit('gameOver')

            if (this.curLevel > this.highestScore) {
                let coinNum = sys.localStorage.getItem('game048-coinNum')
                sys.localStorage.setItem('game048-coinNum', parseInt(coinNum) + 7)
            }
        }
    }

    onBeginContact5(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {

            let track = director.getScene().getChildByPath('Canvas/bg/track')
            let portal2 = director.getScene().getChildByPath('Canvas/allPortal/portal2')

            this.scheduleOnce(() => {
                portal2.active = true
                this.scheduleOnce(() => {
                    track.active = true
                }, 0.5)
            }, 0)

        } else if (box_collier.tag === 2) {
            this.scheduleOnce(() => {
                let portal3 = director.getScene().getChildByPath('Canvas/allPortal/portal3')
                portal3.active = true
            }, 0)
        } else if (box_collier.tag === 3) {
            this.scheduleOnce(() => {
                let portal4 = director.getScene().getChildByPath('Canvas/allPortal/portal4')
                portal4.active = true
            }, 0)
        } else if (box_collier.tag === 4) {
            director.loadScene('game6')
        } else if (box_collier.tag === 0) {
            director.emit('gameOver')

            if (this.curLevel > this.highestScore) {
                let coinNum = sys.localStorage.getItem('game048-coinNum')
                sys.localStorage.setItem('game048-coinNum', parseInt(coinNum) + 11)
            }
        }
    }

    onBeginContact6(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {

            let wall = director.getScene().getChildByPath('Canvas/bg/wall')
            let portal2 = director.getScene().getChildByPath('Canvas/allPortal/portal2')

            this.scheduleOnce(() => {
                portal2.active = true
                director.emit('changeSpeed')
                this.scheduleOnce(() => {
                    wall.active = true
                }, 0.5)
            }, 0)
        } else if (box_collier.tag === 2) {
            this.scheduleOnce(() => {
                let portal3 = director.getScene().getChildByPath('Canvas/allPortal/portal3')
                portal3.active = true
            }, 0)
        } else if (box_collier.tag === 3) {
            this.scheduleOnce(() => {
                let portal4 = director.getScene().getChildByPath('Canvas/allPortal/portal4')
                portal4.active = true
            }, 0)
        } else if (box_collier.tag === 4) {
            director.loadScene('game6')
        } else if (box_collier.tag === 0) {
            director.emit('gameOver')

            if (this.curLevel > this.highestScore) {
                let coinNum = sys.localStorage.getItem('game048-coinNum')
                sys.localStorage.setItem('game048-coinNum', parseInt(coinNum) + 15)
            }
        }
    }

    setWallActiveFalse() {
        this.scheduleOnce(() => {
            this.wall.active = false
            this.setWallActiveTrue()
        }, 2)
    }

    setWallActiveTrue() {
        this.scheduleOnce(() => {
            this.wall.active = true
            this.setWallActiveFalse()
        }, 2)
    }

    update(deltaTime: number) {

    }
}

