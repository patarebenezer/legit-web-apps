import {
  COLOR_FLAG,
  DAYS,
  FREQUENCY,
  QUESTION_TYPE,
  IQuestionnaireAnswerType,
  IQuestionnaireSectionType,
  IQuestionnaireFormType,
  IPayloadCreateQuestionnaire,
  IPayloadSections,
  IPayloadQuestion
} from 'src/types'

export const frequencyOptions = [
  {
    id: FREQUENCY.DAILY,
    name: 'Daily'
  },
  {
    id: FREQUENCY.WEEKLY,
    name: 'Weekly'
  },
  {
    id: FREQUENCY.MONTHLY,
    name: 'Monthly'
  },
  {
    id: FREQUENCY.ONCE,
    name: 'Once'
  },
  {
    id: FREQUENCY.ALWAYS_ACTIVE,
    name: 'Always Active'
  }
]

export const repeatOnOptions = [
  {
    id: DAYS.SUN,
    name: 'Sunday'
  },
  {
    id: DAYS.MON,
    name: 'Monday'
  },
  {
    id: DAYS.TUE,
    name: 'Tuesday'
  },
  {
    id: DAYS.WED,
    name: 'Wednesday'
  },
  {
    id: DAYS.THU,
    name: 'Thursday'
  },
  {
    id: DAYS.FRI,
    name: 'Friday'
  },
  {
    id: DAYS.SAT,
    name: 'Saturday'
  }
]

export const defaultSection: IQuestionnaireSectionType = {
  name: '',
  position: 1,
  questions: []
}

export const listQuestionType = [
  {
    id: QUESTION_TYPE.MULTIPLE_CHOICE,
    name: 'Multiple Choice'
  },
  {
    id: QUESTION_TYPE.RED_YELLOW_GREEN,
    name: 'Green Yellow Red'
  },
  {
    id: QUESTION_TYPE.MULTIPLE_CHOICE_WITH_SCORE,
    name: 'Multiple Choice With Score'
  },
  {
    id: QUESTION_TYPE.OPEN_ENDED,
    name: 'Open Ended'
  },
  {
    id: QUESTION_TYPE.YES_NO,
    name: 'Yes or No'
  },
  {
    id: QUESTION_TYPE.RANGE_FLAG,
    name: 'Range Flag'
  }
]

export const defaultMultipleChoice: IQuestionnaireAnswerType[] = [
  {
    answerDesc: '',
    answerSeq: 1
  }
]

export const defaultGreenYellowRed: IQuestionnaireAnswerType[] = [
  {
    answerDesc: 'Yes',
    answerColor: COLOR_FLAG.GREEN,
    answerSeq: 1
  },
  {
    answerDesc: 'No',
    answerColor: COLOR_FLAG.YELLOW,
    answerSeq: 2
  },
  {
    answerDesc: 'Red Flag (problem is severe)',
    answerColor: COLOR_FLAG.RED,
    answerSeq: 3
  }
]

export const defaultMultipleChoiceWithScore: IQuestionnaireAnswerType[] = [
  {
    answerDesc: '',
    answerColor: COLOR_FLAG.GREEN,
    answerSeq: 1
  },
  {
    answerDesc: '',
    answerColor: COLOR_FLAG.RED,
    answerSeq: 2
  }
]

export const defaultYesNo: IQuestionnaireAnswerType[] = [
  {
    answerDesc: 'Yes',
    answerColor: COLOR_FLAG.GREEN,
    answerSeq: 1
  },
  {
    answerDesc: 'No',
    answerColor: COLOR_FLAG.RED,
    answerSeq: 2
  }
]

export const defaultRangeFlag: IQuestionnaireAnswerType[] = [
  {
    answerDesc: '',
    answerColor: 'GREEN',
    answerSeq: 1
  },
  {
    answerDesc: '',
    answerColor: 'YELLOW',
    answerSeq: 2
  },
  {
    answerDesc: '',
    answerColor: 'RED',
    answerSeq: 3
  }
]

export const setPayload = (data: IQuestionnaireFormType, isDraft: boolean): IPayloadCreateQuestionnaire => {
  return {
    id: data.id,
    name: data.name,
    departmentId: data.departmentId,
    isActive: !isDraft,
    isDraft: isDraft,
    isPermanent: data.isPermanent,
    startDate: data.startDate,
    endDate: data.endDate,
    schedules: data.schedules.map(schedule => {
      let details: number[] = []
      if (schedule.type === FREQUENCY.WEEKLY) {
        details = schedule.repeatOnDay
      } else if (schedule.type === FREQUENCY.MONTHLY) {
        details = schedule.repeatOnDate
      }
      return {
        id: schedule.id,
        type: schedule.type,
        details,
        masterWarehouseIds: schedule.masterWarehouses.map(e => e.masterWarehouseId),
        startTime: schedule.startTime,
        endTime: schedule.endTime,
        position: schedule.position
      }
    }),
    sections: data.sections.map((section): IPayloadSections => {
      return {
        id: section.id,
        name: section.name,
        position: section.position,
        questions: section.questions.map((question): IPayloadQuestion => {
          return {
            id: question.id,
            title: question.title,
            type: question.type,
            position: question.position,
            photoMinAttachment: question.photoMinAttachment ? Number(question.photoMinAttachment) : 0,
            photoMaxAttachment: question.photoMaxAttachment ? Number(question.photoMaxAttachment) : 0,
            videoMinAttachment: question.videoMinAttachment ? Number(question.videoMinAttachment) : 0,
            documentMinAttachment: question.documentMinAttachment ? Number(question.documentMinAttachment) : 0,
            documentMaxAttachment: question.documentMaxAttachment ? Number(question.documentMaxAttachment) : 0,
            answerSetting: JSON.stringify(
              question.answerSetting.map(answer => {
                if (question.type === QUESTION_TYPE.MULTIPLE_CHOICE || question.type === QUESTION_TYPE.OPEN_ENDED) {
                  return {
                    answerDesc: answer.answerDesc,
                    answerSeq: answer.answerSeq
                  }
                } else if (question.type === QUESTION_TYPE.YES_NO || question.type === QUESTION_TYPE.RED_YELLOW_GREEN) {
                  return {
                    answerDesc: answer.answerDesc,
                    answerSeq: answer.answerSeq,
                    answerColor: answer.answerColor
                  }
                } else if (question.type === QUESTION_TYPE.MULTIPLE_CHOICE_WITH_SCORE) {
                  return {
                    answerDesc: answer.answerDesc,
                    answerSeq: answer.answerSeq,
                    answerColor: answer.answerColor,
                    answerScore: Number(answer.answerScore)
                  }
                } else {
                  return {
                    answerSeq: answer.answerSeq,
                    answerColor: answer.answerColor,
                    answerMin: Number(answer.answerMin),
                    answerMax: Number(answer.answerMax)
                  }
                }
              })
            )
          }
        })
      }
    })
  }
}
