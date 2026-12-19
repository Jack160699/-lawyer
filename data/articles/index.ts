import type { Article } from './types'
import caseStatus from './content/durg-court-case-status-online'
import courtMarriage from './content/court-marriage-durg-chhattisgarh'
import mutualDivorce from './content/mutual-consent-divorce-family-court-durg'
import lokAdalat from './content/lok-adalat-durg'
import succession from './content/succession-legal-heir-certificate-durg'
import consumer from './content/consumer-forum-durg-complaint'
import chooseLawyer from './content/choose-criminal-lawyer-durg-bhilai'
import maintenance from './content/maintenance-case-family-court-durg'
import notary from './content/notary-affidavit-durg-bhilai'
import propertyCheck from './content/property-buying-legal-check-bhilai'

export const articles: Article[] = [caseStatus, courtMarriage, mutualDivorce, lokAdalat, succession, consumer, chooseLawyer, maintenance, notary, propertyCheck]

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)
