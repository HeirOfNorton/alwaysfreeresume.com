import Alpine from 'alpinejs'
import persist from '@alpinejs/persist'
import focus from '@alpinejs/focus'
import {BlankResume} from './_resumemodel.js'

window.Alpine = Alpine

Alpine.plugin(persist)
Alpine.plugin(focus)

Alpine.store('Resume', Alpine.$persist(BlankResume()).as('afr-resume-data'))

Alpine.start()

