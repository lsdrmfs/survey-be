import { Injectable } from '@nestjs/common'
import { QuestService } from 'src/quest/quest.service'
import { AnswerService } from 'src/answer/answer.service'

@Injectable()
export class StatService {

    constructor(private readonly questService: QuestService, private readonly answerService: AnswerService) { }

    private _getRadioOptText(value, props) {
        return props.options.find(i => i.value === Number(value))?.text
    }

    private _getCheckboxOptText(value, props: any = {}) {
        return props.list
            .filter(i => value.includes(i.value))
            .map(i => i.value)
    }

    private _getAnswersInfo(quest, answerList) {

        const res: any = {}
        const { cpns } = quest

        answerList.forEach(answerItem => {

            const { fe_id, value }: { fe_id: number; value: string[] } = answerItem

            const component = cpns.filter((component) => component.fe_id === fe_id)[0]

            if (!component) return

            const { type, props } = component

            if (type === 'questRadio') {
                //单选
                const safeValue = Array.isArray(value) ? value : value ? [value] : []
                const resValue = safeValue.map(v => this._getRadioOptText(v, props))[0]
                res[fe_id] = resValue.toString()

            } else if (type === 'questCheckbox') {
                // 多选
                const safeValue = Array.isArray(value) ? value : value ? [value] : []
                const resValue = safeValue.map(v => this._getCheckboxOptText(v, props))
                res[fe_id] = resValue.toString()

            } else {
                //其他
                res[fe_id] = value.toString()
            }
        })
        return res
    }

    async getAll(be_id: number, page: number, pageSize: number) {

        const quest = await this.questService.findOne(be_id)
        const answers = await this.answerService.findAll(be_id, page, pageSize)
        const total = await this.answerService.count(be_id)
        const list = answers.map(answer => {
            return {
                id: answer.be_id,
                ...this._getAnswersInfo(quest, answer.answerList)
            }
        })
        return {
            list,
            total
        }
    }

    //获取单个组件的统计数据
    async getCpnsStat(be_id: number, fe_id: string) {

        //获取文卷
        const quest = await this.questService.findOne(be_id)
        const cpn = quest?.cpns.filter(c => c.fe_id === fe_id)[0]

        const { type, props } = cpn ?? {}
        //单组件的,只统计单选和多选,其他不统计
        if (type === 'questRadio' || type === 'questCheckbox') {

            //获取所有答案列表
            const total = await this.answerService.count(be_id)
            const answers = await this.answerService.findAll(be_id, 1, total)

            //累加各个值数量
            const countTotal = {}
            answers.forEach(answer => {
                const { answerList } = answer
                answerList.forEach(item => {
                    if (item.fe_id === fe_id) {
                        const value = item.value
                        const safeValue = Array.isArray(value) ? value : value ? [value] : []
                        safeValue.forEach(i => {
                            const arr = i.split(',')
                            arr.forEach(v => {
                                if (countTotal[v] == null) countTotal[v] = 0
                                countTotal[v]++
                            })
                        })
                    }
                })
            })

            //转文字
            const list: any[] = []
            for (const val in countTotal) {
                let text = ''
                if (type === 'questRadio') {
                    text = this._getRadioOptText(val, props)
                }
                if (type === 'questCheckbox') {
                    text = this._getCheckboxOptText(val, props)
                }
                list.push({ name: text, value: countTotal[val] })
            }
            return list
        }
    }
}
