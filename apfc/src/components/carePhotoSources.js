// Each content slot has a distinct stock reference. See PHOTO_SOURCES.md.
const source = (id, slug, description) => ({id, description, page:'https://www.pexels.com/photo/'+slug+'-'+id+'/', url:'https://images.pexels.com/photos/'+id+'/pexels-photo-'+id+'.jpeg?auto=compress&cs=tinysrgb&w=1200'})
export const carePhotos = {
  ultrasound: source(34779641, "ultrasound-therapy-on-shoulder-in-medical-clinic", "Shoulder ultrasound treatment example"),
  electrical: source(30483052, "physical-therapy-with-electrical-stimulation", "Electrical stimulation pads"),
  equipment: source(32543165, "close-up-of-dumbbells-in-a-modern-gym", "Exercise weights"),
  mobility: source(20860590, "bent-over-patient-examined-by-a-physiotherapist", "Mobility assessment"),
  manual: source(20860597, "physiotherapist-massaging-leg-and-hip", "Hands-on physiotherapy"),
  privacy: source(5214997, "a-patient-having-a-consultation-with-her-doctor", "Private consultation"),
  reception: source(8459996, "waiting-room-in-a-hospital", "Waiting area"),
  consultRoom: source(4266942, "a-doctor-showing-a-tablet-to-a-patient", "Consultation environment"),
  treatmentRoom: source(5619453, "interior-design-of-a-clinic", "Treatment room"),
  rehabSpace: source(20860594, "physiotherapist-instructing-patient", "Rehabilitation session"),
  gym: source(17227607, "empty-interior-of-gym", "Exercise studio"),
  wellness: source(4587377, "a-woman-exercising-with-dumbbells", "Fitness and balance"),
  desk: source(8927452, "a-woman-looking-at-a-laptop-while-working-on-a-desk", "Desk routine"),
  activity: source(24244667, "woman-exercising-with-dumbbells", "Activity goals"),
  exercise: source(5793792, "a-woman-doing-therapy", "Guided exercise"),
  visit: source(5215008, "woman-consulting-a-doctor", "Consultation preparation"),
  video: source(20860624, "patient-exercising-under-care-of-therapist", "Rehabilitation video preview cover"),
}

