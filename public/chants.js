'use strict';

const duplicateAudioMessage = 'This audio file has already been uploaded.';
const words = {
    'Archive all':'Αρχειοθέτηση όλων', 'All notifications archived.':'Όλες οι ειδοποιήσεις αρχειοθετήθηκαν.',
    'No notifications to archive.':'Δεν υπάρχουν ειδοποιήσεις για αρχειοθέτηση.',
    'Archive approved':'Αρχειοθέτηση εγκρίσεων',
    'Approval notifications archived.':'Οι ειδοποιήσεις έγκρισης αρχειοθετήθηκαν.',
    'No approval notifications to archive.':'Δεν υπάρχουν ειδοποιήσεις έγκρισης για αρχειοθέτηση.',
    'Edit document':'Επεξεργασία εγγράφου', 'No chanters followed yet.':'Δεν ακολουθείτε ακόμη ψάλτες.',
    'Popular downloads':'Δημοφιλείς λήψεις', 'Recent documents':'Πρόσφατα έγγραφα', 'Popular documents':'Δημοφιλή έγγραφα',
    'No downloads yet.':'Δεν υπάρχουν ακόμη λήψεις.', 'Follow by email':'Ακολούθηση μέσω email',
    'Stop email updates':'Διακοπή ενημερώσεων email', 'Chanters you follow':'Ψάλτες που ακολουθείτε',
    'Upload document folder':'Μεταφόρτωση φακέλου εγγράφων',
    'Choose a folder containing supported documents.':'Επιλέξτε φάκελο με υποστηριζόμενα έγγραφα.',
    'Shared document details':'Κοινά στοιχεία εγγράφων',
    'documents uploaded':'έγγραφα μεταφορτώθηκαν', 'uploads failed':'αποτυχημένες μεταφορτώσεις',
    'No supported documents found in this folder.':'Δεν βρέθηκαν υποστηριζόμενα έγγραφα σε αυτόν τον φάκελο.',
    'Uploaded':'Μεταφορτώθηκε', 'unsupported files skipped':'μη υποστηριζόμενα αρχεία παραλείφθηκαν',
    'This audio file is in the deleted archive.':'Αυτό το αρχείο ήχου βρίσκεται στο αρχείο διαγραμμένων.',
    'This document file is in the deleted archive.':'Αυτό το έγγραφο βρίσκεται στο αρχείο διαγραμμένων.',
    'Ask an admin to restore this file?':'Να ζητηθεί από διαχειριστή η επαναφορά του αρχείου;',
    'The file has already been restored. Open it now?':'Το αρχείο έχει ήδη επανέλθει. Άνοιγμα τώρα;',
    'Audio only':'Μόνο ήχος', 'Audio and documents (ZIP)':'Ήχος και έγγραφα (ZIP)',
    'Document only':'Μόνο έγγραφο',
    'Deleted documents':'Διαγραμμένα έγγραφα', 'Deleted archive':'Αρχείο διαγραμμένων',
    'Search deleted archive':'Αναζήτηση στο αρχείο διαγραμμένων', 'No deleted documents found.':'Δεν βρέθηκαν διαγραμμένα έγγραφα.',
    'Restore document':'Επαναφορά εγγράφου', 'Document restored.':'Το έγγραφο επανήλθε.',
    'Delete document':'Διαγραφή εγγράφου', 'Move this document to Deleted documents?':'Μετακίνηση του εγγράφου στα διαγραμμένα;',
    'Document moved to Deleted documents.':'Το έγγραφο μεταφέρθηκε στα διαγραμμένα.',
    'Link document':'Σύνδεση εγγράφου', 'Select a document':'Επιλέξτε έγγραφο', 'Document linked.':'Το έγγραφο συνδέθηκε.',
    'Preview document':'Προεπισκόπηση εγγράφου',
    'Your documents':'Τα έγγραφά σας', 'Drop a document here':'Σύρετε ένα έγγραφο εδώ',
    'Up to 20 MB per document':'Έως 20 MB ανά έγγραφο', 'Choose one document.':'Επιλέξτε ένα έγγραφο.',
    'Chant Documents':'Έγγραφα ψαλμών', 'Document file':'Αρχείο εγγράφου', 'Document title':'Τίτλος εγγράφου',
    'Year of writing':'Έτος συγγραφής', 'Chanted by':'Ψάλτης ή ψάλτες', 'Chant text':'Κείμενο ψαλμού',
    'Modes':'Ήχοι', 'Occasions':'Περιστάσεις', 'Attach a document (optional)':'Επισύναψη εγγράφου (προαιρετικά)',
    'Blank document details can inherit the track title, credits, modes, and occasions.':'Τα κενά στοιχεία του εγγράφου μπορούν να συμπληρωθούν από την ηχογράφηση.',
    'Find a recording':'Εύρεση ηχογράφησης', 'Link to a recording (optional)':'Σύνδεση με ηχογράφηση (προαιρετικά)',
    'Title or chanter':'Τίτλος ή ψάλτης', 'Select a recording':'Επιλέξτε ηχογράφηση', 'Linked recordings':'Συνδεδεμένες ηχογραφήσεις',
    'Upload document':'Μεταφόρτωση εγγράφου', 'Link recording':'Σύνδεση ηχογράφησης', 'Pending approval':'Αναμονή έγκρισης',
    'No chant documents found.':'Δεν βρέθηκαν έγγραφα ψαλμών.', 'No matching recordings.':'Δεν βρέθηκαν σχετικές ηχογραφήσεις.',
    'This document file has already been uploaded.':'Το αρχείο εγγράφου έχει ήδη μεταφορτωθεί.',
    [duplicateAudioMessage]:'Αυτό το αρχείο ήχου έχει ήδη μεταφορτωθεί.',
    'duplicates skipped':'διπλότυπα παραλείφθηκαν',
    'Select one or more':'Επιλέξτε ένα ή περισσότερα', 'Inherited from album':'Από το άλμπουμ',
    'Biography in English':'Βιογραφία στα αγγλικά', 'Biography in Greek':'Βιογραφία στα ελληνικά',
    'No biography is available yet.':'Δεν υπάρχει ακόμη διαθέσιμη βιογραφία.',
    'Enter an HTTP or HTTPS URL.':'Εισαγάγετε σύνδεσμο HTTP ή HTTPS.',
    'Edit links':'Επεξεργασία συνδέσμων', 'Image URL':'Σύνδεσμος εικόνας', 'Biography URL':'Σύνδεσμος βιογραφίας', Biography:'Βιογραφία',
    'View uploads in dashboard':'Προβολή μεταφορτώσεων στη διαχείριση',
    'Previous chanters':'Προηγούμενοι ψάλτες', 'Next chanters':'Επόμενοι ψάλτες', 'Portrait source':'Πηγή φωτογραφίας',
    'Belongs to Album':'Ανήκει σε άλμπουμ', 'Standalone recording':'Μεμονωμένη ηχογράφηση',
    'Loading your albums…':'Φόρτωση των άλμπουμ σας…', 'Could not load your albums.':'Δεν ήταν δυνατή η φόρτωση των άλμπουμ σας.',
    Description:'Περιγραφή', 'Description (optional)':'Περιγραφή (προαιρετική)',
    'Deleted recordings':'Διαγραμμένες ηχογραφήσεις', 'Deleted at':'Ημερομηνία διαγραφής', 'Deleted by':'Διαγράφηκε από',
    'Delete recording':'Διαγραφή ηχογράφησης', 'Move this recording to Deleted recordings?':'Μεταφορά στις διαγραμμένες ηχογραφήσεις;',
    'Recording moved to Deleted recordings.':'Η ηχογράφηση μεταφέρθηκε στις διαγραμμένες.',
    'Request restore':'Αίτημα επαναφοράς', 'Restore requested':'Εκκρεμεί επαναφορά', 'Restore request sent.':'Το αίτημα επαναφοράς στάλθηκε.',
    'Restore recording':'Επαναφορά ηχογράφησης', 'Recording restored.':'Η ηχογράφηση επανήλθε.',
    'Approve album':'Έγκριση άλμπουμ', 'Needs publishing':'Χρειάζεται δημοσίευση', 'Send another code':'Αποστολή νέου κωδικού',
    'Remove track':'Αφαίρεση κομματιού',
    'Search deleted recordings':'Αναζήτηση διαγραμμένων ηχογραφήσεων', 'No deleted recordings found.':'Δεν βρέθηκαν διαγραμμένες ηχογραφήσεις.',
    'Verify again to access the deleted archive.':'Επιβεβαιώστε ξανά την ταυτότητά σας για πρόσβαση στο αρχείο διαγραμμένων.',
    'We sent a new verification code.':'Στείλαμε νέο κωδικό επιβεβαίωσης.',
    'Split audio':'Διαχωρισμός ήχου', 'Cut at':'Σημείο διαχωρισμού', 'Add cut':'Προσθήκη σημείου',
    'Use current position':'Χρήση τρέχουσας θέσης', 'Remove cut':'Αφαίρεση σημείου', 'Recording duration':'Διάρκεια ηχογράφησης',
    'Use seconds or a time like 2:35.500.':'Χρησιμοποιήστε δευτερόλεπτα ή χρόνο όπως 2:35.500.',
    'Create FLAC tracks for review and keep the original recording.':'Δημιουργήστε κομμάτια FLAC προς έγκριση και διατηρήστε την αρχική ηχογράφηση.',
    'Leave at least 0.1 seconds between cuts and the recording ends.':'Αφήστε τουλάχιστον 0,1 δευτερόλεπτα ανάμεσα στα σημεία και στα άκρα της ηχογράφησης.',
    'Tracks ready for review':'Κομμάτια προς έγκριση', 'The audio splitter requires FFmpeg and ffprobe.':'Ο διαχωρισμός ήχου απαιτεί FFmpeg και ffprobe.',
    'This recording is already being split.':'Η ηχογράφηση διαχωρίζεται ήδη.', 'Audio processing timed out.':'Η επεξεργασία ήχου διήρκεσε υπερβολικά.',
    'Could not process this recording.':'Δεν ήταν δυνατή η επεξεργασία της ηχογράφησης.', 'Could not read the recording duration.':'Δεν ήταν δυνατή η ανάγνωση της διάρκειας.',
    Dashboard:'Πίνακας διαχείρισης', 'Chanters & Authors':'Ψάλτες και συνθέτες', 'Rename on recordings':'Διόρθωση ονόματος στις ηχογραφήσεις',
    Type:'Τύπος', 'Scroll table horizontally':'Οριζόντια κύλιση πίνακα',
    'Replacement name':'Νέο όνομα', 'No names found.':'Δεν βρέθηκαν ονόματα.', 'No matching recordings changed.':'Δεν άλλαξαν ηχογραφήσεις.',
    'Recordings updated':'Ηχογραφήσεις που ενημερώθηκαν',
    'Last admin edit':'Τελευταία επεξεργασία διαχειριστή',
    'Apply pending edits':'Εφαρμογή εκκρεμών αλλαγών',
    'Corrections apply immediately to matching recordings and notify their uploaders.':'Οι διορθώσεις εφαρμόζονται αμέσως στις αντίστοιχες ηχογραφήσεις και ενημερώνουν τους χρήστες που τις ανέβασαν.',
    Archive:'Αρχείο', 'Archive notification':'Αρχειοθέτηση ειδοποίησης', 'Restore notification':'Επαναφορά ειδοποίησης', 'No archived notifications.':'Δεν υπάρχουν αρχειοθετημένες ειδοποιήσεις.',
    'Flag for splitting':'Σήμανση για διαχωρισμό', 'Clear split flag':'Αφαίρεση σήμανσης διαχωρισμού',
    'Needs splitting':'Χρειάζεται διαχωρισμό', 'Flagged only':'Μόνο με σήμανση', 'No recordings flagged for splitting.':'Δεν υπάρχουν ηχογραφήσεις με σήμανση διαχωρισμού.',
    'Made by':'Δημιουργία από',
    'User manual (PDF)':'Εγχειρίδιο χρήσης (PDF, Αγγλικά)',
    Contact:'Επικοινωνία', 'Email Dimitris DEV':'Στείλτε email στον Dimitris DEV',
    'For questions about Orthodox Chants, contact Dimitris DEV.':'Για ερωτήσεις σχετικά με τους Ορθόδοξους Ύμνους, επικοινωνήστε με τον Dimitris DEV.',
    Album:'Άλμπουμ', Albums:'Άλμπουμ', 'Album title':'Τίτλος άλμπουμ', 'Upload a folder':'Μεταφόρτωση φακέλου',
    'Choose a folder':'Επιλογή φακέλου', 'Choose audio files':'Επιλογή αρχείων ήχου', 'View album':'Προβολή άλμπουμ',
    'Add tracks':'Προσθήκη κομματιών', 'Download album':'Λήψη άλμπουμ', 'Track details':'Στοιχεία κομματιών',
    'Album tracks share the same date and occasion.':'Τα κομμάτια του άλμπουμ έχουν κοινή ημερομηνία και περίσταση.',
    'Enter a mode for each track. Add an author or override the chanter as needed.':'Ορίστε ήχο για κάθε κομμάτι. Προσθέστε συνθέτη ή αλλάξτε τον ψάλτη όπου χρειάζεται.',
    'Choose at least one audio file.':'Επιλέξτε τουλάχιστον ένα αρχείο ήχου.',
    'Enter a chanter and mode for every track.':'Συμπληρώστε ψάλτη και ήχο για κάθε κομμάτι.',
    'Track exceeds the 100 MB limit.':'Το κομμάτι υπερβαίνει το όριο των 100 MB.',
    'Request access to each private track before downloading the album.':'Ζητήστε πρόσβαση σε κάθε ιδιωτικό κομμάτι πριν τη λήψη του άλμπουμ.',
    'Album download includes approved tracks.':'Η λήψη του άλμπουμ περιλαμβάνει εγκεκριμένα κομμάτια.',
    Tracks:'Κομμάτια', 'Default chanter':'Προεπιλεγμένος ψάλτης', agrypnia:'Αγρυπνία',
    'Suggest changes':'Πρόταση αλλαγών', 'Describe the changes':'Περιγράψτε τις αλλαγές', 'Send suggestion':'Αποστολή πρότασης',
    'Suggestion sent to the admin.':'Η πρόταση στάλθηκε στον διαχειριστή.', 'Suggestions are temporarily unavailable.':'Οι προτάσεις δεν είναι διαθέσιμες προσωρινά.',
    'No ratings':'Χωρίς βαθμολογίες',
    'Search by title':'Αναζήτηση με τίτλο', 'Back to top':'Επιστροφή στην κορυφή',
    'Edit recording':'Επεξεργασία ηχογράφησης',
    'Drop an audio file or folder here':'Σύρετε εδώ αρχείο ήχου ή φάκελο', 'Click or tap to choose a file':'Πατήστε για επιλογή αρχείου', 'Replace file':'Αλλαγή αρχείου',
    'Add chanter':'Προσθήκη ψάλτη', 'Remove chanter':'Αφαίρεση ψάλτη',
    'Remove file':'Αφαίρεση αρχείου', 'Up to 100 MB per track':'Έως 100 MB ανά κομμάτι', Optional:'Προαιρετικό',
    'Recording date (optional, YYYY or YYYY-MM-DD)':'Ημερομηνία ηχογράφησης (προαιρετική, ΕΕΕΕ ή ΕΕΕΕ-ΜΜ-ΗΗ)',
    'Choose one audio file.':'Επιλέξτε ένα αρχείο ήχου.', 'Choose a supported audio file.':'Επιλέξτε υποστηριζόμενο αρχείο ήχου.',
    'The audio file must be 100 MB or smaller.':'Το αρχείο ήχου πρέπει να είναι έως 100 MB.',
    'Fill in this field.':'Συμπληρώστε αυτό το πεδίο.', 'Use YYYY or YYYY-MM-DD.':'Χρησιμοποιήστε ΕΕΕΕ ή ΕΕΕΕ-ΜΜ-ΗΗ.',
    'Recording approved.':'Η ηχογράφηση εγκρίθηκε.', 'Approval response saved.':'Η απάντηση έγκρισης αποθηκεύτηκε.',
    'Autocomplete with AI':'Αυτόματη συμπλήρωση με AI', 'Choose an audio file first.':'Επιλέξτε πρώτα ένα αρχείο ήχου.',
    'Review the suggested fields before uploading.':'Ελέγξτε τα προτεινόμενα πεδία πριν από τη μεταφόρτωση.',
    'No additional details found.':'Δεν βρέθηκαν επιπλέον στοιχεία.', 'Uses the filename and entered details.':'Χρησιμοποιεί το όνομα του αρχείου και τα στοιχεία που έχετε εισαγάγει.',
    'AI autocomplete is not configured.':'Η αυτόματη συμπλήρωση με AI δεν έχει ρυθμιστεί.',
    'AI autocomplete is temporarily unavailable.':'Η αυτόματη συμπλήρωση με AI δεν είναι διαθέσιμη προσωρινά.',
    'Could not connect to the AI service.':'Δεν ήταν δυνατή η σύνδεση στην υπηρεσία AI.',
    'The AI account has no available quota.':'Ο λογαριασμός AI δεν έχει διαθέσιμο υπόλοιπο.',
    'The AI service is busy. Try again shortly.':'Η υπηρεσία AI είναι απασχολημένη. Δοκιμάστε ξανά σε λίγο.',
    'The AI service rejected the configured credentials.':'Η υπηρεσία AI απέρριψε τα διαπιστευτήρια.',
    Shortcuts:'Συντομεύσεις', Management:'Διαχείριση', Select:'Επιλέξτε',
    Pagination:'Σελιδοποίηση', 'Rows per page':'Γραμμές ανά σελίδα', All:'Όλες',
    'Double-click an editable cell.':'Κάντε διπλό κλικ σε επεξεργάσιμο κελί.', 'Edit name':'Επεξεργασία ονόματος',
    Status:'Κατάσταση', Visibility:'Ορατότητα', Actions:'Ενέργειες', 'Upload access':'Δικαίωμα μεταφόρτωσης', Allowed:'Επιτρέπεται', Suspended:'Σε αναστολή', 'No users found.':'Δεν βρέθηκαν χρήστες.',
    Author:'Συνθέτης',
    'Approve All':'Έγκριση όλων', 'Uploads approved':'Εγκρίθηκαν μεταφορτώσεις',
    'Profile image preview':'Προεπισκόπηση εικόνας προφίλ',
    'Site update available':'Υπάρχει ενημέρωση του ιστοτόπου', Reload:'Ανανέωση',
    brand:'Ορθόδοξοι Ύμνοι', archive:'Βιβλιοθήκη ελληνορθόδοξης ψαλτικής', Home:'Αρχική', Library:'Βιβλιοθήκη', Search:'Αναζήτηση', 'Sign in':'Σύνδεση', Upload:'Μεταφόρτωση', Profile:'Προφίλ', Admin:'Διαχείριση', Notifications:'Ειδοποιήσεις', 'Sign out':'Αποσύνδεση', Menu:'Μενού', Language:'Γλώσσα',
    'BYZANTINE CHANT ARCHIVE':'ΑΡΧΕΙΟ ΒΥΖΑΝΤΙΝΗΣ ΨΑΛΤΙΚΗΣ', 'Discover, listen to, and share recordings of Greek Orthodox chant.':'Ανακαλύψτε, ακούστε και μοιραστείτε ηχογραφήσεις ελληνορθόδοξης ψαλτικής.', 'Explore the library':'Εξερευνήστε τη βιβλιοθήκη', 'Featured chanters':'Επιλεγμένοι ψάλτες', 'Today’s uploads':'Σημερινές μεταφορτώσεις','Browse all':'Προβολή όλων',
    Title:'Τίτλος', Chanter:'Ψάλτης', Occasion:'Περίσταση', Mode:'Ήχος', Year:'Έτος', Date:'Ημερομηνία', Rating:'Βαθμολογία', Downloads:'Λήψεις', Uploader:'Χρήστης', 'Published date':'Ημερομηνία δημοσίευσης','No recordings found.':'Δεν βρέθηκαν ηχογραφήσεις.', Previous:'Προηγούμενη', Next:'Επόμενη','Advanced search':'Σύνθετη αναζήτηση', Any:'Όλα',
    vespers:'Εσπερινός', liturgy:'Θεία Λειτουργία', orthros:'Όρθρος', concert:'Συναυλία', other:'Άλλη', A:'Α΄', B:'Β΄', C:'Γ΄', D:'Δ΄', plA:'Πλ. Α΄', plB:'Πλ. Β΄', Varys:'Βαρύς', plD:'Πλ. Δ΄', octoechos:'Οκτάηχο', 'Additional occasions':'Επιπλέον περιστάσεις', 'Additional modes':'Επιπλέον ήχοι', 'Flag for splitting':'Επισήμανση για διαχωρισμό', 'Flagged for splitting':'Σε αναμονή διαχωρισμού', 'Uploading. Do not refresh or leave the page.':'Μεταφόρτωση. Μην ανανεώσετε ή κλείσετε τη σελίδα.', 'Uploads finished':'Η μεταφόρτωση ολοκληρώθηκε', 'Upload failed':'Η μεταφόρτωση απέτυχε', 'tracks uploaded':'κομμάτια μεταφορτώθηκαν',
    Email:'Email','Send code':'Αποστολή κωδικού', 'Verification code':'Κωδικός επιβεβαίωσης', Verify:'Επιβεβαίωση','Change email':'Αλλαγή email', Name:'Όνομα', Surname:'Επώνυμο', Age:'Ηλικία', Experience:'Εμπειρία στην ψαλτική', 'Profile image':'Εικόνα προφίλ', 'Email notifications':'Ειδοποιήσεις μέσω email','In-app notifications':'Ειδοποιήσεις στην εφαρμογή', Save:'Αποθήκευση', Settings:'Ρυθμίσεις',
    'Upload a chant':'Μεταφόρτωση ύμνου','Recording date (YYYY or YYYY-MM-DD)':'Ημερομηνία ηχογράφησης (ΕΕΕΕ ή ΕΕΕΕ-ΜΜ-ΗΗ)', 'Public recording':'Δημόσια ηχογράφηση','Audio file':'Αρχείο ήχου', Submit:'Υποβολή','Submitted for review.':'Υποβλήθηκε προς έγκριση.','Uploads are suspended.':'Οι μεταφορτώσεις έχουν ανασταλεί.',
    Play:'Αναπαραγωγή', Pause:'Παύση', Download:'Λήψη','Request download':'Αίτημα λήψης','Download request pending':'Εκκρεμεί αίτημα λήψης','Download request denied':'Το αίτημα λήψης απορρίφθηκε', Private:'Ιδιωτικό', Public:'Δημόσιο','Sign in to download':'Συνδεθείτε για λήψη', Stars:'Αστέρια', Like:'Μου αρέσει','Save rating':'Αποθήκευση αξιολόγησης',
    Follow:'Ακολουθήστε', Unfollow:'Κατάργηση ακολούθησης', Likes:'Μου αρέσει', Uploads:'Μεταφορτώσεις', 'Full profile':'Πλήρες προφίλ','Your uploads':'Οι μεταφορτώσεις σας','Download requests':'Αιτήματα λήψης','Pending review':'Εκκρεμεί έγκριση', Published:'Δημοσιευμένο', 'Proposed changes':'Προτεινόμενες αλλαγές', Approve:'Έγκριση', Decline:'Απόρριψη',
    'Admin dashboard':'Πίνακας διαχείρισης', 'View website':'Προβολή ιστοτόπου', Users:'Χρήστες', Recordings:'Ηχογραφήσεις', Publish:'Δημοσίευση', 'Propose edits':'Πρόταση αλλαγών', 'Block uploads':'Αναστολή μεταφορτώσεων','Unblock uploads':'Επαναφορά μεταφορτώσεων', Reason:'Αιτιολογία', 'Edits awaiting approval':'Αλλαγές προς έγκριση',
    'Audio player':'Πρόγραμμα αναπαραγωγής', 'Back 15 seconds':'Πίσω 15 δευτερόλεπτα', 'Forward 15 seconds':'Μπροστά 15 δευτερόλεπτα',
    'Playback position':'Θέση αναπαραγωγής', Mute:'Σίγαση', Unmute:'Κατάργηση σίγασης',
    'Mark all as read':'Επισήμανση όλων ως αναγνωσμένων','No notifications.':'Δεν υπάρχουν ειδοποιήσεις.', 'Open recording':'Άνοιγμα ηχογράφησης', 'Something went wrong.':'Παρουσιάστηκε σφάλμα.', 'Saved.':'Αποθηκεύτηκε.', Close:'Κλείσιμο', 'Close player':'Κλείσιμο αναπαραγωγέα'
};
const portraits = [
    ['Thrasyvoulos Stanitsas','Θρασύβουλος Στανίτσας','https://www.ec-patr.net/img/stanitsas1.jpg','https://www.ec-patr.net/en/psaltai/stanitsas.htm'],
    ['Panagiotis Neochoritis','Παναγιώτης Νεοχωρίτης','https://www.e-kere.gr/images/viografika/org/neohoritis.jpg','https://www.ibmf.ro/en/panagiotis-neochoritis'],
    ['Iakovos Nafpliotis','Ιάκωβος Ναυπλιώτης','https://www.ec-patr.net/images_2/naupliotis.jpg','https://www.ec-patr.net/en/psaltai/nafpliotes/',{
        bio_en:'Iakovos Nafpliotis was a chief chanter of the Great Church of Christ in Constantinople. His early recordings preserve the Patriarchal chant tradition.',
        bio_el:'Ο Ιάκωβος Ναυπλιώτης υπηρέτησε ως πρωτοψάλτης της Μεγάλης του Χριστού Εκκλησίας στην Κωνσταντινούπολη. Οι πρώιμες ηχογραφήσεις του διασώζουν την πατριαρχική ψαλτική παράδοση.'
    }],
    ['Charilaos Taliadoros','Χαρίλαος Ταλιαδώρος','https://www.orthodoxtimes.gr/wp-content/uploads/2021/01/%CF%84%CE%B1%CE%BB%CE%B9%CE%B1%CE%B4%CF%89%CC%81%CF%81%CE%BF%CF%82-1.jpg','https://www.orthodoxtimes.gr/ekoimithi-o-archon-protopsaltis-charilao/'],
    ['Chrysanthos Theodosopoulos','Χρύσανθος Θεοδοσόπουλος','https://despotato.eu/templates/yootheme/cache/0f/theodosopoulos-0f3b0372.jpeg','https://www.despotato.eu/articles/xartofylaks/xrysanthos-theodosopoulos-ton-logxais-klirosamenon-doksastiko-ton-ainon-eortis-agiou-dimitriou']
];
const modes = ['A','B','C','D','plA','plB','Varys','plD','octoechos'];
const occasions = ['vespers','liturgy','orthros','agrypnia','concert','other'];
const $ = id => document.getElementById(id);
let greek = localStorage.getItem('chant-lang') === 'el';
let session = {user:null,admin:false,notifications:[]};
let tableRequest = 0;
let playing = null;
let playerTrigger = null;
let toastTimer;
let pendingRequests = 0;
let siteVersion;
let checkingVersion = false;
const t = word => greek ? words[word] || word : ({brand:'Orthodox Chants',archive:'Greek Orthodox audio library',agrypnia:'Overnight Liturgy',octoechos:'8 Modes',A:'A′',B:'B′',C:'C′',D:'D′',plA:'Pl. A′',plB:'Pl. B′',plD:'Pl. D′'}[word] || word);
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const actionIcons = {
    search:'search', signin:'login', logout:'logout', notifications:'notifications', settings:'settings',
    upload:'cloud_upload', change:'mail_outline', follow:'person_add', play:'play_arrow', 'document-play-options':'play_arrow', 'follow-chanter':'notifications', 'approve-document':'done', request:'download',
    publish:'publish', 'approve-all':'done_all', edit:'edit', block:'manage_accounts', revision:'rule', download:'download', 'home-download':'download', read:'done_all',
    'edit-user':'edit',
    'edit-own':'edit', suggest:'rate_review',
    autocomplete:'auto_awesome',
    'upload-folder':'drive_folder_upload', 'upload-document-folder':'drive_folder_upload', 'add-tracks':'playlist_add',
    'split-flag':'flag', 'album-split-flag':'flag', 'flagged-only':'flag', 'approve-album':'playlist_add_check',
    'edit-recording-name':'edit', 'edit-name-links':'link',
    'split-audio':'content_cut',
    'notification-archive':'archive', 'archive-approved':'archive', 'archive-all':'arrow_downward', 'archive-notification':'archive', 'restore-notification':'unarchive',
    'apply-pending-edits':'done',
    'admin-names-shortcut':'badge',
    'edit-document':'edit', 'delete-document':'delete_outline', 'restore-document':'restore', 'link-recording-document':'link', 'find-recording-document':'search',
    'delete-recording':'delete_outline', 'request-restore':'restore', 'restore-recording':'restore', 'deleted-otp':'mail_outline',
    'add-chanter':'add', 'remove-chanter':'close',
};
const linkIcons = {'Chant Documents':'description', 'View album':'album', Library:'library_music', Profile:'person_outline', Admin:'admin_panel_settings', Management:'admin_panel_settings', Dashboard:'dashboard', Contact:'mail_outline', 'Deleted archive':'delete_outline', 'Explore the library':'arrow_forward', 'View website':'open_in_new'};
const formIcons = {'search-documents':'search', 'edit-document':'save', 'upload-document':'cloud_upload', 'upload-document-folder':'drive_folder_upload', 'link-document':'link', search:'search', otp:'mail_outline', verify:'verified_user', profile:'save', upload:'cloud_upload', edit:'edit', 'edit-field':'edit', 'edit-own':'save', 'edit-own-field':'save', 'edit-user':'save', block:'save', suggest:'send',
    'recording-name-links':'save','delete-document':'delete_outline','delete-recording':'delete_outline','verify-deleted':'verified_user','deleted-search':'search'};
const downloadUrl = (kind,id,withDocuments = false) => {
    const params = new URLSearchParams();
    if (greek) params.set('lang','el');
    if (withDocuments) params.set('with_documents','1');
    return '/api/v1/'+kind+'/'+id+'/download'+(params.size?'?'+params:'');
};
const icon = name => name?'<span class="material-icons button-icon" aria-hidden="true">'+name+'</span>':'';
const detailIcons = {Chanter:'person_outline','Chanted by':'person_outline',Author:'edit',Uploader:'account_circle',
    Occasion:'schedule',Occasions:'schedule',Date:'event','Published date':'event_available','Year of writing':'event',
    Downloads:'download',Description:'notes','Chant text':'subject',Visibility:'visibility'};

function detailIcon(label) {
    return label==='Mode'||label==='Modes'?'<span class="detail-clef" aria-hidden="true">&#119070;</span>':icon(detailIcons[label]);
}

function detailValue(label,value) {
    const name = esc(t(label));
    return '<span class="detail-value" title="'+name+'">'+detailIcon(label)
        +'<span class="detail-label">'+name+'</span><span>'+value+'</span></span>';
}

function detailList(details) {
    return details.filter(([,value])=>value&&value!=='undefined').map(([label,value])=>'<div class="detail-item"><dt title="'
        +esc(t(label))+'">'+detailIcon(label)+'<span class="detail-label">'+esc(t(label))+'</span></dt><dd>'+value+'</dd></div>').join('');
}

function compactDetailActions(container) {
    for (const control of container.querySelectorAll('.compact-detail-actions > :is(button,a), .chanter-slide > button:nth-child(2)')) {
        if (!control.querySelector('.button-icon')) continue;
        const label = control.querySelector('span:not(.button-icon)');
        const text = [...control.childNodes].filter(node=>node.nodeType===Node.TEXT_NODE && node.textContent.trim());
        const name = label?.textContent || text.map(node=>node.textContent).join('');
        if (!name.trim()) continue;
        control.classList.add('compact-detail-action');
        control.title = name.trim();
        for (const node of text) {
            const span = document.createElement('span');
            span.textContent = node.textContent;
            node.replaceWith(span);
        }
    }
}

const button = (label, action, primary = false, data = '') => '<button type="button" class="'+(primary?'button':'quiet')+'" data-action="'+action+'" '+data+'>'
    +icon(action==='play'&&label==='Pause'?'pause':actionIcons[action])+'<span>'+esc(t(label))+'</span></button>';
const nav = (label, path, style = '') => '<a class="'+style+'" href="'+esc(path)+'" data-nav>'
    +(style?icon(linkIcons[label]):'')+esc(t(label))+'</a>';
const field = (label, name, value = '', type = 'text', extra = '') => '<label>'+t(label)+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+extra+'></label>';
const check = (label, name, checked) => '<label class="check"><input type="checkbox" name="'+name+'" '+(checked?'checked':'')+'>'+t(label)+'</label>';
const select = (label, name, items, val = '', any = false, required = false) => '<label>'+t(label)+'<select name="'+name+'" '+(required?'required':'')+'>'
    +(any||required?'<option value="">'+t(any?'Any':'Select')+'</option>':'')
    +items.map(item=>'<option value="'+esc(item)+'" '+(String(val)===String(item)?'selected':'')+'>'+t(item)+'</option>').join('')+'</select></label>';
const form = (task, content, label, data = '') => '<form data-form="'+task+'" '+data+'><div class="grid-form">'+content+'</div><div class="row-action"><button class="button">'+icon(formIcons[task])+'<span>'+t(label)+'</span></button></div></form>';
const actions = content => '<div class="row-action">'+content+'</div>';
const heading = title => '<nav class="crumbs" aria-label="Breadcrumb">'+nav('Home','/')+(title? ' / <span aria-current="page">'+esc(t(title))+'</span>':'')+'</nav>';

function uploadRequest(url,headers,body,onProgress) {
    return new Promise((resolve,reject)=>{
        const request = new XMLHttpRequest();
        request.open('POST',url);
        request.responseType = 'json';
        for (const [name,value] of Object.entries(headers)) request.setRequestHeader(name,value);
        request.upload.addEventListener('progress',event=>{
            if (event.lengthComputable && event.total > 0) onProgress(event.loaded/event.total);
        });
        request.upload.addEventListener('load',()=>onProgress(1));
        request.addEventListener('load',()=>{
            resolve({ok:request.status>=200&&request.status<300,status:request.status,json:()=>request.response ?? {}});
        });
        const failed = ()=>reject(new Error(t('Something went wrong.')));
        request.addEventListener('error',failed);
        request.addEventListener('abort',failed);
        request.addEventListener('timeout',failed);
        request.send(body);
    });
}

async function api(path, payload, {background = false, uploadProgress} = {}) {
    const headers = {'Accept':'application/json','X-Requested-With':'XMLHttpRequest'};
    let body;
    if (payload !== undefined) {
        headers['X-CSRF-TOKEN'] = document.querySelector('meta[name=csrf-token]').content;
        if (payload instanceof FormData) body = payload;
        else { headers['Content-Type'] = 'application/json'; body = JSON.stringify(payload); }
    }
    const progress = $('request-progress');
    if (!background) {
        progress.setAttribute('aria-label',greek?'Φόρτωση':'Loading');
        pendingRequests++;
        progress.hidden = false;
    }
    try {
        const url = '/api/v1'+path;
        const result = uploadProgress ? await uploadRequest(url,headers,body,uploadProgress)
            : await fetch(url, {headers,body,method:body?'POST':'GET'});
        const data = await result.json();
        if (!result.ok) {
            const fields = data.errors ?? {};
            const error = new Error(Object.hasOwn(words,data.message)?t(data.message):greek&&!fields.code
                ?t('Something went wrong.'):Object.values(fields)[0]?.[0]||data.message||t('Something went wrong.'));
            error.fields = fields;
            error.restorePath = data.restore_path;
            error.status = result.status;
            throw error;
        }
        if(data.csrf && !background) document.querySelector('meta[name=csrf-token]').content = data.csrf;
        return data;
    } finally {
        if (!background) progress.hidden = --pendingRequests === 0;
    }
}

async function checkForSiteUpdate() {
    if (checkingVersion || document.hidden) return;
    checkingVersion = true;
    try {
        const response = await fetch('/api/v1/version', {cache:'no-store',headers:{Accept:'application/json'}});
        if (!response.ok) return;
        const {version} = await response.json();
        if (!version) return;
        siteVersion ??= version;
        $('site-update').hidden = siteVersion === version;
    } catch {
        // Retry when the site is reachable again.
    } finally {
        checkingVersion = false;
    }
}

function toast(message, issues = []) {
    const popup = $('toast');
    popup.textContent = message;
    popup.hidden = false;
    clearTimeout(toastTimer);
    if (!issues.length) {
        toastTimer = setTimeout(()=>{popup.hidden = true;}, 5500);
        return;
    }
    const list = document.createElement('ul');
    list.className = 'upload-result-issues';
    for (const issue of issues) {
        const item = document.createElement('li');
        item.textContent = issue;
        list.append(item);
    }
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'quiet upload-result-dismiss';
    close.textContent = t('Close');
    close.addEventListener('click',()=>{ popup.hidden = true; });
    popup.append(list,close);
}

function uploadIssue(error, filename = '') {
    const details = [...new Set(Object.values(error.fields ?? {}).flat().map(t))].join(' · ');
    return (filename?filename+' · ':'')+(details || error.message);
}

function finishUpload(form,message,issues = []) {
    if (form.isConnected && $('dialog').open) $('dialog').close();
    toast(message,issues);
}

function modal(title, body, compact = false) {
    $('dialog-body').querySelector('[data-split-preview]')?.pause();
    $('dialog-body').innerHTML = '<h2>'+esc(t(title))+'</h2><div class="section">'+body+'</div>';
    compactDetailActions($('dialog-body'));
    $('dialog').classList.toggle('compact-dialog',compact);
    if (!$('dialog').open) $('dialog').showModal();
    const recordingForm = $('dialog-body').querySelector('[data-form=upload],[data-form=upload-album],[data-form=upload-document],[data-form=upload-document-folder],[data-form=edit],[data-form=edit-own],[data-form=edit-own-field],[data-form=edit-field],[data-form=rename-recording-name],[data-form=recording-name-links]');
    if (recordingForm) {
        enableRecordingErrors(recordingForm);
        if (['upload','upload-album','upload-document','upload-document-folder'].includes(recordingForm.dataset.form)) {
            recordingForm.insertAdjacentHTML('afterbegin','<div class="form-upload-progress" hidden>'
                +'<p data-upload-warning role="status">'+t('Uploading. Do not refresh or leave the page.')+'</p>'
                +'<div class="upload-meter"><progress class="upload-progress" max="1" aria-label="'+t('Upload')+'"></progress>'
                +'<span class="upload-percent" aria-hidden="true"></span></div></div>');
        }
    }
    const lists = [...$('dialog-body').querySelectorAll('[data-recording-names]')];
    if (lists.length) void updateRecordingNames(lists);
}

async function updateRecordingNames(lists) {
    try {
        const names = await api('/chants/names',undefined,{background:true});
        for (const list of lists) {
            const known = [...list.options].map(option=>option.value);
            const options = new Set([...known,...names[list.dataset.recordingNames]]);
            list.innerHTML = [...options].map(name=>'<option value="'+esc(name)+'">').join('');
        }
    } catch {
        // The fields continue to accept typed names when suggestions are unavailable.
    }
}

function header() {
    document.documentElement.lang = greek?'el':'en';
    document.title = t('brand');
    if (activeUploads) updateUploadNotice();
    document.querySelectorAll('[data-text]').forEach(el=>{ el.textContent=t(el.dataset.text); });
    $('stop').ariaLabel = t('Close player');
    document.querySelector('.close').ariaLabel = t('Close');
    $('back-to-top').ariaLabel = t('Back to top');
    $('back-to-top').title = t('Back to top');
    $('links').innerHTML = '<form id="header-search" role="search"><div class="header-search-field"><input id="header-search-input"'
        +' type="search" name="title" maxlength="120" tabindex="-1" autocomplete="off" placeholder="'+t('Search by title')+'" aria-label="'+t('Search by title')+'"></div>'
        +'<button type="button" class="quiet header-search-button" data-action="quick-search" aria-expanded="false"'
        +' aria-controls="header-search-input" aria-label="'+t('Search')+'" title="'+t('Search')+'">'+icon('search')+'</button></form>'
        +'<details id="account-menu" class="account-menu"><summary class="quiet">'+icon('menu')+'<span id="account-menu-name" class="account-menu-name"></span>'
        +'<span id="notification-count" class="unread-count" hidden></span>'
        +'<span aria-hidden="true">▾</span></summary><ul class="account-list">'
        +(session.user?'<li>'+button('Notifications','notifications')+'</li><li>'+button('Settings','settings')+'</li>':'')
        +(session.admin?'<li>'+nav('Dashboard','/admin','quiet')+'</li><li>'+nav('Deleted archive','/admin/deleted','quiet')+'</li>':'')
        +(!session.admin?'<li>'+nav('Contact','/contact','quiet')+'</li>':'')
        +'<li class="menu-label">'+icon('language')+t('Language')+'</li><li>'+languageOption('en','English','flag-uk')+'</li>'
        +'<li>'+languageOption('el','Ελληνικά','flag-greece')+'</li>'
        +'<li class="account-session">'+(session.user?button('Sign out','logout'):button('Sign in','signin'))+'</li></ul></details>';
    $('shortcuts').innerHTML = '<details class="shortcut-menu"><summary aria-label="'+t('Shortcuts')+'" title="'+t('Shortcuts')+'">'
        +icon('apps')+'</summary><ul class="account-list"><li>'+nav('Library','/library','quiet')+'</li>'
        +'<li>'+nav('Chant Documents','/documents','quiet')+'</li>'
        +(session.admin?'<li>'+nav('Management','/admin','quiet')+'</li>':'')
        +(session.user?'<li>'+nav('Profile','/profile/'+session.user.id,'quiet')+'</li><li>'+button('Upload','upload')+'</li>':'')+'</ul></details>';
    updateNotificationCount();
}

function updateNotificationCount() {
    const accountName = $('account-menu-name');
    accountName.textContent = session.user?[session.user.name,session.user.surname].filter(Boolean).join(' '):t('Menu');
    accountName.title = accountName.textContent;
    const unread = session.notifications.filter(note=>!note.read_at).length;
    const badge = $('notification-count');
    badge.hidden = unread===0;
    badge.textContent = unread;
    badge.setAttribute('aria-label',unread+' '+t('Notifications'));
    const label = $('account-menu').querySelector('[data-action=notifications] span:last-child');
    if (label) label.textContent = t('Notifications')+(unread?' ('+unread+')':'');
}

function languageOption(language,label,flag) {
    const selected = language === (greek?'el':'en');
    return '<button type="button" class="quiet language-button" data-action="language" data-language="'+language
        +'" lang="'+language+'" aria-pressed="'+selected+'"><span class="language-flag '+flag+'" aria-hidden="true"></span>'
        +label+(selected?'<span class="selected-language" aria-hidden="true">✓</span>':'')+'</button>';
}
function home() {
    const section = (title,id,url)=>'<section class="section home-section"><div class="section-head"><h2>'+t(title)+'</h2>'
        +nav('Browse all',url,'quiet')+'</div><div id="'+id+'" class="home-cards"></div></section>';
    return '<section class="hero home-hero"><div><div class="eyebrow">'+t('BYZANTINE CHANT ARCHIVE')+'</div><h1>'+t('brand')+'</h1><p>'+t('Discover, listen to, and share recordings of Greek Orthodox chant.')+'</p>'+nav('Explore the library','/library','button')+'</div></section>'
        +section('Today’s uploads','records','/library')
        +section('Popular downloads','popular-recordings','/library?sort=downloads')
        +'<section class="section featured-chanters" aria-labelledby="featured-heading"><div class="section-head">'
        +'<h2 id="featured-heading">'+t('Featured chanters')+'</h2><div class="chanter-controls">'
        +'<button type="button" class="quiet" data-direction="-1" aria-controls="featured-portraits" aria-label="'+t('Previous chanters')+'" disabled>'+icon('chevron_left')+'</button>'
        +'<button type="button" class="quiet" data-direction="1" aria-controls="featured-portraits" aria-label="'+t('Next chanters')+'" disabled>'+icon('chevron_right')+'</button>'
        +'</div></div><div class="portraits" id="featured-portraits" tabindex="0" aria-labelledby="featured-heading"></div></section>'
        +section('Recent documents','recent-documents','/documents?sort=recent&public_only=1')
        +section('Popular documents','popular-documents','/documents?sort=downloads&public_only=1');
}

async function homeCollections() {
    const today = $('records');
    const popular = $('popular-recordings');
    const recentDocuments = $('recent-documents');
    const popularDocuments = $('popular-documents');
    if (!today || !popular) return;
    today.recordOptions = {today:1};
    today.homeRecords = new Map();
    const recordSection = async (container,path,empty,popularOnly = false)=>{
        const {data} = await api(path);
        if (!container.isConnected) return;
        const items = data.filter(item=>!popularOnly || Number(item.downloads)>0).slice(0,6);
        for (const item of items) today.homeRecords.set(String(item.id),item);
        container.innerHTML = items.map(homeRecordingCard).join('') || '<p class="caption">'+t(empty)+'</p>';
        compactDetailActions(container);
    };
    const documentSection = async (container,sort,empty)=>{
        const {data} = await api('/documents?public_only=1&sort='+sort);
        if (!container.isConnected) return;
        container.innerHTML = data.slice(0,6).map(homeDocumentCard).join('') || '<p class="caption">'+t(empty)+'</p>';
        compactDetailActions(container);
    };
    await Promise.all([
        recordSection(today,'/chants?today=1','No recordings found.'),
        recordSection(popular,'/chants?sort=downloads','No downloads yet.',true),
        documentSection(recentDocuments,'recent','No chant documents found.'),
        documentSection(popularDocuments,'downloads','No downloads yet.'),
    ]);
}

function homeRecordingCard(item) {
    const id = 'data-id="'+item.id+'"';
    const mode = tagLabel(item,'mode','additional_modes');
    const occasion = tagLabel(item,'occasion','additional_occasions');
    const edit = session.admin?button('Edit recording','edit',false,'data-recording="'+esc(JSON.stringify(item))+'"')
        :session.user?.id===item.user_id?ownEditButton(item,false,'Edit'):'';
    return '<article class="home-card" data-home-record="'+item.id+'"><div class="home-card-type">'+icon('audiotrack')
        +likeSummary('chant',item.id,item)+'</div>'
        +'<h3><button type="button" class="text-button" data-action="chant" '+id+'>'+esc(item.title)+'</button></h3>'
        +'<p class="home-card-credit">'+detailValue('Chanter',esc(item.chanter))+'</p>'
        +'<p class="caption detail-line">'+(mode?detailValue('Mode',esc(mode)):'')+(occasion?detailValue('Occasion',esc(occasion)):'')+'</p>'
        +'<p class="caption">'+detailValue('Downloads',String(Number(item.downloads)))+'</p>'
        +'<div class="home-card-actions compact-detail-actions">'+catalogPlayButton(item)
        +(session.user?button('Download','home-download',false,id):'')+edit+'</div></article>';
}

function homeDocumentCard(item) {
    return '<article class="home-card"><div class="home-card-type">'+icon('description')+'</div>'
        +'<h3>'+nav(item.title,'/documents?document_id='+item.id)+'</h3>'
        +(item.author?'<p class="home-card-credit">'+detailValue('Author',esc(item.author))+'</p>':'')
        +(item.modes.length?'<p class="caption">'+detailValue('Modes',esc(item.modes.map(t).join(' · ')))+'</p>':'')
        +'<p class="caption">'+detailValue('Downloads',String(Number(item.downloads)))+'</p>'
        +'<div class="home-card-actions compact-detail-actions">'+(item.tracks.length===1?recordingPlayButton(item.tracks[0]):'')
        +documentPreviewLink(item)+'<a class="quiet" href="'+downloadUrl('documents',item.id)+'">'+icon('download')+t('Download')+'</a>'
        +((session.admin || session.user?.id===item.user_id)?documentEditButton(item):'')+'</div></article>';
}

function renderFollowedChanters() {
    const panel = $('followed-chanters');
    if (!panel) return;
    panel.innerHTML = (session.followed_chanters ?? []).map(name=>'<p>'+nav(name,'/search?'
        +new URLSearchParams({chanter:name}))+' '+chanterFollowButton(name)+'</p>').join('')
        || '<p class="caption">'+t('No chanters followed yet.')+'</p>';
}

function chanterFollowButton(name) {
    if (!name) return '';
    const following = (session.followed_chanters ?? []).some(chanter=>portraitKey(chanter)===portraitKey(name));
    return button(following?'Stop email updates':'Follow by email','follow-chanter',false,
        'data-chanter="'+esc(name)+'" aria-pressed="'+following+'"');
}

async function toggleChanterFollow(control) {
    if (!session.user) { emailForm(); return; }
    const name = control.dataset.chanter;
    const key = portraitKey(name);
    control.disabled = true;
    try {
        const {following} = await api('/chanter-follows',{name,follow:control.getAttribute('aria-pressed')!=='true'});
        session.followed_chanters = (session.followed_chanters ?? []).filter(chanter=>portraitKey(chanter)!==key);
        if (following) session.followed_chanters.push(name);
        for (const button of document.querySelectorAll('[data-action=follow-chanter]')) {
            if (portraitKey(button.dataset.chanter)!==key) continue;
            button.setAttribute('aria-pressed',String(following));
            const label = t(following?'Stop email updates':'Follow by email');
            button.querySelector('span:last-child').textContent = label;
            if (button.classList.contains('compact-detail-action')) button.title = label;
        }
        if (!following && control.closest('#followed-chanters')) {
            renderFollowedChanters();
            $('followed-chanters').querySelector('a')?.focus();
        }
    } finally {
        control.disabled = false;
    }
}

function portraitKey(name) {
    return name.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('ς','σ').trim();
}

async function featuredChanters() {
    const track = $('featured-portraits');
    if (!track) return;
    let names = [];
    let links = {};
    try {
        ({chanters:names,links = {}} = await api('/featured-chanters',undefined,{background:true}));
    } catch {
        // Keep the original featured portraits available when the catalog cannot load.
    }
    if (!track.isConnected) return;
    const referenced = new Map(portraits.flatMap(portrait=>portrait.slice(0,2).map(name=>[portraitKey(name),portrait])));
    const entries = new Map();
    for (const name of names) {
        const portrait = referenced.get(portraitKey(name));
        const key = portrait ? portraitKey(portrait[0]) : portraitKey(name);
        const saved = Object.hasOwn(links,name)?links[name]:null;
        const previous = entries.get(key);
        if (!previous || (!previous.saved && saved)) entries.set(key,{name,portrait,saved});
    }
    for (const portrait of portraits.slice(0,3)) {
        const key = portraitKey(portrait[0]);
        if (!entries.has(key)) entries.set(key,{portrait});
    }
    const cards = [...entries.values()].sort((a,b)=>Number(!(a.saved?.image_url || a.portrait))-Number(!(b.saved?.image_url || b.portrait)));
    track.innerHTML = cards.map(({name,portrait,saved})=>{
        const label = portrait ? portrait[greek?1:0] : name;
        const image = saved?.image_url || portrait?.[2];
        const person = {...portrait?.[4],...saved,name:label,image_url:image,search:name ?? label,kind:'chanter'};
        const initials = label.split(/\s+/).slice(0,2).map(word=>[...word][0]).join('').toLocaleUpperCase();
        return '<article class="chanter-slide"><button type="button" class="portrait" '+personAttributes(person)+'>'
            +'<span class="portrait-placeholder" aria-hidden="true">'+esc(initials)+'</span>'
            +(image?'<img src="'+esc(image)+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">':'')
            +'<strong>'+esc(label)+'</strong></button>'+chanterFollowButton(person.search)+'</article>';
    }).join('');
    compactDetailActions(track);
    for (const photo of track.querySelectorAll('img')) {
        const hideFailedPhoto = ()=>{ photo.hidden = true; };
        photo.addEventListener('error',hideFailedPhoto,{once:true});
        if (photo.complete && !photo.naturalWidth) hideFailedPhoto();
    }
    const controls = track.parentElement.querySelector('.chanter-controls');
    const [previous,next] = controls.querySelectorAll('button');
    const updateControls = ()=>{
        previous.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    };
    for (const control of [previous,next]) {
        control.addEventListener('click',()=>{
            const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
            track.scrollBy({left:Number(control.dataset.direction)*track.clientWidth,behavior});
        });
    }
    track.addEventListener('scroll',updateControls,{passive:true});
    const observer = new ResizeObserver(()=>{
        if (track.isConnected) updateControls();
        else observer.disconnect();
    });
    observer.observe(track);
    updateControls();
}

function personAttributes(person) {
    return 'data-action="person-details" data-person="'+esc(JSON.stringify(person))+'"';
}

function personDetails(person) {
    const biography = greek?(person.bio_el || person.bio_en):(person.bio_en || person.bio_el);
    const photo = person.image_url?'<img class="biography-portrait" src="'+esc(person.image_url)+'" alt="" referrerpolicy="no-referrer">':'';
    const link = person.search ? nav('Browse all','/search?'+new URLSearchParams({chanter:person.search}),'quiet') :
        person.recording ? button('Open recording','chant',false,'data-id="'+person.recording+'"') : '';
    modal(person.name,'<div class="person-biography">'+photo
        +(biography?'<p>'+esc(biography)+'</p>':'<p class="caption">'+t('No biography is available yet.')+'</p>')
        +'</div>'+actions(link+(person.kind==='chanter'?chanterFollowButton(person.search ?? person.name):'')));
    const image = $('dialog-body').querySelector('.biography-portrait');
    if (image) {
        const hide = ()=>{ image.hidden = true; };
        image.addEventListener('error',hide,{once:true});
        if (image.complete && !image.naturalWidth) hide();
    }
}

function filters(values = {}) {
    return form('search', field('Title','title',values.title,'text','maxlength="120"')+field('Chanter','chanter',values.chanter,'text','maxlength="120"')
        +select('Mode','mode',modes,values.mode,true)+select('Occasion','occasion',occasions,values.occasion,true)
        +field('Year','year',values.year,'text','inputmode="numeric" pattern="[0-9]{4}"'),'Search');
}

function enableLiveSearch(searchForm) {
    let timer;
    const updateResults = ()=>{
        clearTimeout(timer);
        if (!searchForm.isConnected) return;
        const query = new URLSearchParams();
        for (const [field,value] of new FormData(searchForm)) {
            const term = value.trim();
            if (term && (field!=='year'||/^\d{4}$/.test(term))) query.set(field,term);
        }
        const {sort,direction} = $('records').recordOptions ?? {};
        if (sort) query.set('sort',sort);
        if (direction) query.set('direction',direction);
        history.replaceState(history.state,'',query.size?'/search?'+query:'/search');
        void run(()=>records(Object.fromEntries(query)));
    };
    const schedule = event=>{
        if (event.isComposing) return;
        clearTimeout(timer);
        tableRequest++;
        if (event.target.tagName==='SELECT') updateResults();
        else timer = setTimeout(updateResults,300);
    };
    searchForm.addEventListener('input',schedule);
    searchForm.addEventListener('compositionend',schedule);
    searchForm.addEventListener('submit',event=>{
        event.preventDefault();
        event.stopPropagation();
        updateResults();
    });
}

async function render() {
    const [page,id] = location.pathname.split('/').slice(1);
    const main = $('main');
    header();
    if (!page) { main.innerHTML = home(); await Promise.all([homeCollections(),featuredChanters()]); }
    else if (['library','search'].includes(page)) {
        const params = Object.fromEntries(new URLSearchParams(location.search));
        const title = page==='search'?'Advanced search':'Library';
        main.innerHTML = heading(title)+'<div class="section-head"><h1>'+t(title)+'</h1>'+button('Advanced search','search')+'</div>'
            +(page==='search'?'<div class="panel">'+filters(params)+'</div>':'')+'<div id="records"></div>';
        if (page==='search') enableLiveSearch(main.querySelector('[data-form=search]'));
        await records(params);
    } else if (page==='profile') {
        if (session.user) await profile(id);
        else main.innerHTML = heading('Profile')+'<h1>'+t('Profile')+'</h1>'+actions(button('Sign in','signin',true));
    }
    else if (page==='admin') {
        if (id==='deleted') await deletedRecordingsPage();
        else await dashboard(true);
    }
    else if (page==='documents') await documentsPage();
    else if (page==='album') await albumPage(id);
    else if (page==='contact') {
        main.innerHTML = heading('Contact')+'<section class="contact-panel panel"><h1>'+t('Contact')+'</h1>'
            +'<p>'+t('For questions about Orthodox Chants, contact Dimitris DEV.')+'</p>'
            +'<a class="button" href="mailto:dimitrischristodouloudev@gmail.com">'+icon('mail_outline')+t('Email Dimitris DEV')+'</a>'
            +'<p class="caption">dimitrischristodouloudev@gmail.com</p></section>';
    }
    else if (page==='chant') {
        main.innerHTML = heading('Library')+'<div id="records"></div>';
        await records({});
        await chant(id);
    }
}

const documentFileTypes = '.pdf,.doc,.docx,.odt,.rtf,.txt,.png,.jpg,.jpeg,.webp';

function documentFields(attachment = false, includeTitle = true, item = {}) {
    const tags = (label,name,options,selected = [])=>'<fieldset><legend>'+t(label)+'</legend><div class="document-tags">'+options.map(value=>
        '<label><input type="checkbox" name="'+name+'[]" value="'+esc(value)+'" '+(selected.includes(value)?'checked':'')+'>'+t(value)+'</label>').join('')+'</div></fieldset>';
    const fields = '<div class="grid-form">'
        +(attachment?field('Document file','document','','file','accept="'+documentFileTypes+'"'):'')
        +(includeTitle?field('Document title','document_title',item.title ?? '','text','maxlength="255" '+(attachment?'':'required')):'')
        +field('Author','document_author',item.author ?? '','text','maxlength="255" list="known-authors"')
        +field('Year of writing','document_year',item.writing_year ?? '','text','inputmode="numeric" pattern="[0-9]{4}"')
        +chanterFields(item.chanted_by ?? '',false,'Chanted by','document_chanted_by')
        +'<label>'+t('Chant text')+'<textarea name="document_text" maxlength="100000">'+esc(item.text ?? '')+'</textarea></label>'
        +tags('Modes','document_modes',modes,item.modes)+tags('Occasions','document_occasions',occasions,item.occasions)+'</div>';
    return attachment?'<details class="document-attachment"><summary>'+t('Attach a document (optional)')+'</summary>'
        +'<p class="caption">'+t('Blank document details can inherit the track title, credits, modes, and occasions.')+'</p>'+fields+'</details>':fields;
}

function documentEditButton(item) {
    return button('Edit document','edit-document',false,'data-id="'+item.id+'"');
}

async function editDocument(id) {
    const {data} = await api('/documents?document_id='+id);
    const item = data[0];
    if (!item) return;
    modal('Edit document',form('edit-document',
        documentFields(false,true,item)+chanterSuggestions()+authorSuggestions()
        +'<div class="document-attachment document-details">'+documentLinkedRecordings(item)+'</div>'
        +(session.user.upload_blocked?'':documentTrackPicker()),
        'Save','data-id="'+id+'"'));
}

function documentUploadDialog() {
    if (session.user.upload_blocked) {
        modal('Upload document',t('Uploads are suspended.'));
        return;
    }
    modal('Upload document',form('upload-document','<div class="upload-file document-attachment"><label class="upload-drop">'
        +icon('description')+'<strong data-document-filename>'+t('Drop a document here')+'</strong>'
        +'<span class="upload-picker-hint">'+t('Click or tap to choose a file')+'</span>'
        +'<span class="caption">'+t('Up to 20 MB per document')+'</span>'
        +'<input type="file" name="document" accept="'+documentFileTypes+'" aria-label="'+t('Document file')+'" required></label></div>'
        +documentFields()+chanterSuggestions()+authorSuggestions()+documentTrackPicker()+'<p data-recording-error class="inline-error" role="alert" hidden></p>','Submit'));
    const input = $('dialog-body').querySelector('[name=document]');
    const drop = input.closest('.upload-drop');
    const title = drop.querySelector('[data-document-filename]');
    input.addEventListener('change',()=>{
        title.textContent = input.files[0]?.name ?? t('Drop a document here');
        uploadFieldError(input,'');
    });
    drop.addEventListener('dragover',event=>{
        if (!Array.from(event.dataTransfer.types).includes('Files')) return;
        event.preventDefault();
        drop.classList.add('is-dragging');
    });
    drop.addEventListener('dragleave',event=>{
        if (!drop.contains(event.relatedTarget)) drop.classList.remove('is-dragging');
    });
    drop.addEventListener('drop',event=>{
        event.preventDefault();
        drop.classList.remove('is-dragging');
        const files = event.dataTransfer.files;
        if (files.length!==1) {
            uploadFieldError(input,t('Choose one document.'));
            return;
        }
        input.files = files;
        input.dispatchEvent(new Event('change',{bubbles:true}));
    });
}

function documentFolderDialog() {
    if (session.user.upload_blocked) {
        modal('Upload document folder',t('Uploads are suspended.'));
        return;
    }
    modal('Upload document folder',form('upload-document-folder',
        '<label class="album-picker quiet">'+icon('drive_folder_upload')+t('Choose a folder')
        +'<input type="file" data-document-folder webkitdirectory multiple aria-label="'+t('Choose a folder')+'"></label>'
        +'<p class="caption" data-folder-summary role="status">'+t('Choose a folder containing supported documents.')+'</p>'
        +'<div class="document-attachment" data-folder-documents></div>'
        +'<details class="document-attachment"><summary>'+t('Shared document details')+'</summary>'
        +documentFields(false,false)+chanterSuggestions()+authorSuggestions()+'</details>','Submit'));
    const folderForm = $('dialog-body').querySelector('[data-form=upload-document-folder]');
    const picker = folderForm.querySelector('[data-document-folder]');
    const submit = folderForm.querySelector('button:not([type])');
    submit.disabled = true;
    picker.addEventListener('change',()=>{
        const extensions = new Set(documentFileTypes.split(','));
        const files = [...picker.files].filter(file=>extensions.has(file.name.slice(file.name.lastIndexOf('.')).toLowerCase()))
            .sort((left,right)=>left.webkitRelativePath.localeCompare(right.webkitRelativePath,undefined,{numeric:true}));
        folderForm.documentFiles = files;
        const ignored = picker.files.length-files.length;
        folderForm.querySelector('[data-folder-summary]').textContent = files.length
            ?files.length+' · '+t('Chant Documents')+(ignored?' · '+ignored+' '+t('unsupported files skipped'):'')
            :t('No supported documents found in this folder.');
        folderForm.querySelector('[data-folder-documents]').innerHTML = files.map(file=>'<div class="album-track grid-form">'
            +'<strong class="album-track-head">'+esc(file.webkitRelativePath||file.name)+'</strong>'
            +field('Document title','',file.name.replace(/\.[^.]+$/,'').slice(0,255),'text','required maxlength="255" data-folder-document-title')
            +'<p class="caption" data-folder-document-status role="status"></p></div>').join('');
        submit.disabled = !files.length;
    });
}

async function submitDocumentFolder(form,values) {
    const picker = form.querySelector('[data-document-folder]');
    const progress = form.querySelector('.form-upload-progress');
    const summary = form.querySelector('[data-folder-summary]');
    const rows = [...form.querySelectorAll('.album-track')];
    const pending = form.documentFiles.map((file,index)=>({file,row:rows[index]}))
        .filter(({row})=>!row.dataset.finished);
    let uploaded = 0;
    let duplicates = 0;
    let failed = 0;
    const issues = [];
    picker.disabled = true;
    progress.hidden = false;
    setFormUploadProgress(progress,0);
    try {
        await withBackgroundUpload(async()=>{
            for (const [index,{file,row}] of pending.entries()) {
                const title = row.querySelector('[data-folder-document-title]');
                const status = row.querySelector('[data-folder-document-status]');
                const payload = new FormData();
                for (const [key,value] of values) if (key) payload.append(key,value);
                payload.set('document',file);
                payload.set('document_title',title.value.trim());
                status.className = 'caption';
                status.textContent = t('Upload')+' · '+file.name;
                try {
                    await api('/documents',payload,{background:true,uploadProgress:fraction=>
                        setFormUploadProgress(progress,(index+fraction)/pending.length)});
                    status.textContent = t('Uploaded');
                    uploaded++;
                    row.dataset.finished = 'true';
                    title.readOnly = true;
                } catch (error) {
                    await offerDuplicateRestore(error);
                    status.className = 'inline-error';
                    const issue = uploadIssue(error,file.webkitRelativePath || file.name);
                    issues.push(issue);
                    status.textContent = issue;
                    if (error.restorePath || error.fields?.document?.includes('This document file has already been uploaded.')) {
                        duplicates++;
                        row.dataset.finished = 'true';
                        title.readOnly = true;
                    } else failed++;
                }
                setFormUploadProgress(progress,(index+1)/pending.length);
            }
        });
    } catch (error) {
        issues.push(uploadIssue(error));
    } finally {
        picker.disabled = false;
        progress.hidden = true;
    }
    const result = [
        uploaded+' '+t('documents uploaded'), duplicates?duplicates+' '+t('duplicates skipped'):'',
        failed?failed+' '+t('uploads failed'):'',
    ].filter(Boolean).join(' · ');
    summary.textContent = result;
    finishUpload(form,t('Uploads finished')+' · '+result,issues);
    if (uploaded) await refreshDocuments();
}

function documentTrackPicker(required = false) {
    return '<fieldset class="document-track-picker"><legend>'+t(required?'Find a recording':'Link to a recording (optional)')+'</legend>'
        +'<label>'+t('Title or chanter')+'<input type="search" maxlength="120" data-document-query></label>'
        +button('Search','find-document-track')+'<p class="caption" data-track-search-status role="status"></p>'
        +'<label>'+t('Recording')+'<select name="chant_id" '+(required?'required':'')+'>'
        +'<option value="">'+t('Select a recording')+'</option></select></label></fieldset>';
}

async function findDocumentTrack(control) {
    const picker = control.closest('.document-track-picker');
    const query = picker.querySelector('[data-document-query]').value.trim();
    const status = picker.querySelector('[data-track-search-status]');
    const choice = picker.querySelector('select');
    if (!query) {
        picker.querySelector('[data-document-query]').focus();
        return;
    }
    control.disabled = true;
    try {
        const tracks = await api('/documents/tracks?'+new URLSearchParams({query}));
        choice.replaceChildren(new Option(t('Select a recording'), ''));
        for (const track of tracks) choice.add(new Option(track.title+' · '+track.chanter,track.id));
        status.textContent = tracks.length?'':t('No matching recordings.');
        if (tracks.length) choice.focus();
    } finally {
        control.disabled = false;
    }
}

async function chooseRecordingDownload(id) {
    const {title,documents} = await api('/chants/'+id+'/download-options');
    const audioUrl = downloadUrl('chants',id);
    if (!documents.length) {
        const download = document.createElement('a');
        download.href = audioUrl;
        download.download = '';
        download.click();
        return;
    }
    const link = (label,url)=>'<a class="quiet" href="'+esc(url)+'">'+icon('download')+esc(label)+'</a>';
    modal(title,actions(link(t('Audio only'),audioUrl)+link(t('Audio and documents (ZIP)'),downloadUrl('chants',id,true)))
        +'<h3>'+t('Document only')+'</h3><ul>'+documents.map(document=>'<li>'
            +link(document.title,downloadUrl('documents',document.id))+'</li>').join('')+'</ul>',true);
}

function canPreviewDocument(item) {
    return /\.(pdf|png|jpe?g|webp|txt)$/i.test(item.filename);
}

function documentPreviewLink(item, archived = false) {
    return canPreviewDocument(item)
        ?'<a class="quiet" target="_blank" rel="noopener" href="/api/v1/'+(archived?'admin/deleted/':'')+'documents/'+item.id+'/preview">'+icon('visibility')+t('Preview document')+'</a>'
        :'';
}

function recordingDocumentPicker(trackId) {
    return '<details class="document-attachment"><summary>'+t('Link document')+'</summary>'
        +'<div class="document-track-picker" data-recording-document-picker data-track-id="'+trackId+'">'
        +'<label>'+t('Document title')+'<input type="search" maxlength="120" data-document-title-query></label>'
        +button('Search','find-recording-document')
        +'<label>'+t('Select a document')+'<select data-document-choice><option value="">'+t('Select a document')+'</option></select></label>'
        +'<div data-selected-document-preview></div>'
        +button('Link document','link-recording-document',false,'disabled')
        +'<p class="caption" data-document-picker-status role="status"></p></div></details>';
}

async function findRecordingDocument(control) {
    const picker = control.closest('[data-recording-document-picker]');
    const title = picker.querySelector('[data-document-title-query]').value.trim();
    const params = new URLSearchParams(title?{title}:{});
    control.disabled = true;
    try {
        if (!session.admin) params.set('mine','1');
        const {data} = await api('/documents?'+params);
        const choice = picker.querySelector('[data-document-choice]');
        picker.documents = new Map(data.map(item=>[String(item.id),item]));
        choice.replaceChildren(new Option(t('Select a document'),''));
        for (const item of data) choice.add(new Option(item.title+(item.published_at?'':' · '+t('Pending approval')),item.id));
        choice.dispatchEvent(new Event('change',{bubbles:true}));
        picker.querySelector('[data-document-picker-status]').textContent = data.length?'':t('No chant documents found.');
        if (data.length) choice.focus();
    } finally {
        control.disabled = false;
    }
}

async function linkRecordingDocument(control) {
    const picker = control.closest('[data-recording-document-picker]');
    const id = picker.querySelector('[data-document-choice]').value;
    if (!id) return;
    control.disabled = true;
    try {
        await api('/documents/'+id+'/link',{chant_id:picker.dataset.trackId});
        picker.querySelector('[data-document-picker-status]').textContent = t('Document linked.');
    } finally {
        control.disabled = !picker.querySelector('[data-document-choice]').value;
    }
}

function documentDetails(item) {
    const details = [
        ['Author',item.author], ['Year of writing',item.writing_year], ['Chanted by',item.chanted_by],
        ['Modes',item.modes.map(t).join(', ')], ['Occasions',item.occasions.map(t).join(', ')],
        ['Chant text',item.text],
        ['Downloads',String(Number(item.downloads))],
    ];
    return '<dl class="detail-list">'+detailList(details.map(([label,value])=>[label,esc(value)]))+'</dl>'+documentLinkedRecordings(item);
}

function documentLinkedRecordings(item) {
    const links = item.tracks.map(track=>'<li><a href="/chant/'+track.id+'">'+esc(track.title+' · '+track.chanter)+'</a> '
        +recordingPlayButton(track)+'</li>').join('');
    return links?'<h3>'+t('Linked recordings')+'</h3><ul>'+links+'</ul>':'';
}

async function documentsPage() {
    hideCard();
    const params = new URLSearchParams(location.search);
    const allowUpload = session.user && !session.user.upload_blocked;
    const main = $('main');
    main.innerHTML = heading('Chant Documents')+'<div class="section-head"><h1 class="document-page-title">'+icon('description')+t('Chant Documents')+'</h1>'
        +(allowUpload?actions(button('Upload document','upload-document',true)+button('Upload document folder','upload-document-folder')):'')+'</div>'
        +form('search-documents',field('Document title','title',params.get('title') ?? '','search','maxlength="120"'),'Search')
        +((params.has('chant_id')||params.has('document_id'))?nav('Browse all','/documents','quiet'):'')+'<div id="document-results" class="section"></div>';
    await renderDocuments($('document-results'),params,page=>{
        const next = new URLSearchParams(params);
        next.set('page',page);
        return '/documents?'+next;
    });
}

async function ownDocuments() {
    const results = $('owner-documents');
    if (!results || location.pathname !== '/profile/'+session.user?.id) return;
    const params = new URLSearchParams(location.search);
    await renderDocuments(results,new URLSearchParams({mine:1,page:params.get('document_page') ?? 1}),page=>{
        const next = new URLSearchParams(params);
        next.set('document_page',page);
        return location.pathname+'?'+next;
    });
}

async function refreshDocuments() {
    if (location.pathname === '/documents') await documentsPage();
    else if (location.pathname === '/') await homeCollections();
    else await ownDocuments();
}

async function renderDocuments(results,params,pagePath) {
    const allowUpload = session.user && !session.user.upload_blocked;
    const {data,current_page,last_page} = await api('/documents?'+params);
    if (!results.isConnected) return;
    const pagination = (page,label)=>nav(label,pagePath(page),'quiet');
    results.innerHTML = data.length?data.map(item=>'<article class="panel document-entry" data-document-entry>'
        +'<details><summary><strong>'+esc(item.title)+'</strong>'
        +(!item.published_at?' <span class="caption">· '+t('Pending approval')+'</span>':'')+'</summary>'
        +'<div class="document-details">'+documentDetails(item)+'</div></details>'
        +'<div class="row-action compact-detail-actions">'+(item.tracks.length===1?recordingPlayButton(item.tracks[0]):
            item.tracks.length>1?button('Play','document-play-options'):'')
        +documentPreviewLink(item)
        +'<a class="quiet" href="'+downloadUrl('documents',item.id)+'">'+icon('download')+t('Download')+'</a>'
        +((session.admin || session.user?.id===item.user_id)&&allowUpload
            ?button('Link recording','link-document',false,'data-id="'+item.id+'"'):'')
        +(session.admin || session.user?.id===item.user_id
            ?documentEditButton(item)+button('Delete document','delete-document',false,'data-id="'+item.id+'" data-title="'+esc(item.title)+'"'):'')
        +(session.admin&&!item.published_at?button('Approve','approve-document',false,'data-id="'+item.id+'"'):'')
        +'</div></article>').join('')+actions((current_page>1?pagination(current_page-1,'Previous'):'')
        +(current_page<last_page?pagination(current_page+1,'Next'):'')):'<p>'+t('No chant documents found.')+'</p>';
    compactDetailActions(results);
}

function showDocumentHover(entry) {
    const details = entry.querySelector('details');
    if (details.open || cardAnchor===entry || !details.querySelector('.document-details').innerHTML) return;
    hideCard();
    cardAnchor = entry;
    showHoverCard(details.querySelector('summary'),'<strong>'+esc(details.querySelector('strong').textContent)+'</strong>'
        +'<div class="document-details">'+details.querySelector('.document-details').innerHTML+'</div>','document-hover');
}

async function records(options) {
    if (location.pathname==='/') return homeCollections();
    const box = $('records');
    if (!box) return;
    box.recordOptions = options;
    const request = ++tableRequest;
    const data = await api('/chants?'+new URLSearchParams(options));
    if (request !== tableRequest || !box.isConnected) return;
    const columns = [['Title','title'],['Chanter'],['Occasion'],['Mode'],['Date','recorded'],['Uploader'],['Likes','likes'],['Downloads','downloads'],['Published date','published_at'],['Actions']];
    box.innerHTML = '<div class="table-wrap"><table class="highlight"><thead><tr>'+columns.map(([label,key])=>'<th>'
        +(key?'<button data-sort="'+key+'">'+t(label)+(options.sort===key?(options.direction==='asc'?' ↑':' ↓'):'')+'</button>':t(label))+'</th>').join('')
        +'</tr></thead><tbody>'+(data.data.length?data.data.map(item=>'<tr><td><button class="text-button" data-action="chant" data-id="'+item.id+'">'+esc(item.title)+'</button></td><td>'+esc(item.chanter)
        +'</td><td>'+esc(tagLabel(item,'occasion','additional_occasions'))+'</td><td>'+esc(tagLabel(item,'mode','additional_modes'))+'</td><td>'+esc(item.recorded)+'</td><td>'+recordUploader(item)
        +'</td><td data-like-count="chant-'+item.id+'">'+Number(item.likes)+'</td><td>'+item.downloads+'</td><td>'+esc(item.published_at?.slice(0,10))+'</td><td>'+catalogPlayButton(item)+'</td></tr>').join('')
        :'<tr><td colspan="'+columns.length+'" class="empty">'+t('No recordings found.')+'</td></tr>')+'</tbody></table></div>'
        +(data.last_page>1?'<div class="pages">'+(data.current_page>1?'<button class="quiet" data-page="'+(data.current_page-1)+'">'+t('Previous')+'</button>':'')
        +data.current_page+' / '+data.last_page+(data.current_page<data.last_page?'<button class="quiet" data-page="'+(data.current_page+1)+'">'+t('Next')+'</button>':'')+'</div>':'');
    enableStackedTable(box.querySelector('table'));
    box.onclick = event => {
        const {sort,page} = event.target.dataset;
        if (sort) run(()=>records({...options,sort,direction:options.sort===sort&&options.direction==='asc'?'desc':'asc',page:1}));
        if (page) run(()=>records({...options,page}));
    };
}

function recordingPlayButton(item, checkAccess = false) {
    const label = playing?.id===Number(item.id)&&!$('audio').paused?'Pause':'Play';
    return button(label,'play',false,'data-id="'+item.id+'" data-title="'+esc(item.title)+'"'+(checkAccess?' data-check-access':''));
}

function catalogPlayButton(item) {
    return session.user || Number(item.public)?recordingPlayButton(item,!canAccessHomeRecording(item)):'';
}

function recordUploader(item) {
    const name = esc([item.uploader,item.uploader_surname].filter(Boolean).join(' '));
    return session.user?'<a data-uploader="'+item.user_id+'" data-nav href="/profile/'+item.user_id+'">'+name+'</a>':name;
}

function likeButton(kind,id,current) {
    const liked = [true,1,'1'].includes(current?.liked);
    return '<button class="quiet rating-like" type="button" data-action="like" data-kind="'+kind+'" data-id="'+id
        +'" aria-pressed="'+liked+'">'+icon(liked?'thumb_up':'thumb_up_off_alt')+'<span>'+t('Like')+'</span></button>';
}

function likeSummary(kind,id,data) {
    return '<span data-like-count="'+kind+'-'+id+'">'+Number(data.likes)+'</span> '+t('Likes');
}

async function saveLike(control) {
    const {kind,id} = control.dataset;
    const liked = control.getAttribute('aria-pressed')==='true';
    control.disabled = true;
    try {
        const result = await api('/ratings/'+kind+'/'+id,{liked:!liked});
        const selected = [true,1,'1'].includes(result.my_rating.liked);
        control.setAttribute('aria-pressed',String(selected));
        control.querySelector('.button-icon').textContent = selected?'thumb_up':'thumb_up_off_alt';
        document.querySelectorAll('[data-like-count="'+kind+'-'+id+'"]').forEach(element=>{ element.textContent = result.likes; });
        const homeRecord = kind==='chant'?$('records')?.homeRecords?.get(id):null;
        if (homeRecord) homeRecord.likes = result.likes;
    } finally {
        control.disabled = false;
    }
}

async function chant(id,detail = null) {
    hideCard();
    const {chant:item,playable,downloadable,grant,my_rating,people = []} = detail ?? await api('/chants/'+id);
    const own = session.user?.id===item.user_id;
    const details = detailList([
        ['Chanter',esc(item.chanter)], ['Author',esc(item.author)], ['Occasion',esc(tagLabel(item,'occasion','additional_occasions'))],
        ['Mode',esc(tagLabel(item,'mode','additional_modes'))], ['Date',esc(item.recorded)],
        ['Visibility',t(item.public?'Public':'Private')], ['Downloads',String(item.downloads)],
    ]);
    modal(item.title,'<dl class="detail-list">'+details+'</dl>'
        +(item.description?'<p class="recording-description">'+esc(item.description)+'</p>':'')
        +actions(people.filter(person=>person.kind==='chanter'||person.image_url||person.bio_en||person.bio_el).map(person=>
            '<button type="button" class="quiet" '+personAttributes({...person,recording:item.id})+'>'
                +icon('person_outline')+esc(person.name)+'</button>').join(''))
        +'<p>'+likeSummary('chant',id,item)+'</p>'
        +'<div class="row-action compact-detail-actions">'+(playable?button(playing?.id===item.id&&!$('audio').paused?'Pause':'Play','play',true,'data-id="'+id+'" data-title="'+esc(item.title)+'"'):'')
        +(session.user?(downloadable?'<a class="quiet" href="'+downloadUrl('chants',id)+'" data-action="recording-download" data-id="'+id+'">'+icon('download')+t('Download')+'</a>'
        :grant?'<span>'+t(grant==='pending'?'Download request pending':'Download request denied')+'</span>':button('Request download','request',true,'data-id="'+id+'"'))
        :'')+(session.admin?button('Edit recording','edit',false,'data-recording="'+esc(JSON.stringify(item))+'"'):own?ownEditButton(item,true):'')
        +((own||session.admin)?deleteButton(item):'')
        +(session.admin?adminRecordingExtras(item):'')
        +(playable?nav('Chant Documents','/documents?chant_id='+id,'quiet'):'')
        +(item.album_id?nav('View album','/album/'+item.album_id,'quiet'):'')
        +(session.user?button('Suggest changes','suggest',false,'data-id="'+id+'" data-title="'+esc(item.title)+'"'):'')
        +'</div>'+(session.user&&!own?'<div class="panel">'+likeButton('chant',id,my_rating)+'</div>':''));
}

function adminRecordingExtras(item) {
    const attrs = 'data-id="'+item.id+'" data-return="true"';
    const flagged = Boolean(Number(item.needs_split));
    return button('Split audio','split-audio',false,attrs)
        +button(flagged?'Clear split flag':'Flag for splitting','split-flag',false,attrs+' aria-pressed="'+flagged+'"')
        +(item.revision?button('Apply pending edits','apply-pending-edits',false,attrs):'')
        +(!item.published_at&&!item.revision?button('Publish','publish',true,attrs):'');
}

async function refreshRecordingContext(id) {
    const [,page,albumId] = location.pathname.split('/');
    const options = $('records')?.recordOptions;
    if (page==='album') await albumPage(albumId);
    else if (options) await records(options);
    await chant(id);
}

function ownEditButton(item,fromRecording = false,label = 'Edit recording') {
    return button(label,'edit-own',false,'data-recording="'+esc(JSON.stringify(item))+'" data-return="'+fromRecording+'"');
}

function deleteButton(item) {
    return button('Delete recording','delete-recording',false,'data-id="'+item.id+'" data-title="'+esc(item.title)+'"');
}

async function albumPage(id) {
    const {album,tracks,can_add,can_download} = await api('/albums/'+id);
    if (location.pathname!=='/album/'+id) return;
    const download = can_download?'<a class="button" href="'+downloadUrl('albums',id)+'">'+icon('download')+t('Download album')+'</a>'
        :session.user?'<button type="button" class="quiet" disabled>'+icon('download')+t('Download album')+'</button>':'';
    const add = can_add?button('Add tracks','add-tracks',false,'data-album="'+esc(JSON.stringify(album))+'"'):'';
    const note = can_download?'Album download includes approved tracks.':
        session.user&&tracks.some(track=>track.published_at)?'Request access to each private track before downloading the album.':'';
    $('main').innerHTML = heading('Album')+'<div class="section-head"><div><h1>'+esc(album.title)+'</h1><p class="caption">'
        +albumCaption(album)+'</p></div>'+actions(add+download)+'</div>'
        +(note?'<p class="caption">'+t(note)+'</p>':'')
        +'<div class="table-wrap"><table class="highlight"><thead><tr>'+['Title','Chanter','Occasion','Mode','Status','Actions'].map(label=>'<th scope="col">'+t(label)+'</th>').join('')
        +'</tr></thead><tbody>'+tracks.map(track=>'<tr><th scope="row">'+esc(track.title)+'</th><td>'+esc(track.chanter)
            +'</td><td>'+esc(tagLabel(track,'occasion','additional_occasions'))+'</td><td>'+esc(tagLabel(track,'mode','additional_modes'))+'</td><td>'+t(track.published_at?(track.public?'Public':'Private'):'Pending review')
            +'</td><td>'+(Number(track.public)||session.admin||session.user?.id===album.user_id
                ?catalogPlayButton({...track,user_id:album.user_id}):'')
            +(track.published_at||session.admin?button('Open recording','chant',false,'data-id="'+track.id+'"'):'')
            +(session.user?.id===album.user_id?(Number(track.needs_split)?'<span class="split-flag">'+t('Flagged for splitting')+'</span>':button('Flag for splitting','album-split-flag',false,'data-id="'+track.id+'"')):'')
            +'</td></tr>').join('')
        +'</tbody></table></div>';
    enableStackedTable($('main').querySelector('table'));
}

function enableStackedTable(table) {
    table.classList.add('stack-table');
    const headers = [...table.tHead.rows[0].cells].map(cell=>cell.textContent.replace(/ [↑↓]$/,''));
    for (const row of table.tBodies[0].rows) {
        if (row.cells.length !== headers.length) continue;
        [...row.cells].forEach((cell,index)=>{
            cell.dataset.cellLabel = headers[index];
            const content = document.createElement('div');
            content.append(...cell.childNodes);
            cell.append(content);
        });
    }
}

function albumCaption(album) {
    return [esc(t(album.occasion)),esc(album.recorded)].filter(Boolean).join(' · ');
}

async function profile(id) {
    const own = session.user?.id===Number(id);
    const showUploads = !own&&!session.admin;
    $('main').innerHTML = heading('Profile')+'<section id="profile-summary" class="panel"></section><div id="activity"></div>'
        +(own?'<section class="section"><div class="section-head"><h2>'+t('Your documents')+'</h2>'
            +(!session.user.upload_blocked?actions(button('Upload document','upload-document',true)+button('Upload document folder','upload-document-folder')):'')
            +'</div><div id="owner-documents"></div></section>':'')
        +(own?'<section class="panel"><h2>'+t('Chanters you follow')+'</h2><div id="followed-chanters"></div></section>':'')
        +(showUploads?'<section class="section"><h2>'+t('Uploads')+'</h2><div id="records"></div></section>':'')
        +(!own&&session.admin?nav('View uploads in dashboard','/admin?uploader='+encodeURIComponent(id),'quiet'):'');
    if (own) renderFollowedChanters();
    await Promise.all([profileSummary(id),own?Promise.all([profileActivity(approvalRecord()),ownDocuments()]):showUploads?records({user:id}):undefined]);
}

async function profileSummary(id) {
    const summary = $('profile-summary');
    if (!summary || location.pathname !== '/profile/'+id) return;
    const response = await api('/profiles/'+id);
    const p = response.profile;
    const own = session.user?.id===p.id;
    summary.innerHTML = (response.avatar?'<img class="profile-avatar" src="/api/v1/profiles/'+id+'/avatar" alt="">':'')
        +'<h1>'+esc([p.name,p.surname].filter(Boolean).join(' '))+'</h1>'
        +'<p>'+[p.age?t('Age')+' '+p.age:'',p.experience?esc(p.experience):''].filter(Boolean).join(' · ')+'</p>'
        +'<p>'+response.uploads+' '+t('Uploads')+' · '+likeSummary('user',id,response)+'</p>'
        +(own?actions(button('Settings','settings')):session.user?actions(button(response.following?'Unfollow':'Follow','follow',true,'data-id="'+id+'" data-follow="'+(!response.following)+'"'))+likeButton('user',id,response.my_rating):'');
}

function approvalRecord() {
    const value = new URLSearchParams(location.search).get('record');
    return /^[1-9]\d*$/.test(value ?? '') ? Number(value) : null;
}

function lastAdminEdit(value) {
    if (!value) return '—';
    const date = new Date(value.replace(' ','T')+'Z');
    const label = new Intl.DateTimeFormat(greek?'el':'en-GB',{
        dateStyle:'medium',timeStyle:'medium',timeZone:'Europe/Bucharest',hourCycle:'h23',
    }).format(date);
    return '<time datetime="'+date.toISOString()+'">'+esc(label)+'</time>';
}

function highlightApprovalRecord(container,id) {
    if (!id) return;
    const row = container.querySelector('[data-approval-record="'+id+'"]');
    if (!row) return;
    row.classList.add('approval-highlight');
    row.scrollIntoView({block:'center',inline:'nearest'});
    setTimeout(()=>row.classList.remove('approval-highlight'),5000);
}

async function profileActivity(focusRecord = null) {
    const activity = $('activity');
    if (!activity || location.pathname !== '/profile/'+session.user?.id) return;
    const uploader = [session.user.name,session.user.surname].filter(Boolean).join(' ');
    const data = await api('/activity');
    if (!activity.isConnected) return;
    activity.innerHTML = (data.albums.length?'<div class="panel"><h2>'+t('Albums')+'</h2>'+data.albums.map(album=>'<p>'+
        nav(album.title,'/album/'+album.id)+' · '+albumCaption(album)+'</p>').join('')+'</div>':'')
        +'<section class="section"><div class="section-head"><h2>'+t('Your uploads')+'</h2></div><p class="caption">'+t('Double-click an editable cell.')+'</p><div id="owner-recordings"></div></section>'
        +'<div class="panel"><h2>'+t('Download requests')+'</h2>'+data.requests.map(item=>'<p>'+esc(item.name)+' · '+esc(item.title)+'</p>'+decision('download',item.id)).join('')+'</div>'
        +(data.deleted.length?'<section class="section"><h2>'+t('Deleted recordings')+'</h2><div id="owner-deleted"></div></section>':'');
    renderOwnerRecordings(data.uploads,uploader,focusRecord);
    if (data.deleted.length) mountAdminTable('owner-deleted','Deleted recordings',[
        {label:'Title',value:item=>item.title},
        {label:'Deleted at',value:item=>item.deleted_at,cell:item=>lastAdminEdit(item.deleted_at)},
        {label:'Actions',cell:item=>item.restore_requested_at?esc(t('Restore requested')):
            button('Request restore','request-restore',false,'data-id="'+item.id+'"')},
    ],data.deleted,'No deleted recordings found.');
}

function renderOwnerRecordings(uploads,uploader,focusRecord) {
    const columns = [
        {label:'Title',value:item=>item.title,edit:'title'},
        {label:'Uploader',value:()=>uploader},
        {label:'Chanter',value:item=>item.chanter,edit:'chanter'},
        {label:'Description',value:item=>item.description,edit:'description',cell:item=>esc(descriptionPreview(item.description) || '—')},
        {label:'Author',value:item=>item.author,edit:'author'},
        {label:'Occasion',value:item=>tagLabel(item,'occasion','additional_occasions'),edit:'occasion'},
        {label:'Mode',value:item=>tagLabel(item,'mode','additional_modes'),edit:'mode'},
        {label:'Date',value:item=>item.recorded,edit:'recorded'},
        {label:'Visibility',value:item=>t(item.public?'Public':'Private'),edit:'public'},
        {label:'Status',value:item=>t(item.published_at?'Published':'Pending review')},
        {label:'Last admin edit',value:item=>item.admin_edited_at,cell:item=>lastAdminEdit(item.admin_edited_at)},
        {label:'Actions',cell:item=>{
            const id = 'data-id="'+item.id+'"';
            const title = ' data-title="'+esc(item.title)+'"';
            const playLabel = playing?.id===item.id&&!$('audio').paused?'Pause':'Play';
            return '<div class="admin-row-actions">'+button(playLabel,'play',false,id+title)
                +'<a class="quiet" href="'+downloadUrl('chants',item.id)+'" data-action="recording-download" data-id="'+item.id+'">'+icon('download')+t('Download')+'</a>'
                +ownEditButton(item,false,'Edit')+button('Suggest changes','suggest',false,id+title)+deleteButton(item)+'</div>';
        }},
    ];
    const table = mountAdminTable('owner-recordings','Your uploads',columns,uploads,'No recordings found.',focusRecord);
    highlightApprovalRecord(table,focusRecord);
    const openEditor = event=>{
        const cell = event.target.closest('[data-edit-field]');
        if (!cell) return;
        event.preventDefault();
        const {id,editField} = cell.dataset;
        const item = uploads.find(record=>record.id===Number(id));
        editRecordingField(item,editField,columns.find(column=>column.edit===editField).label,true);
    };
    table.ondblclick = openEditor;
    table.onkeydown = event=>{ if (event.key==='Enter'&&!event.target.closest('button,a')) openEditor(event); };
}

function decision(action,id) {
    return actions(button('Approve',action,true,'data-id="'+id+'" data-approve="true"')+button('Decline',action,false,'data-id="'+id+'" data-approve="false"'));
}

let adminRecords = [];
let adminUsers = [];
let adminRecordingNames = [];
let adminFlaggedOnly = false;
const adminSort = {};
const adminPage = {};
const adminPageSize = {};

function adminTable(kind, title, columns, entries, emptyMessage, focusRecord = null) {
    const sort = adminSort[kind];
    const column = columns.find(item=>item.label===sort?.label);
    const rows = column ? [...entries].sort((first,second)=>{
        const left = column.value(first) ?? '';
        const right = column.value(second) ?? '';
        return sort.direction * String(left).localeCompare(String(right),greek?'el':'en',{numeric:true});
    }) : entries;
    const size = adminPageSize[kind] ?? '10';
    const pageSize = size==='all'?Math.max(1,rows.length):Number(size);
    if (focusRecord) {
        const index = rows.findIndex(row=>row.id===focusRecord);
        if (index>=0) adminPage[kind] = Math.floor(index/pageSize)+1;
    }
    const lastPage = Math.max(1,Math.ceil(rows.length/pageSize));
    const page = Math.min(adminPage[kind] ?? 1,lastPage);
    adminPage[kind] = page;
    const first = (page-1)*pageSize;
    const visibleRows = rows.slice(first,first+pageSize);
    const sortHeader = ({label,value}) => {
        const selected = sort?.label===label;
        return '<th scope="col"'+(selected?' aria-sort="'+(sort.direction===1?'ascending':'descending')+'"':'')+'>'
            +(value?'<button type="button" data-admin-sort="'+label+'">'+t(label)+(selected?(sort.direction===1?' ↑':' ↓'):'')+'</button>':t(label))
            +'</th>';
    };

    return '<div class="table-wrap admin-table" tabindex="0" aria-label="'+t(title)+'"><table class="highlight stack-table"><thead><tr>'
        +columns.map(sortHeader).join('')+'</tr></thead><tbody>'
        +(visibleRows.length?visibleRows.map(row=>'<tr'+(['admin-recordings','owner-recordings','admin-deleted-recordings'].includes(kind)?' data-approval-record="'+row.id+'"':'')+'>'+columns.map(({value,cell,edit,label},index)=>{
            const content = cell ? cell(row) : esc(value(row) || '—');
            const shared = row.album_id && (edit==='recorded');
            const editable = edit && !shared && !(edit==='access' && row.id===session.user.id) ? ' class="editable-cell" tabindex="0" data-edit-field="'+edit+'" data-id="'+row.id
                +'" aria-label="'+esc(t(label)+': '+(value(row) || '—'))+'"' : '';
            const attributes = ' data-cell-label="'+esc(t(label))+'"'+editable;
            return index===0?'<th scope="row"'+attributes+'><div>'+content+'</div></th>':'<td'+attributes+'><div>'+content+'</div></td>';
        }).join('')+'</tr>').join('')
        :'<tr><td colspan="'+columns.length+'" class="empty">'+t(emptyMessage)+'</td></tr>')
        +'</tbody></table></div>'
        +'<div class="pages admin-pages" role="group" aria-label="'+t(title)+' · '+t('Pagination')+'">'
        +'<label class="admin-page-size">'+t('Rows per page')+'<select data-admin-page-size>'
        +['5','10','20','all'].map(value=>'<option value="'+value+'" '+(value===size?'selected':'')+'>'+(value==='all'?t('All'):value)+'</option>').join('')
        +'</select></label>'
        +(lastPage>1?'<button type="button" class="quiet" data-admin-page="'+(page-1)+'" '+(page===1?'disabled':'')+'>'+t('Previous')+'</button>'
            +'<span aria-live="polite">'+page+' / '+lastPage+'</span>'
            +'<button type="button" class="quiet" data-admin-page="'+(page+1)+'" '+(page===lastPage?'disabled':'')+'>'+t('Next')+'</button>':'')
        +'</div>';
}

let deletedSearchRequest = 0;
function deletedLock(sent = false) {
    $('main').innerHTML = heading('Deleted archive')+'<h1>'+t('Deleted archive')+'</h1>'
        +nav('Dashboard','/admin','quiet')+'<section class="panel"><p>'+t('Verify again to access the deleted archive.')+'</p>'
        +(sent?'<p>'+t('We sent a new verification code.')+'</p>'
            +form('verify-deleted',field('Verification code','code','','text','required inputmode="numeric" pattern="[0-9]{6}" autocomplete="one-time-code"'),'Verify'):'')
        +button(sent?'Send another code':'Send code','deleted-otp')+'</section>';
}

async function deletedRecordingsPage() {
    const search = new URLSearchParams(location.search).get('search') ?? '';
    $('main').innerHTML = heading('Deleted archive')+'<h1>'+t('Deleted archive')+'</h1>'
        +nav('Dashboard','/admin','quiet')+'<section class="panel">'
        +form('deleted-search',field('Search deleted archive','search',search,'search','maxlength="120"'),'Search')
        +'<h2>'+t('Deleted recordings')+'</h2><div id="admin-deleted-recordings"></div></section>'
        +'<section class="panel"><h2>'+t('Deleted documents')+'</h2><div id="admin-deleted-documents"></div></section>';
    await loadDeletedRecordings(search,approvalRecord());
}

async function loadDeletedRecordings(search,focusRecord = null) {
    const container = $('admin-deleted-recordings');
    const request = ++deletedSearchRequest;
    try {
        const {recordings,documents} = await api('/admin/deleted?'+new URLSearchParams({search}));
        if (!container?.isConnected || request!==deletedSearchRequest) return;
        const columns = [
            {label:'Title',value:item=>item.title},
            {label:'Chanter',value:item=>item.chanter},
            {label:'Author',value:item=>item.author},
            {label:'Uploader',value:item=>[item.uploader,item.uploader_surname].filter(Boolean).join(' ')},
            {label:'Deleted by',value:item=>[item.deleter,item.deleter_surname].filter(Boolean).join(' ')},
            {label:'Deleted at',value:item=>item.deleted_at,cell:item=>lastAdminEdit(item.deleted_at)},
        ];
        const restoreStatus = {label:'Status',value:item=>
            item.restore_requested_at || Number(item.duplicate_restore_count)?t('Restore requested'):'—'};
        mountAdminTable(container.id,'Deleted recordings',[
            ...columns,restoreStatus,
            {label:'Actions',cell:item=>button('Restore recording','restore-recording',false,'data-id="'+item.id+'"')},
        ],recordings,'No deleted recordings found.',focusRecord);
        mountAdminTable('admin-deleted-documents','Deleted documents',[
            ...columns,restoreStatus,{label:'Actions',cell:item=>documentPreviewLink(item,true)+button('Restore document','restore-document',false,'data-id="'+item.id+'"')},
        ],documents,'No deleted documents found.');
        highlightApprovalRecord(container,focusRecord);
    } catch (error) {
        if (!container?.isConnected || request!==deletedSearchRequest) return;
        if (error.status===423) deletedLock();
        else throw error;
    }
}

async function dashboard(initial = false) {
    if (location.pathname!=='/admin') return;
    if (!session.admin) {
        $('main').innerHTML = heading('Admin')+'<h1>'+t('Admin dashboard')+'</h1>'+actions(session.user?nav('View website','/','quiet'):button('Sign in','signin',true));
        return;
    }
    if (initial) $('main').innerHTML = heading('Admin')+'<div class="section-head"><h1>'+t('Admin dashboard')+'</h1>'+actions(
        button('Chanters & Authors','admin-names-shortcut',false,'disabled aria-controls="admin-names-section"')
        +nav('Chant Documents','/documents','quiet')+nav('Deleted archive','/admin/deleted','quiet')+nav('View website','/','quiet'))
        +'</div><div id="admin-panels"></div><section id="admin-names-section" class="section"></section>';
    const panels = $('admin-panels');
    if (!panels) return;
    const uploader = new URLSearchParams(location.search).get('uploader');
    if (uploader && !$('admin-uploader-filter')) {
        panels.insertAdjacentHTML('beforebegin','<p id="admin-uploader-filter">'+nav('Browse all','/admin','quiet')+'</p>');
    }
    const data = await api('/admin');
    if (!panels.isConnected) return;
    adminRecords = data.chants;
    adminUsers = data.users;
    adminRecordingNames = data.recording_names;
    renderAdminTables(panels,data,initial?approvalRecord():null);
    renderAdminNames($('admin-names-section'),adminRecordingNames);
    $('main').querySelector('[data-action=admin-names-shortcut]').disabled = false;
}

function renderAdminTables(panels,data,focusRecord = null) {
    if (focusRecord) adminFlaggedOnly = false;
    const uploader = Number(new URLSearchParams(location.search).get('uploader'));
    const recordings = uploader ? data.chants.filter(item=>item.user_id===uploader) : data.chants;
    const flagged = recordings.filter(item=>Number(item.needs_split));
    const names = new Map(data.users.map(user=>[user.id,[user.name,user.surname].filter(Boolean).join(' ')]));
    const status = item=>t(item.revision?'Edits awaiting approval':item.published_at?'Published':'Pending review');
    const albumApprovalRows = new Map();
    for (const item of adminFlaggedOnly ? flagged : recordings) {
        if (item.album_id && !item.published_at && !item.revision && !albumApprovalRows.has(item.album_id)) {
            albumApprovalRows.set(item.album_id,item.id);
        }
    }
    const recordingColumns = [
        {label:'Title',value:item=>item.title,edit:'title',cell:item=>esc(item.title)+(Number(item.needs_split)?
            '<span class="split-flag">'+icon('flag')+t('Needs splitting')+'</span>':'')
            +(!item.published_at?'<span class="publish-status">'+t('Needs publishing')+'</span>':'')},
        {label:'Uploader',value:item=>names.get(item.user_id),cell:item=>nav(names.get(item.user_id) || '—','/profile/'+item.user_id)},
        {label:'Description',value:item=>item.description,edit:'description',cell:item=>esc(descriptionPreview(item.description) || '—')},
        {label:'Author',value:item=>item.author,edit:'author'},
        {label:'Chanter',value:item=>item.chanter,edit:'chanter'},
        {label:'Occasion',value:item=>tagLabel(item,'occasion','additional_occasions'),edit:'occasion'},
        {label:'Mode',value:item=>tagLabel(item,'mode','additional_modes'),edit:'mode'},
        {label:'Date',value:item=>item.recorded,edit:'recorded'},
        {label:'Visibility',value:item=>t(item.public?'Public':'Private'),edit:'public'},
        {label:'Status',value:status},
        {label:'Published date',value:item=>item.published_at?.slice(0,10)},
        {label:'Last admin edit',value:item=>item.admin_edited_at,cell:item=>lastAdminEdit(item.admin_edited_at)},
        {label:'Actions',cell:item=>{
            const playLabel = playing?.id===item.id&&!$('audio').paused?'Pause':'Play';
            const isFlagged = Boolean(Number(item.needs_split));
            const action = (label, name, primary = false, attrs = '', id = item.id) =>
                button(label,name,primary,'title="'+esc(t(label))+'" data-id="'+id+'" '+attrs);
            const title = 'data-title="'+esc(item.title)+'"';
            const menuLabel = esc(t('Actions')+' · '+item.title);
            return '<details class="admin-recording-menu"><summary class="quiet" aria-label="'+menuLabel+'" title="'+menuLabel+'">'
                +icon('more_vert')+'</summary><div class="admin-row-actions admin-recording-actions">'+action(playLabel,'play',false,title)
                +'<a class="quiet" href="'+downloadUrl('chants',item.id)+'" data-action="recording-download" data-id="'+item.id+'" title="'+esc(t('Download'))+'">'+icon('download')+'<span>'+esc(t('Download'))+'</span></a>'
                +action('Edit recording','edit')
                +action('Split audio','split-audio')
                +action('Delete recording','delete-recording',false,title)
                +(item.revision?action('Apply pending edits','apply-pending-edits'):'')
                +action(isFlagged?'Clear split flag':'Flag for splitting','split-flag',false,'aria-pressed="'+isFlagged+'"')
                +(item.album_id && albumApprovalRows.get(item.album_id)===item.id?action('Approve album','approve-album',true,'',item.album_id):'')
                +(!item.published_at&&!item.revision?action('Publish','publish',true):'')+'</div></details>';
        }},
    ];
    const userColumns = [
        {label:'Name',value:user=>names.get(user.id),edit:'name'},
        {label:'Email',value:user=>user.email},
        {label:'Upload access',value:user=>t(user.upload_blocked?'Suspended':'Allowed'),edit:'access'},
        {label:'Actions',cell:user=>'<div class="admin-row-actions">'+nav('Profile','/profile/'+user.id,'quiet')
            +button('Edit name','edit-user',false,'data-id="'+user.id+'"')
            +(user.id===session.user.id?'':button(user.upload_blocked?'Unblock uploads':'Block uploads','block',false,
                'data-id="'+user.id+'" data-block="'+(!user.upload_blocked)+'"'))+'</div>'},
    ];
    const canApproveAll = data.chants.some(item=>!item.published_at&&!item.revision);
    panels.innerHTML = '<p class="caption">'+t('Double-click an editable cell.')+'</p><section class="section"><div class="section-head"><h2>'+t('Recordings')+'</h2>'
        +'<div class="admin-row-actions">'+button(t('Flagged only')+' ('+flagged.length+')','flagged-only',false,'aria-pressed="'+adminFlaggedOnly+'"')
        +button('Approve All','approve-all',true,canApproveAll?'':'disabled')+'</div></div><div id="admin-recordings"></div></section>'
        +'<section class="section"><div class="section-head"><h2>'+t('Users')+'</h2></div><div id="admin-users"></div></section>';
    for (const [target,title,columns,entries,empty] of [
        ['admin-recordings','Recordings',recordingColumns,adminFlaggedOnly?flagged:recordings,
            adminFlaggedOnly?'No recordings flagged for splitting.':'No recordings found.'],
        ['admin-users','Users',userColumns,data.users,'No users found.'],
    ]) {
        const record = target==='admin-recordings'?focusRecord:null;
        const table = mountAdminTable(target,title,columns,entries,empty,record);
        highlightApprovalRecord(table,record);
        const openEditor = event=>{
            const cell = event.target.closest('[data-edit-field]');
            if (!cell) return;
            event.preventDefault();
            const {id,editField} = cell.dataset;
            if (target==='admin-users') {
                const user = entries.find(item=>item.id===Number(id));
                if (editField==='name') editUserName(user);
                if (editField==='access' && user.id!==session.user.id) moderateUploads(id,!user.upload_blocked);
                return;
            }
            editRecordingField(entries.find(item=>item.id===Number(id)),editField,columns.find(item=>item.edit===editField).label);
        };
        table.ondblclick = openEditor;
        table.onkeydown = event=>{ if (event.key==='Enter') openEditor(event); };
    }
}

function mountAdminTable(target,title,columns,entries,empty,focusRecord = null) {
    const table = $(target);
    const render = (record = null)=>{
        table.innerHTML = adminTable(target,title,columns,entries,empty,record);
    };
    render(focusRecord);
    table.onchange = event=>{
        if (!event.target.matches('[data-admin-page-size]')) return;
        adminPageSize[target] = event.target.value;
        adminPage[target] = 1;
        render();
        table.querySelector('[data-admin-page-size]').focus({preventScroll:true});
    };
    table.onclick = event=>{
        const pageButton = event.target.closest('[data-admin-page]');
        if (pageButton) {
            adminPage[target] = Number(pageButton.dataset.adminPage);
            render();
            (table.querySelector('[data-admin-page]:enabled') ?? table.querySelector('.admin-table')).focus({preventScroll:true});
            return;
        }
        const label = event.target.closest('[data-admin-sort]')?.dataset.adminSort;
        if (!label) return;
        const previous = adminSort[target];
        adminSort[target] = {label,direction:previous?.label===label?-previous.direction:1};
        adminPage[target] = 1;
        render();
        table.querySelector('[data-admin-sort="'+label+'"]').focus({preventScroll:true});
    };
    return table;
}

function renderAdminNames(section,names) {
    const entries = names.map((entry,index)=>({...entry,id:index}));
    const columns = [
        {label:'Name',value:item=>item.name,edit:'name'},
        {label:'Type',value:item=>t(item.kind==='chanter'?'Chanter':'Author')},
        {label:'Recordings',value:item=>item.recordings},
        {label:'Actions',cell:item=>actions(button('Rename on recordings','edit-recording-name',false,
            'data-kind="'+item.kind+'" data-name="'+esc(item.name)+'" data-count="'+item.recordings+'"')
            +button('Edit links','edit-name-links',false,'data-kind="'+item.kind+'" data-name="'+esc(item.name)+'"'))},
    ];
    section.innerHTML = '<div class="section-head"><h2 tabindex="-1">'+t('Chanters & Authors')+'</h2></div><p class="caption">'
        +t('Corrections apply immediately to matching recordings and notify their uploaders.')+'</p><div id="admin-recording-names"></div>';
    const table = mountAdminTable('admin-recording-names','Chanters & Authors',columns,entries,'No names found.');
    const open = event=>{
        const cell = event.target.closest('[data-edit-field]');
        if (!cell) return;
        event.preventDefault();
        const item = entries[Number(cell.dataset.id)];
        editRecordingName(item.kind,item.name,item.recordings);
    };
    table.ondblclick = open;
    table.onkeydown = event=>{ if (event.key==='Enter') open(event); };
}

function editRecordingNameLinks(kind,name) {
    const item = adminRecordingNames.find(entry=>entry.kind===kind && entry.name===name);
    modal('Edit links','<p class="caption">'+esc(name)+'</p>'+form('recording-name-links',
        field('Image URL','image_url',item.image_url,'url','maxlength="2048" pattern="https?://.+"')
        +field('Biography URL','bio_url',item.bio_url,'url','maxlength="2048" pattern="https?://.+"')
        +'<label>'+t('Biography in English')+'<textarea name="bio_en" maxlength="4000" rows="4">'+esc(item.bio_en)+'</textarea></label>'
        +'<label>'+t('Biography in Greek')+'<textarea name="bio_el" maxlength="4000" rows="4">'+esc(item.bio_el)+'</textarea></label>',
        'Save','data-kind="'+kind+'" data-name="'+esc(name)+'"'),true);
}

function editRecordingName(kind,name,count) {
    const names = adminRecordingNames.filter(item=>item.kind===kind).map(item=>item.name);
    if (kind==='chanter') names.push(...portraits.flatMap(portrait=>portrait.slice(0,2)));
    const options = [...new Set(names)].filter(option=>option!==name)
        .sort((left,right)=>left.localeCompare(right,greek?'el':'en'))
        .map(option=>'<option value="'+esc(option)+'">').join('');
    const description = '<p class="caption">'+t(kind==='author'?'Author':'Chanter')+' · '+esc(name)
        +' · '+Number(count)+' '+t('Recordings')+'</p><p class="caption">'
        +t('Corrections apply immediately to matching recordings and notify their uploaders.')+'</p>';
    modal('Rename on recordings',description+form('rename-recording-name',
        field('Replacement name','replacement',name,'text','required maxlength="255" list="recording-name-suggestions" autocomplete="off"')
        +'<datalist id="recording-name-suggestions">'+options+'</datalist>'
        +'<input type="hidden" name="name" value="'+esc(name)+'">','Save','data-kind="'+kind+'"'),true);
    const input = $('dialog-body').querySelector('[name=replacement]');
    input.focus();
    input.select();
}

function splitTimestamp(seconds) {
    const total = Math.round(seconds * 1000);
    const minutes = Math.floor(total / 60000);
    const remainder = String(Math.floor(total / 1000) % 60).padStart(2,'0');
    return minutes+':'+remainder+'.'+String(total % 1000).padStart(3,'0');
}

function parseSplitTimestamp(text) {
    const parts = text.trim().replace(',','.').split(':');
    if (parts.length>3 || !/^\d+(?:\.\d{1,3})?$/.test(parts.at(-1))) return NaN;
    const seconds = Number(parts.pop());
    if (parts.length && (seconds>=60 || parts.some(part=>!/^\d+$/.test(part)))) return NaN;
    if (parts.length===2 && Number(parts[1])>=60) return NaN;
    return parts.reduce((total,part)=>total*60+Number(part),0)*60+seconds;
}

async function splitAudioDialog(id) {
    const {title,duration} = await api('/admin/chants/'+id+'/split');
    if (location.pathname!=='/admin') return;
    modal('Split audio','<p class="caption">'+esc(title)+' · '+t('Recording duration')+' '+splitTimestamp(duration)+'</p>'
        +'<audio data-split-preview controls preload="metadata" src="/api/v1/chants/'+id+'/stream"></audio>'
        +'<form data-form="split-recording" data-id="'+id+'" data-duration="'+duration+'" class="split-form">'
        +'<p class="caption">'+t('Create FLAC tracks for review and keep the original recording.')+'</p>'
        +'<div class="split-cut-list"></div><p class="caption">'+t('Use seconds or a time like 2:35.500.')+'</p>'
        +'<div class="row-action"><button type="button" class="quiet" data-add-cut>'+icon('add')+t('Add cut')+'</button>'
        +'<button type="button" class="quiet" data-use-position>'+icon('my_location')+t('Use current position')+'</button></div>'
        +'<p class="inline-error" data-split-error role="alert" hidden></p>'
        +'<div class="row-action"><button type="submit" class="button">'+icon('content_cut')+'<span>'+t('Split audio')+'</span></button></div></form>');
    const preview = $('dialog-body').querySelector('[data-split-preview]');
    const form = $('dialog-body').querySelector('.split-form');
    const cuts = form.querySelector('.split-cut-list');
    const addCut = (value = '',focus = true)=>{
        if (cuts.children.length>=24) return;
        cuts.insertAdjacentHTML('beforeend','<div class="split-cut">'+field('Cut at','cuts',value,'text','required placeholder="2:35.500"')
            +'<button type="button" class="quiet" aria-label="'+t('Remove cut')+'" title="'+t('Remove cut')+'">'+icon('close')+'</button></div>');
        const row = cuts.lastElementChild;
        row.querySelector('button').onclick=()=>{
            if (cuts.children.length>1) row.remove();
            else row.querySelector('input').value = '';
        };
        if (focus) row.querySelector('input').focus();
    };
    addCut('',false);
    preview.addEventListener('play',()=>$('audio').pause());
    $('dialog').addEventListener('close',()=>preview.pause(),{once:true});
    form.querySelector('[data-add-cut]').onclick=()=>addCut();
    form.querySelector('[data-use-position]').onclick=()=>{
        const value = splitTimestamp(preview.currentTime);
        const blank = [...cuts.querySelectorAll('input')].find(field=>!field.value.trim());
        if (blank) { blank.value = value; blank.focus(); }
        else addCut(value);
    };
}

async function submitRecordingSplit(form,values) {
    const errorBox = form.querySelector('[data-split-error]');
    errorBox.hidden = true;
    const cuts = values.getAll('cuts').map(parseSplitTimestamp).sort((a,b)=>a-b);
    const duration = Number(form.dataset.duration);
    if (cuts.some((cut,index)=>!Number.isFinite(cut)||cut-(cuts[index-1]??0)<0.1||duration-cut<0.1)) {
        errorBox.textContent = t('Leave at least 0.1 seconds between cuts and the recording ends.');
        errorBox.hidden = false;
        return;
    }
    try {
        const {tracks} = await api('/admin/chants/'+form.dataset.id+'/split',{cuts});
        if (form.isConnected) $('dialog').close();
        toast(t('Tracks ready for review')+' · '+tracks.length);
        await dashboard();
    } catch (error) {
        const message = error.fields?.cuts?.[0] ?? error.message;
        errorBox.textContent = Object.hasOwn(words,message)?t(message):message;
        errorBox.hidden = false;
    }
}

function additionalTags(item,key) {
    const value = item[key];
    return Array.isArray(value) ? value : value ? JSON.parse(value) : [];
}

function tagLabel(item,primary,additional) {
    return [...new Set([item[primary],...additionalTags(item,additional)].filter(Boolean))].map(t).join(', ');
}

function tagPicker(label,name,choices,primaryName = '',primary = '',additional = [],fixed = '') {
    const selected = [...new Set([fixed,primary,...additional].filter(Boolean))];
    const current = name==='additional_occasions'?(fixed || primary):'';
    const selection = selected.filter(value=>value!==current);
    return '<details class="tag-picker" data-tag-name="'+name+'" data-fixed-tag="'+fixed+'">'
        +'<summary><span>'+t(label)+' <span class="tag-current">'+(current?'('+t(current)+')':'')+'</span></span>'
        +'<span class="tag-selection">'+(selection.map(t).join(', ') || (!current?t('Select one or more'):''))+'</span></summary>'
        +(primaryName?'<input type="hidden" data-primary-tag name="'+primaryName+'" value="'+esc(primary)+'">':'')
        +'<fieldset aria-label="'+t(label)+'">'+choices.map(value=>'<label><input type="checkbox" name="'+name+'[]" value="'+value+'"'
            +(selected.includes(value)?' checked':'')+(fixed===value?' disabled':'')+'>'+t(value)
            +' <small'+(fixed===value?'':' hidden')+'>'+t('Inherited from album')+'</small></label>').join('')+'</fieldset></details>';
}

function updateTagPicker(picker) {
    const primary = picker.querySelector('[data-primary-tag]');
    const selected = [...picker.querySelectorAll('input:checked')].map(input=>input.value);
    if (primary && !selected.includes(primary.value)) primary.value = selected[0] ?? '';
    const values = primary?.value?[primary.value,...selected.filter(value=>value!==primary.value)]:selected;
    const current = picker.dataset.tagName==='additional_occasions'?(picker.dataset.fixedTag || primary?.value):'';
    picker.querySelector('.tag-current').textContent = current?'('+t(current)+')':'';
    picker.querySelector('.tag-selection').textContent = values.filter(value=>value!==current).map(t).join(', ')
        || (!current?t('Select one or more'):'');
    if (primary) uploadFieldError(primary,'');
}

function setFixedTag(picker,value,standalone = []) {
    const primary = picker.querySelector('[data-primary-tag]');
    const previous = picker.dataset.fixedTag;
    picker.dataset.fixedTag = value;
    for (const box of picker.querySelectorAll('input[type=checkbox]')) {
        if (box.value===previous && !standalone.includes(previous)) box.checked = false;
        box.disabled = box.value===value;
        box.closest('label').querySelector('small').hidden = !box.disabled;
        if (box.disabled) box.checked = true;
    }
    if (primary) primary.value = value || standalone[0] || '';
    updateTagPicker(picker);
}

function descriptionPreview(value) {
    const characters = [...(value ?? '')];
    return characters.length>140 ? characters.slice(0,140).join('')+'…' : value;
}

function descriptionField(name,value = '') {
    return '<label class="description-field">'+t('Description (optional)')+'<textarea name="'+name+'" rows="3" maxlength="2000">'+esc(value)+'</textarea></label>';
}

function recordingField(key,item) {
    switch(key) {
        case 'title': return field('Title','title',item.title,'text','required maxlength="255"');
        case 'description': return descriptionField('description',item.description);
        case 'author': return field('Author','author',item.author,'text','maxlength="255" list="known-authors"')
            +authorSuggestions();
        case 'chanter': return chanterFields(item.chanter)+chanterSuggestions();
        case 'occasion': return tagPicker('Occasion','additional_occasions',occasions,'occasion',item.occasion,additionalTags(item,'additional_occasions'),item.album_id?item.occasion:'');
        case 'mode': return tagPicker('Mode','additional_modes',modes,'mode',item.mode,additionalTags(item,'additional_modes'));
        case 'recorded': return field('Recording date (optional, YYYY or YYYY-MM-DD)','recorded',item.recorded,'text',
            'pattern="[0-9]{4}(-[0-9]{2}-[0-9]{2})?"'+(item.album_id?' readonly':''));
        case 'public': {
            const isPublic = [true,1,'1'].includes(item.public ?? true);
            return '<div class="visibility-control"><span class="visibility-label">'+t('Visibility')+'</span>'
                +'<input type="hidden" name="public" value="'+(isPublic?'1':'0')+'">'
                +'<button type="button" class="visibility-switch" role="switch" aria-label="'+t('Public recording')+'" aria-checked="'+isPublic+'" data-action="visibility">'
                +'<span class="switch-track" aria-hidden="true"></span><span class="switch-state" aria-hidden="true">'+t(isPublic?'Public':'Private')+'</span></button></div>';
        }
    }
}

function chanterInput(value = '', required = false, removable = false) {
    return '<div class="chanter-input"><input data-chanter-name type="text" value="'+esc(value)+'" maxlength="255" list="known-chanters" aria-label="'+t('Chanter')
        +'" '+(required?'required':'placeholder="'+t('Optional')+'"')+'>'
        +(removable?'<button type="button" class="quiet" data-action="remove-chanter" aria-label="'+t('Remove chanter')+'">'+icon('close')+'</button>':'')+'</div>';
}

function chanterFields(value = '', required = true, label = 'Chanter', fieldName = 'chanter') {
    const names = value?.split(',').map(name=>name.trim()).filter(Boolean);
    return '<div class="chanter-field"><span class="visibility-label">'+t(label)+'</span><input type="hidden" name="'+fieldName+'" value="'+esc(value)+'">'
        +'<div class="chanter-inputs">'+(names?.length?names:['']).map((name,index)=>chanterInput(name,required&&index===0,index>0)).join('')+'</div>'
        +button('Add chanter','add-chanter')+'</div>';
}

function authorSuggestions() {
    return '<datalist id="known-authors" data-recording-names="author"></datalist>';
}

function chanterSuggestions() {
    return '<datalist id="known-chanters" data-recording-names="chanter">'+portraits.flatMap(p=>p.slice(0,2)).map(p=>'<option value="'+esc(p)+'">').join('')+'</datalist>';
}

function syncChanterFields(container) {
    const input = container.querySelector('input[type=hidden]');
    input.value = [...container.querySelectorAll('[data-chanter-name]')].map(field=>field.value.trim()).filter(Boolean).join(', ');
    input.dispatchEvent(new Event('input',{bubbles:true}));
}

function metadata(item={}) {
    return ['title','description','author','chanter','occasion','mode','recorded','public'].map(key=>recordingField(key,item)).join('');
}

function editRecordingField(item,key,label,own = false) {
    modal(label,form(own?'edit-own-field':'edit-field',recordingField(key,item),'Save','data-id="'+item.id+'"'),true);
}

function editUserName(user) {
    modal('Edit name',form('edit-user',field('Name','name',user.name,'text','required maxlength="100"')
        +field('Surname','surname',user.surname,'text','maxlength="100"'),'Save','data-id="'+user.id+'"'),true);
}

function moderateUploads(id,blocked) {
    modal(blocked?'Block uploads':'Unblock uploads',form('block',field('Reason','reason','','text','required'),
        'Save','data-id="'+id+'" data-block="'+blocked+'"'),true);
}

async function showNotifications(archive = false,page = 1) {
    session = await api('/session');
    updateNotificationCount();
    const data = archive?await api('/notifications/archive?page='+page):{data:session.notifications,current_page:1,last_page:1};
    if (archive && page>data.last_page) return showNotifications(true,data.last_page);
    const content = notificationContent(data,archive);
    modal(archive?'Archive':'Notifications',archive?content:'<div data-live-notifications>'+content+'</div>');
}

function notificationContent(data,archive = false) {
    const toolbar = '<div class="notification-toolbar" role="group" aria-label="'+esc(t('Notifications'))+'">'
        +button('Notifications','notifications',!archive,'aria-pressed="'+(!archive)+'"')
        +button('Archive','notification-archive',archive,'aria-pressed="'+archive+'"')
        +(!archive?button('Archive approved','archive-approved')+button('Archive all','archive-all')
            +(data.data.length?button('Mark all as read','read'):''):'')+'</div>';
    const items = data.data.map(note=>{
        const link = note.data.link?.startsWith('/chant/')?
            button('Open recording','chant',false,'data-id="'+Number(note.data.link.split('/').pop())+'"'):
            nav(note.data.link?.includes('?record=')?'Open recording':'View website',note.data.link);
        const archiveButton = button(archive?'Restore notification':'Archive notification',archive?'restore-notification':'archive-notification',
            false,'data-id="'+esc(note.id)+'" data-page="'+data.current_page+'"');
        return '<div class="panel"><strong>'+esc(note.data.subject)+'</strong><p class="notification-message">'+esc(note.data.message)
            +'</p>'+actions(link+archiveButton)+'</div>';
    }).join('');
    const pager = archive&&data.last_page>1?'<div class="pages">'
        +button('Previous','notification-archive',false,'data-page="'+(data.current_page-1)+'" '+(data.current_page===1?'disabled':''))
        +'<span>'+data.current_page+' / '+data.last_page+'</span>'
        +button('Next','notification-archive',false,'data-page="'+(data.current_page+1)+'" '+(data.current_page===data.last_page?'disabled':''))
        +'</div>':'';
    return toolbar+'<div class="notification-list" tabindex="0">'
        +(items||'<p class="caption">'+t(archive?'No archived notifications.':'No notifications.')+'</p>')+pager+'</div>';
}

async function loadUploadAlbums(form) {
    const select = form.elements.album_id;
    const status = form.querySelector('[data-album-status]');
    try {
        const {albums} = await api('/my/albums',undefined,{background:true});
        if (!form.isConnected) return;
        for (const album of albums) {
            const details = [t(album.occasion),album.recorded].filter(Boolean).join(' · ');
            select.add(new Option(album.title+' · '+details,album.id));
        }
        select.disabled = false;
        status.hidden = true;
        return new Map(albums.map(album=>[String(album.id),album]));
    } catch {
        status.textContent = t('Could not load your albums.');
    }
}

function uploadDialog() {
    if (session.user.upload_blocked) {
        modal('Upload a chant',t('Uploads are suspended.'));
        return;
    }
    modal('Upload a chant','<form data-form="upload" class="upload-form">'
        +'<div class="upload-file"><label class="upload-drop">'+icon('cloud_upload')
        +'<strong id="upload-drop-title">'+t('Drop an audio file or folder here')+'</strong>'
        +'<span class="upload-picker-hint">'+t('Click or tap to choose a file')+'</span>'
        +'<span class="caption" id="upload-audio-hint">'+t('Up to 100 MB per track')+'</span>'
        +'<input type="file" name="audio" required accept="audio/*,.mp3,.m4a,.wav,.ogg,.oga,.flac,.aac,.webm" aria-label="'+t('Audio file')+'" aria-describedby="upload-audio-hint"></label>'
        +'<div class="row-action upload-source-actions">'+button('Choose a folder','upload-folder')+'<input type="file" id="upload-folder-input" webkitdirectory multiple hidden></div>'
        +'<div class="upload-selection" hidden>'+icon('audiotrack')+'<div><strong id="upload-filename"></strong>'
        +'<span id="upload-filesize" class="caption"></span></div>'
        +'<button class="quiet" type="button" id="upload-remove">'+t('Remove file')+'</button></div></div>'
        +'<div class="upload-assistant">'+button('Autocomplete with AI','autocomplete')
        +'<p class="caption" id="autocomplete-status" role="status">'+t('Uses the filename and entered details.')+'</p></div>'
        +'<div class="grid-form"><label>'+t('Belongs to Album')+'<select name="album_id" disabled>'
        +'<option value="">'+t('Standalone recording')+'</option></select></label>'
        +'<p data-album-status class="caption" role="status">'+t('Loading your albums…')+'</p>'
        +metadata()+'</div>'+documentFields(true)+'<p data-recording-error class="inline-error" role="alert" hidden></p>'
        +'<div class="row-action upload-actions"><button class="button" type="submit">'+icon('cloud_upload')+'<span>'+t('Submit')+'</span></button></div></form>');
    const form = $('dialog-body').querySelector('.upload-form');
    let albums;
    void loadUploadAlbums(form).then(result=>{ albums = result; });
    const selectedAlbum = ()=>albums?.get(form.elements.album_id.value) ?? null;
    const {occasion,recorded,album_id:albumSelect} = form.elements;
    const occasionPicker = occasion.closest('.tag-picker');
    let standaloneOccasions = [];
    let standaloneDate = recorded.value;
    albumSelect.addEventListener('change',()=>{
        if (!recorded.disabled) {
            standaloneOccasions = [occasion.value,...[...occasionPicker.querySelectorAll('input:checked')].map(input=>input.value)].filter(Boolean);
            standaloneDate = recorded.value;
        }
        const album = selectedAlbum();
        setFixedTag(occasionPicker,album?.occasion ?? '',standaloneOccasions);
        recorded.value = album ? album.recorded : standaloneDate;
        recorded.disabled = Boolean(album);
        uploadFieldError(recorded,'');
    });
    $('upload-folder-input').addEventListener('change',event=>{
        const files = [...event.target.files];
        if (files.length) albumUploadDialog(selectedAlbum(),files,files[0].webkitRelativePath?.split('/')[0]);
    });
    const input = form.elements.audio;
    const drop = input.closest('.upload-drop');
    const selection = form.querySelector('.upload-selection');
    const renderFile = ()=>{
        const file = input.files[0];
        selection.hidden = !file;
        $('upload-drop-title').textContent = t(file?'Replace file':'Drop an audio file or folder here');
        if (file) {
            $('upload-filename').textContent = file.name;
            $('upload-filesize').textContent = new Intl.NumberFormat(greek?'el':'en',{maximumFractionDigits:1}).format(file.size/1024/1024)+' MB';
        }
        $('autocomplete-status').textContent = t('Uses the filename and entered details.');
    };
    const fileError = files=>{
        if (files.length!==1) return t('Choose one audio file.');
        const file = files[0];
        if (!file.size || (!file.type.startsWith('audio/')&&!/\.(mp3|m4a|wav|og[ag]|flac|aac|webm)$/i.test(file.name))) {
            return t('Choose a supported audio file.');
        }
        if (file.size>100*1024*1024) return t('The audio file must be 100 MB or smaller.');
        return '';
    };
    input.addEventListener('change',()=>{
        const message = input.files.length?fileError(input.files):'';
        if (message) input.value = '';
        renderFile();
        uploadFieldError(input,message);
    });
    for (const event of ['dragenter','dragover']) drop.addEventListener(event,event=>{
        if (!Array.from(event.dataTransfer.types).includes('Files')) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
        drop.classList.add('is-dragging');
    });
    drop.addEventListener('dragleave',event=>{
        if (!drop.contains(event.relatedTarget)) drop.classList.remove('is-dragging');
    });
    drop.addEventListener('drop',event=>{
        if (!Array.from(event.dataTransfer.types).includes('Files')) return;
        event.preventDefault();
        drop.classList.remove('is-dragging');
        const entries = Array.from(event.dataTransfer.items ?? [],item=>item.webkitGetAsEntry?.()).filter(Boolean);
        if (entries.some(entry=>entry.isDirectory)) {
            void run(async()=>{
                const files = (await Promise.all(entries.map(readDroppedEntry))).flat();
                if (form.isConnected && $('dialog').open) albumUploadDialog(selectedAlbum(),files,entries.length===1?entries[0].name:'');
            });
            return;
        }
        if (event.dataTransfer.files.length>1) {
            albumUploadDialog(selectedAlbum(),[...event.dataTransfer.files]);
            return;
        }
        const message = fileError(event.dataTransfer.files);
        if (message) {
            uploadFieldError(input,message);
            return;
        }
        const transfer = new DataTransfer();
        transfer.items.add(event.dataTransfer.files[0]);
        input.files = transfer.files;
        input.dispatchEvent(new Event('change',{bubbles:true}));
    });
    $('upload-remove').addEventListener('click',()=>{
        input.value = '';
        input.dispatchEvent(new Event('change',{bubbles:true}));
        input.focus();
    });
}

async function readDroppedEntry(entry) {
    if (entry.isFile) return new Promise((resolve,reject)=>entry.file(file=>resolve([file]),reject));
    const reader = entry.createReader();
    const files = [];
    while (true) {
        const entries = await new Promise((resolve,reject)=>reader.readEntries(resolve,reject));
        if (!entries.length) return files;
        files.push(...(await Promise.all(entries.map(readDroppedEntry))).flat());
    }
}

function albumUploadDialog(album = null, files = [], folderTitle = '') {
    if (session.user.upload_blocked) {
        modal('Upload a folder',t('Uploads are suspended.'));
        return;
    }
    const accept = 'accept="audio/*,.mp3,.m4a,.wav,.ogg,.oga,.flac,.aac,.webm"';
    const shared = album?'<p class="caption">'+esc(album.title)+' · '+albumCaption(album)+'</p>':
        '<div class="grid-form">'+field('Album title','album_title',folderTitle,'text','required maxlength="255"')
        +select('Occasion','occasion',occasions,'agrypnia',false,true)+recordingField('recorded',{})+'</div>';
    modal(album?'Add tracks':'Upload a folder','<form data-form="upload-album" class="upload-form">'+shared
        +'<p class="caption">'+t('Album tracks share the same date and occasion.')+'</p>'
        +'<div class="album-pickers"><label class="quiet album-picker">'+icon('drive_folder_upload')+t('Choose a folder')
        +'<input type="file" data-album-picker webkitdirectory multiple aria-label="'+t('Choose a folder')+'"></label>'
        +'<label class="quiet album-picker">'+icon('audiotrack')+t('Choose audio files')+'<input type="file" data-album-picker multiple '+accept
        +' aria-label="'+t('Choose audio files')+'"></label></div>'
        +'<div class="grid-form">'+chanterFields('',false,'Default chanter')+chanterSuggestions()
        +authorSuggestions()+recordingField('public',{})+'</div>'
        +'<div id="album-tracks"></div>'
        +'<p id="album-upload-status" class="caption" role="status"></p>'
        +'<div class="row-action upload-actions"><button type="submit" class="button">'+icon('cloud_upload')+'<span>'+t('Submit')+'</span></button></div></form>');
    const form = $('dialog-body').querySelector('[data-form=upload-album]');
    const state = {id:album?.id,tracks:[],used:new Set()};
    form.albumUpload = state;
    const trackList = $('album-tracks');
    form.elements.occasion?.addEventListener('change',event=>{
        for (const picker of trackList.querySelectorAll('[data-tag-name="additional_occasions"]')) {
            if (picker.closest('[data-track-token]').querySelector('[name=track_title]').disabled) continue;
            setFixedTag(picker,event.target.value);
        }
    });
    trackList.addEventListener('click',event=>{
        const remove = event.target.closest('[data-album-remove]');
        if (!remove) return;
        const row = remove.closest('[data-track-token]');
        const track = state.tracks.find(item=>item.token===row.dataset.trackToken);
        if (!track || track.complete || state.active===track.token) return;
        state.tracks.splice(state.tracks.indexOf(track),1);
        state.used.delete(track.key);
        row.remove();
        if (!state.tracks.length) trackList.innerHTML = '';
        $('album-upload-status').textContent = state.tracks.length?t('Tracks')+' · '+state.tracks.length:t('Choose at least one audio file.');
    });
    const renderTracks = chosen=>{
        const tracks = chosen.filter(file=>file.size&&(file.type.startsWith('audio/')||/\.(mp3|m4a|wav|og[ag]|flac|aac|webm)$/i.test(file.name)))
            .sort((a,b)=>(a.webkitRelativePath||a.name).localeCompare(b.webkitRelativePath||b.name,undefined,{numeric:true}));
        for (const file of tracks) {
            const key = (file.webkitRelativePath||file.name)+':'+file.size+':'+file.lastModified;
            if (state.used.has(key)) continue;
            state.used.add(key);
            const token = uploadToken();
            const title = file.name.replace(/\.[^.]+$/,'').slice(0,255);
            state.tracks.push({file,token,key});
            if (state.tracks.length===1) $('album-tracks').innerHTML = '<h3>'+t('Track details')+'</h3><p class="caption">'
                +t('Enter a mode for each track. Add an author or override the chanter as needed.')+'</p>';
            $('album-tracks').insertAdjacentHTML('beforeend','<div class="album-track grid-form" data-track-token="'+token+'"><div class="album-track-head"><strong>'+esc(file.name)+'</strong>'
                +'<button class="quiet" type="button" data-album-remove>'+icon('close')+t('Remove track')+'</button></div>'
                +field('Title','track_title',title,'text','required maxlength="255"')+descriptionField('track_description')+tagPicker('Mode','additional_modes',modes,'track_mode')
                +tagPicker('Occasion','additional_occasions',occasions,'','',[],album?.occasion ?? form.elements.occasion.value)
                +'<label class="recording-tags"><input type="checkbox" name="track_split">'+t('Flag for splitting')+'</label>'
                +chanterFields('',false,'Chanter','track_chanter')
                +field('Author','track_author','','text','maxlength="255" list="known-authors"')+documentFields(true)+'</div>');
        }
        $('album-upload-status').textContent = state.tracks.length?t('Tracks')+' · '+state.tracks.length:t('Choose at least one audio file.');
    };
    for (const picker of form.querySelectorAll('[data-album-picker]')) picker.addEventListener('change',()=>{
        const chosen = [...picker.files];
        if (chosen.length && !state.id && !form.elements.album_title.value) {
            form.elements.album_title.value = chosen[0].webkitRelativePath?.split('/')[0] ?? '';
        }
        renderTracks(chosen);
        picker.value = '';
    });
    if (files.length) renderTracks(files);
}

function uploadToken() {
    return [...crypto.getRandomValues(new Uint8Array(16))].map(byte=>byte.toString(16).padStart(2,'0')).join('');
}

async function submitAlbum(form,values) {
    const state = form.albumUpload;
    const status = $('album-upload-status');
    const rows = [...form.querySelectorAll('.album-track')];
    const fail = message=>{ status.className = 'inline-error'; status.textContent = message; };
    clearRecordingErrors(form);
    if (!rows.length) { fail(t('Choose at least one audio file.')); return; }
    const pending = state.tracks.map((track,index)=>{
        const row = rows[index];
        const read = name=>row.querySelector('[name=track_'+name+']').value.trim();
        return {...track,title:read('title'),description:read('description'),mode:read('mode'),chanter:read('chanter')||values.get('chanter'),author:read('author'),split:row.querySelector('[name=track_split]').checked,
            tags:[...row.querySelectorAll('[data-tag-name] input:checked:enabled')].map(input=>[input.name,input.value])};
    }).filter(track=>!track.complete&&!track.duplicate);
    let invalidTrack;
    for (const track of pending) {
        const row = form.querySelector('[data-track-token="'+track.token+'"]');
        for (const name of ['chanter','mode']) {
            if (track[name]) continue;
            const input = row.querySelector('[name=track_'+name+']');
            uploadFieldError(input,t('Fill in this field.'));
            invalidTrack ??= input;
        }
        if (track.file.size>100*1024*1024) {
            const title = row.querySelector('[name=track_title]');
            uploadFieldError(title,t('Track exceeds the 100 MB limit.'));
            invalidTrack ??= title;
        }
    }
    if (invalidTrack) { focusRecordingField(invalidTrack); return; }
    status.className = 'caption';
    const pickers = [...form.querySelectorAll('[data-album-picker]')];
    const progress = form.querySelector('.form-upload-progress');
    const batch = uploadToken();
    let uploaded = 0;
    let expected = pending.length;
    let failed = 0;
    let duplicates = 0;
    const issues = [];
    return withBackgroundUpload(async()=>{
        const updateProgress = (current = 0)=>{
            const fraction = (uploaded + duplicates + failed + current)/Math.max(1,expected);
            setFormUploadProgress(progress,fraction);
        };
        pickers.forEach(picker=>{picker.disabled = true;});
        progress.hidden = false;
        updateProgress();
        try {
            for (const track of pending) {
                const queued = state.tracks.find(item=>item.token===track.token);
                if (!queued) {
                    expected--;
                    updateProgress();
                    continue;
                }
                const row = form.querySelector('[data-track-token="'+track.token+'"]');
                const remove = row.querySelector('[data-album-remove]');
                state.active = track.token;
                remove.disabled = true;
                status.textContent = t('Upload')+' · '+uploaded+' / '+expected+' · '+track.file.name;
                const trackData = new FormData();
                for (const name of ['title','description','mode','chanter','author']) trackData.set(name,track[name] ?? '');
                trackData.set('public',values.get('public'));
                trackData.set('audio',track.file);
                const attachment = row.querySelector('.document-attachment');
                if (attachment.querySelector('[name=document]').files.length) {
                    for (const input of attachment.querySelectorAll('input, textarea')) {
                        if (!input.name || (input.type==='checkbox' && !input.checked)) continue;
                        trackData.append(input.name,input.type==='file'?input.files[0]:input.value);
                    }
                }
                trackData.set('needs_split',track.split?'1':'0');
                trackData.set('album_upload_batch',batch);
                for (const [name,value] of track.tags) trackData.append(name,value);
                trackData.set('upload_token',track.token);
                if (state.id) trackData.set('album_id',state.id);
                else for (const name of ['album_title','occasion','recorded']) trackData.set(name,values.get(name));
                try {
                    const result = await api('/chants',trackData,{background:true,uploadProgress:updateProgress});
                    state.id = result.album_id;
                    queued.complete = true;
                    uploaded++;
                    updateProgress();
                    row.querySelectorAll('input,select,textarea,button').forEach(input=>{input.disabled = true;});
                    if (form.elements.album_title) {
                        form.elements.album_title.readOnly = true;
                        form.elements.occasion.disabled = true;
                        form.elements.recorded.readOnly = true;
                    }
                } catch (error) {
                    await offerDuplicateRestore(error);
                    issues.push(uploadIssue(error,track.file.name));
                    if (error.fields?.audio?.includes(duplicateAudioMessage) || (error.fields?.audio && error.restorePath)) {
                        queued.duplicate = true;
                        duplicates++;
                        updateProgress();
                        const notice = document.createElement('p');
                        notice.className = 'inline-error';
                        notice.textContent = error.restorePath?error.message:t(duplicateAudioMessage);
                        row.append(notice);
                        continue;
                    }
                    failed++;
                    updateProgress();
                } finally {
                    state.active = null;
                    if (!queued.complete) remove.disabled = false;
                }
            }
            if (uploaded) {
                try {
                    await api('/albums/'+state.id+'/upload-complete',{batch,expected},{background:true});
                } catch (error) {
                    issues.push(uploadIssue(error));
                }
            }
        } catch (error) {
            issues.push(uploadIssue(error));
        } finally {
            pickers.forEach(picker=>{picker.disabled = false;});
            progress.hidden = true;
        }
        const summary = uploaded+' / '+expected+' '+t('tracks uploaded')
            +(duplicates?' · '+duplicates+' '+t('duplicates skipped'):'')
            +(failed?' · '+failed+' '+t('uploads failed'):'');
        status.textContent = summary;
        const openAlbum = !issues.length && state.id && form.isConnected && $('dialog').open;
        finishUpload(form,t('Uploads finished')+' · '+summary,issues);
        if (openAlbum) await go('/album/'+state.id);
        else await profileActivity();
    });
}

function enableRecordingErrors(form) {
    form.addEventListener('input',event=>{
        const picker = event.target.closest('.tag-picker');
        if (picker) updateTagPicker(picker);
        if (!event.target.matches('[data-chanter-name]')) uploadFieldError(event.target,'');
    });
    form.addEventListener('invalid',event=>{
        event.preventDefault();
        const control = event.target;
        const message = control.name==='audio'?t('Choose an audio file first.'):
            control.type==='url'?t('Enter an HTTP or HTTPS URL.'):
            control.validity.patternMismatch?t('Use YYYY or YYYY-MM-DD.'):t('Fill in this field.');
        uploadFieldError(control.matches('[data-chanter-name]')?control.closest('.chanter-field').querySelector('input[type=hidden]'):control,message);
        const first = [...form.elements].find(input=>input.willValidate&&!input.validity.valid);
        if (first===control) control.focus();
    },true);
}

function uploadFieldError(input,message) {
    const container = input.name==='audio'?input.closest('.upload-file'):input.closest('label, .visibility-control, .chanter-field, .tag-picker');
    if (!container) return;
    const track = input.closest('[data-track-token]')?.dataset.trackToken;
    const id = 'recording-'+(track?track+'-':'')+input.name+'-error';
    const describedBy = (input.getAttribute('aria-describedby') ?? '').split(' ').filter(item=>item&&item!==id);
    let error = $(id);
    if (message) {
        if (!error) {
            error = document.createElement('span');
            error.id = id;
            error.className = 'inline-error';
            error.setAttribute('role','alert');
            container.append(error);
        }
        error.textContent = message;
        input.setAttribute('aria-invalid','true');
        describedBy.push(id);
    } else {
        error?.remove();
        input.removeAttribute('aria-invalid');
    }
    if (describedBy.length) input.setAttribute('aria-describedby',describedBy.join(' '));
    else input.removeAttribute('aria-describedby');
}

function clearRecordingErrors(form) {
    const generalError = form.querySelector('[data-recording-error]');
    if (generalError) generalError.hidden = true;
    for (const input of form.querySelectorAll('[aria-invalid]')) uploadFieldError(input,'');
}

function showRecordingErrors(form,error,row = null) {
    let firstInvalid;
    for (const [name,messages] of Object.entries(error.fields ?? {})) {
        const field = name.split('.')[0];
        const groupInput = [...(row ?? form).querySelectorAll('[data-tag-name] input')].find(input=>input.name===field+'[]');
        const documentInput = field.startsWith('document')
            ? (row ?? form).querySelector('[name="'+field+'"], [name="'+field+'[]"]')
            : null;
        const input = documentInput ?? row?.querySelector('[name=track_'+field+']') ?? form.elements.namedItem(field) ?? groupInput;
        if (!input || !input.closest('label, .visibility-control, .chanter-field, .upload-file, .tag-picker')) continue;
        const attachment = input.closest('details.document-attachment');
        if (attachment) attachment.open = true;
        uploadFieldError(input,t(messages[0]));
        firstInvalid ??= input;
    }
    if (firstInvalid) {
        focusRecordingField(firstInvalid);
        return;
    }
    let generalError = form.querySelector('[data-recording-error]');
    if (!generalError) {
        generalError = document.createElement('p');
        generalError.dataset.recordingError = '';
        generalError.className = 'inline-error';
        generalError.setAttribute('role','alert');
        form.append(generalError);
    }
    generalError.textContent = (row?row.querySelector('strong').textContent+' · ':'')+error.message;
    generalError.hidden = false;
}

function focusRecordingField(input) {
    const picker = input.closest('.tag-picker');
    if (picker) {
        picker.open = true;
        picker.querySelector('summary').focus();
        return;
    }
    (input.closest('.chanter-field')?.querySelector('[data-chanter-name]') ?? input).focus();
}

async function saveRecording(form,path,values) {
    clearRecordingErrors(form);
    try {
        await api(path,values);
        return true;
    } catch (error) {
        showRecordingErrors(form,error);
        return false;
    }
}

let activeUploads = 0;
function warnBeforeLeaving(event) {
    event.preventDefault();
    event.returnValue = true;
}
function updateUploadNotice() {
    let notice = $('background-upload');
    if (!notice) {
        notice = document.createElement('div');
        notice.id = 'background-upload';
        notice.setAttribute('role','status');
        document.body.append(notice);
    }
    notice.hidden = activeUploads===0;
    const warning = t('Uploading. Do not refresh or leave the page.');
    if (notice.textContent!==warning) notice.textContent = warning;
}
async function withBackgroundUpload(task) {
    if (++activeUploads===1) window.addEventListener('beforeunload',warnBeforeLeaving);
    try {
        updateUploadNotice();
        return await task();
    } finally {
        if (--activeUploads===0) window.removeEventListener('beforeunload',warnBeforeLeaving);
        updateUploadNotice();
    }
}
function setFormUploadProgress(panel,fraction) {
    const progress = panel.querySelector('progress');
    const percent = panel.querySelector('.upload-percent');
    if (fraction === null) {
        progress.removeAttribute('value');
        percent.textContent = '';
    } else {
        progress.value = fraction;
        percent.textContent = Math.floor(fraction*100)+'%';
    }
}

async function offerDuplicateRestore(error) {
    if (!error.restorePath || !window.confirm(error.message+'\n\n'+t('Ask an admin to restore this file?'))) return;
    await run(async()=>{
        const {available,link} = await api(error.restorePath,{});
        if (available) {
            if (window.confirm(t('The file has already been restored. Open it now?'))) await go(link);
        } else toast(t('Restore request sent.'));
    });
}

async function submitUpload(form,values,path = '/chants',onComplete = ()=>Promise.all([profileActivity(),ownDocuments()])) {
    clearRecordingErrors(form);
    const progress = form.querySelector('.form-upload-progress');
    setFormUploadProgress(progress,null);
    progress.hidden = false;
    try {
        return await withBackgroundUpload(async()=>{
            try {
                await api(path,values,{background:true,uploadProgress:value=>{
                    setFormUploadProgress(progress,value);
                }});
            } catch (error) {
                await offerDuplicateRestore(error);
                const file = values.get(path==='/documents'?'document':'audio');
                finishUpload(form,t('Upload failed'),[uploadIssue(error,file?.name)]);
                return;
            }
            finishUpload(form,t('Uploads finished')+' · '+t('Submitted for review.'));
            await onComplete();
        });
    } finally {
        progress.hidden = true;
    }
}

async function autocompleteUpload(control) {
    const form = $('dialog-body').querySelector('[data-form=upload]');
    const status = $('autocomplete-status');
    const file = form.elements.audio.files[0];
    if (!file) {
        status.textContent = t('Choose an audio file first.');
        form.elements.audio.focus();
        return;
    }
    const context = {filename:file.name};
    const fields = ['title','author','chanter','occasion','mode','recorded'];
    for (const name of fields) {
        const input = form.elements.namedItem(name);
        if (input.value.trim()) context[name] = input.value.trim();
    }
    control.disabled = true;
    control.querySelector('span:last-child').textContent = greek?'Παρακαλώ περιμένετε…':'Please wait…';
    try {
        const {suggestions} = await api('/chants/autocomplete',context);
        if (!form.isConnected || !$('dialog').open || form.elements.audio.files[0]!==file) return;
        let filled = false;
        for (const name of fields) {
            const input = form.elements.namedItem(name);
            if (!input.disabled && !input.value.trim() && suggestions[name]) {
                input.value = suggestions[name];
                const picker = input.closest('.tag-picker');
                if (picker) {
                    const choice = [...picker.querySelectorAll('input[type=checkbox]')].find(box=>box.value===input.value);
                    if (choice) choice.checked = true;
                    updateTagPicker(picker);
                }
                if (name==='chanter') {
                    const container = input.closest('.chanter-field');
                    container.querySelector('.chanter-inputs').innerHTML = suggestions[name].split(',').map((value,index)=>chanterInput(value.trim(),index===0,index>0)).join('');
                    syncChanterFields(container);
                }
                filled = true;
            }
        }
        status.textContent = t(filled?'Review the suggested fields before uploading.':'No additional details found.');
    } catch (error) {
        status.textContent = error.message;
    } finally {
        control.disabled = false;
        control.querySelector('span:last-child').textContent = t('Autocomplete with AI');
    }
}

function emailForm(change = false, email = '') {
    const confirmation = email ? '<p class="caption otp-confirmation" role="status">'+(greek?'Στείλαμε έναν κωδικό επιβεβαίωσης στο email σας.':'We sent a verification code to your email.')+'</p>' : '';
    modal(change?'Change email':'Sign in',confirmation+form(email?'verify':'otp',field('Email','email',email,'email','required '+(email?'readonly':''))
        +(email?field('Verification code','code','','text','required inputmode="numeric" pattern="[0-9]{6}" autocomplete="one-time-code"'):''),email?'Verify':'Send code','data-change="'+change+'"'));
}

async function settings() {
    const u = session.user;
    const {avatar} = await api('/profiles/'+u.id);
    const currentImage = avatar?'/api/v1/profiles/'+u.id+'/avatar':'';
    modal('Settings',form('profile',field('Name','name',u.name,'text','required')+field('Surname','surname',u.surname)
        +field('Age','age',u.age,'number','min="13" max="120"')+field('Profile image','avatar','','file','accept="image/jpeg,image/png,image/webp"')
        +'<div class="avatar-preview" '+(avatar?'':'hidden')+'><img alt="'+t('Profile image preview')+'" '+(avatar?'src="'+currentImage+'"':'')+'></div>'
        +'<label>'+t('Experience')+'<textarea name="experience">'+esc(u.experience)+'</textarea></label>'
        +check('Email notifications','notify_email',u.notify_email)+check('In-app notifications','notify_app',u.notify_app),'Save')
        +actions(button('Change email','change')));
    const preview = $('dialog-body').querySelector('.avatar-preview');
    const image = preview.querySelector('img');
    const input = $('dialog-body').querySelector('input[name=avatar]');
    input.addEventListener('change',()=>{
        const file = input.files[0];
        preview.hidden = !currentImage;
        if (currentImage) image.src = currentImage;
        else image.removeAttribute('src');
        if (!file || !['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>4*1024*1024) return;

        const reader = new FileReader();
        reader.addEventListener('load',()=>{
            if (input.isConnected && input.files[0]===file) {
                image.src = reader.result;
                preview.hidden = false;
            }
        });
        reader.readAsDataURL(file);
    });
}

async function run(callback) {
    try { await callback(); } catch (error) { toast(error.message || t('Something went wrong.')); }
}

function go(path) {
    $('dialog').close();
    history.pushState({},'',path);
    window.scrollTo(0,0);
    return render();
}

function expandHeaderSearch(expanded) {
    const form = $('header-search');
    const input = $('header-search-input');
    const control = form.querySelector('[data-action=quick-search]');
    form.classList.toggle('is-expanded',expanded);
    control.setAttribute('aria-expanded',String(expanded));
    input.tabIndex = expanded?0:-1;
    if (expanded) input.focus();
    else control.focus();
}

document.addEventListener('click', event => {
    const recordingMenu = document.querySelector('.admin-recording-menu[open]');
    if (recordingMenu && !event.target.closest('.admin-recording-menu summary')) {
        if (recordingMenu.contains(event.target)) recordingMenu.querySelector('summary').focus();
        recordingMenu.open = false;
    } else if (recordingMenu && !recordingMenu.contains(event.target)) {
        recordingMenu.open = false;
    }
    const menu = $('account-menu');
    if (menu?.open && !event.target.closest('#account-menu summary')) {
        if (event.target.closest('#account-menu button')) menu.querySelector('summary').focus();
        menu.open = false;
    }
    const shortcuts = $('shortcuts').querySelector('details[open]');
    if (shortcuts && !event.target.closest('.shortcut-menu summary')) shortcuts.open = false;
    const link = event.target.closest('[data-nav]');
    if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        run(()=>go(link.getAttribute('href')));
        return;
    }
    const control = event.target.closest('[data-action]');
    if (!control) return;
    if (control.dataset.action==='recording-download') event.preventDefault();
    run(async()=>{
        const {action,id,title} = control.dataset;
        switch(action) {
            case 'reload': location.reload(); break;
            case 'quick-search':
                if (control.getAttribute('aria-expanded')==='true' && $('header-search-input').value.trim()) control.form.requestSubmit();
                else expandHeaderSearch(true);
                break;
            case 'back-to-top':
                window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
                break;
            case 'like': await saveLike(control); break;
            case 'visibility': {
                const isPublic = control.getAttribute('aria-checked')!=='true';
                const input = control.form.elements.namedItem('public');
                control.setAttribute('aria-checked',String(isPublic));
                control.querySelector('.switch-state').textContent = t(isPublic?'Public':'Private');
                input.value = isPublic?'1':'0';
                input.dispatchEvent(new Event('input',{bubbles:true}));
                break;
            }
            case 'language': {
                const language = control.dataset.language;
                if (greek === (language==='el')) break;
                greek = language==='el';
                localStorage.setItem('chant-lang',language);
                await render();
                $('account-menu').querySelector('summary').focus();
                break;
            }
            case 'search': modal('Advanced search',filters()); break;
            case 'signin': emailForm(); break;
            case 'change': emailForm(true); break;
            case 'settings': await settings(); break;
            case 'upload': uploadDialog(); break;
            case 'upload-document': documentUploadDialog(); break;
            case 'upload-document-folder': documentFolderDialog(); break;
            case 'edit-document': await editDocument(id); break;
            case 'link-document':
                modal('Link recording',form('link-document',documentTrackPicker(true),'Save','data-id="'+id+'"'));
                break;
            case 'find-document-track': await findDocumentTrack(control); break;
            case 'approve-document':
                await api('/admin/documents/'+id+'/approve',{});
                await refreshDocuments();
                break;
            case 'upload-folder': $('upload-folder-input').click(); break;
            case 'add-tracks': albumUploadDialog(JSON.parse(control.dataset.album)); break;
            case 'add-chanter': {
                const inputs = control.closest('.chanter-field').querySelector('.chanter-inputs');
                inputs.insertAdjacentHTML('beforeend',chanterInput('',false,true));
                inputs.lastElementChild.querySelector('input').focus();
                break;
            }
            case 'remove-chanter': {
                const container = control.closest('.chanter-field');
                control.closest('.chanter-input').remove();
                syncChanterFields(container);
                container.querySelector('[data-action=add-chanter]').focus();
                break;
            }
            case 'autocomplete': await autocompleteUpload(control); break;
            case 'chant': await chant(id); break;
            case 'suggest':
                modal('Suggest changes','<p class="caption">'+esc(title)+'</p>'+form('suggest',
                    '<label>'+t('Describe the changes')+'<textarea name="description" required maxlength="2000"></textarea></label>',
                    'Send suggestion','data-id="'+id+'"'),true);
                break;
            case 'document-play-options': {
                hideCard();
                const details = control.closest('[data-document-entry]').querySelector('details');
                details.open = true;
                details.querySelector('[data-action=play]').focus();
                break;
            }
            case 'play': {
                const audio=$('audio');
                if (control.hasAttribute('data-check-access') && playing?.id!==Number(id)) {
                    const detail = await api('/chants/'+id);
                    if (!detail.playable) { await chant(id,detail); break; }
                }
                if (playing?.id!==Number(id)) {
                    playing={id:Number(id),title};
                    playerTrigger=control;
                    $('playing').textContent=title;
                    audio.src='/api/v1/chants/'+id+'/stream';
                } else if (!audio.paused) { audio.pause(); break; }
                $('player').hidden=false;
                updatePlayerControls();
                await audio.play();
                break;
            }
            case 'recording-download': await chooseRecordingDownload(id); break;
            case 'home-download': {
                const item = $('records')?.homeRecords?.get(id);
                if (!item) break;
                hideCard();
                if (!session.user) { emailForm(); break; }
                if (!canAccessHomeRecording(item)) {
                    const detail = await api('/chants/'+id);
                    if (!detail.downloadable) { await chant(id,detail); break; }
                }
                await chooseRecordingDownload(id);
                break;
            }
            case 'request': await api('/chants/'+id+'/request',{}); await chant(id); break;
            case 'follow': {
                const {following} = await api('/follow/'+id,{follow:control.dataset.follow==='true'});
                control.dataset.follow = String(!following);
                control.querySelector('span:last-child').textContent = t(following?'Unfollow':'Follow');
                break;
            }
            case 'publish':
                await api('/admin/chants/'+id,{action:'publish'});
                toast(t('Recording approved.'));
                if (control.dataset.return==='true' && control.isConnected && $('dialog').open) await refreshRecordingContext(id);
                else await dashboard();
                break;
            case 'flagged-only':
                adminFlaggedOnly = !adminFlaggedOnly;
                adminPage['admin-recordings'] = 1;
                renderAdminTables($('admin-panels'),{chants:adminRecords,users:adminUsers});
                $('admin-panels').querySelector('[data-action=flagged-only]').focus({preventScroll:true});
                break;
            case 'deleted-otp':
                control.disabled = true;
                try {
                    await api('/admin/deleted/otp',{});
                    if (location.pathname==='/admin/deleted') deletedLock(true);
                } finally { control.disabled = false; }
                break;
            case 'request-restore':
                control.disabled = true;
                try {
                    await api('/chants/'+id+'/restore-request',{});
                    toast(t('Restore request sent.'));
                    await profileActivity();
                } finally { control.disabled = false; }
                break;
            case 'restore-document':
            case 'restore-recording':
                control.disabled = true;
                try {
                    const documentRestore = action==='restore-document';
                    await api('/admin/deleted/'+(documentRestore?'documents/':'')+id+'/restore',{});
                    toast(t(documentRestore?'Document restored.':'Recording restored.'));
                    if ($('admin-deleted-recordings')) await loadDeletedRecordings(document.querySelector('[data-form=deleted-search]').elements.search.value);
                } catch (error) {
                    if (error.status===423 && location.pathname==='/admin/deleted') deletedLock();
                    else throw error;
                } finally { control.disabled = false; }
                break;
            case 'find-recording-document': await findRecordingDocument(control); break;
            case 'link-recording-document': await linkRecordingDocument(control); break;
            case 'delete-document':
                modal(control.dataset.title,form('delete-document','<p>'+t('Move this document to Deleted documents?')+'</p>','Delete document','data-id="'+id+'"'),true);
                break;
            case 'delete-recording':
                modal(control.dataset.title,form('delete-recording','<p>'+t('Move this recording to Deleted recordings?')+'</p>','Delete recording','data-id="'+id+'"'),true);
                break;
            case 'album-split-flag':
                await api('/chants/'+id+'/split-flag',{flagged:true});
                toast(t('Flagged for splitting'));
                await albumPage(location.pathname.split('/')[2]);
                break;
            case 'split-flag':
                control.disabled = true;
                try {
                    const {flagged} = await api('/admin/chants/'+id+'/split-flag',{flagged:control.getAttribute('aria-pressed')!=='true'});
                    const item = adminRecords.find(record=>record.id===Number(id));
                    if (item) item.needs_split = flagged;
                    if (control.dataset.return==='true' && control.isConnected && $('dialog').open) await chant(id);
                    else if (location.pathname==='/admin') {
                        const panels = $('admin-panels');
                        renderAdminTables(panels,{chants:adminRecords,users:adminUsers});
                        (panels.querySelector('[data-action=split-flag][data-id="'+id+'"]')
                            ?? panels.querySelector('[data-action=flagged-only]')).focus({preventScroll:true});
                    }
                } finally {
                    control.disabled = false;
                }
                break;
            case 'approve-album':
            case 'approve-all':
                control.disabled = true;
                try {
                    const {approved} = await api(id?'/admin/albums/'+id+'/approve':'/admin/chants/approve-all',{});
                    toast(t('Uploads approved')+' · '+approved);
                    await dashboard();
                } finally {
                    control.disabled = false;
                }
                break;
            case 'edit': {
                const fromRecording = Boolean(control.dataset.recording);
                const item = fromRecording?JSON.parse(control.dataset.recording):adminRecords.find(record=>record.id===Number(id));
                modal('Edit recording',form('edit',metadata(item)+recordingDocumentPicker(item.id),'Save','data-id="'+item.id+'" data-return="'+fromRecording+'"'));
                break;
            }
            case 'edit-own': {
                const item = JSON.parse(control.dataset.recording);
                modal('Edit recording',form('edit-own',metadata(item)+recordingDocumentPicker(item.id),'Save','data-id="'+item.id+'" data-return="'+control.dataset.return+'"'));
                break;
            }
            case 'edit-user': editUserName(adminUsers.find(user=>user.id===Number(id))); break;
            case 'person-details': personDetails(JSON.parse(control.dataset.person)); break;
            case 'follow-chanter': await toggleChanterFollow(control); break;
            case 'edit-name-links': editRecordingNameLinks(control.dataset.kind,control.dataset.name); break;
            case 'edit-recording-name': editRecordingName(control.dataset.kind,control.dataset.name,control.dataset.count); break;
            case 'split-audio': await splitAudioDialog(id); break;
            case 'admin-names-shortcut': {
                const section = $('admin-names-section');
                section.querySelector('h2').focus({preventScroll:true});
                section.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
                break;
            }
            case 'apply-pending-edits':
                await api('/admin/chants/'+id,{action:'apply-pending'});
                toast(t('Saved.'));
                if (control.dataset.return==='true' && control.isConnected && $('dialog').open) await refreshRecordingContext(id);
                else await dashboard();
                break;
            case 'block': moderateUploads(id,control.dataset.block==='true'); break;
            case 'download': await api('/downloads/'+id,{approve:control.dataset.approve==='true'}); toast(t('Approval response saved.')); await profileActivity(); break;
            case 'notifications': await showNotifications(); break;
            case 'notification-archive': await showNotifications(true,Number(control.dataset.page||1)); break;
            case 'archive-approved':
            case 'archive-all':
                control.disabled = true;
                try {
                    const {archived} = await api('/notifications/'+action,{});
                    await showNotifications();
                    const approvedOnly = action==='archive-approved';
                    toast(t(approvedOnly
                        ?archived?'Approval notifications archived.':'No approval notifications to archive.'
                        :archived?'All notifications archived.':'No notifications to archive.'));
                } finally {
                    control.disabled = false;
                }
                break;
            case 'archive-notification':
            case 'restore-notification':
                control.disabled = true;
                try {
                    const archive = action==='archive-notification';
                    await api('/notifications/'+id+'/archive',{archived:archive});
                    await showNotifications(!archive,Number(control.dataset.page||1));
                } finally {
                    control.disabled = false;
                }
                break;
            case 'read': await api('/notifications/read',{}); await showNotifications(); break;
            case 'logout':
                await api('/logout',{});
                session = {user:null,admin:false,notifications:[]};
                $('stop').click();
                await go('/');
                break;
        }
    });
});

document.addEventListener('submit', event => {
    const target=event.target;
    if (target.id==='header-search') {
        event.preventDefault();
        const title = $('header-search-input').value.trim();
        if (title) void run(()=>go('/search?'+new URLSearchParams({title})));
        return;
    }
    if (!target.dataset.form) return;
    event.preventDefault();
    const submit = target.querySelector('button[type=submit], button:not([type])');
    if (submit.disabled) return;
    if (target.dataset.form!=='upload-album') {
        const missing = [...target.querySelectorAll('[data-primary-tag]')].filter(input=>!input.value);
        for (const input of missing) uploadFieldError(input,t('Fill in this field.'));
        if (missing.length) {
            focusRecordingField(missing[0]);
            return;
        }
    }
    const label = submit.querySelector('span:last-child');
    const originalLabel = label.textContent;
    submit.disabled = true;
    label.textContent = greek?'Παρακαλώ περιμένετε…':'Please wait…';
    void run(async()=>{
        const values = new FormData(target);
        target.querySelectorAll('input[type=checkbox]').forEach(input=>{
            if (!input.name.endsWith('[]')) values.set(input.name,input.checked?'1':'0');
        });
        for(const [key,value] of values) if(value instanceof File && !value.size) values.delete(key);
        const data=Object.fromEntries(values);
        target.querySelectorAll('[data-tag-name]').forEach(group=>{
            const name = group.dataset.tagName;
            data[name] = values.getAll(name+'[]');
        });
        const {form:task,id,block,change}=target.dataset;
        switch(task) {
            case 'search': return go('/search?'+new URLSearchParams(Object.entries(data).filter(([,v])=>v)));
            case 'otp': await api('/otp',{email:data.email,change:change==='true'}); emailForm(change==='true',data.email); return;
            case 'verify': {
                session=await api('/verify',{...data,change:change==='true'});
                if (session.admin && change!=='true' && location.pathname!=='/admin') return go('/admin');
                $('dialog').close();
                header();
                const [,page,profileId]=location.pathname.split('/');
                if (page==='admin') await dashboard(true);
                if (page==='profile') {
                    if ($('profile-summary')) await profile(profileId);
                    else await profile(profileId);
                }
                if (page==='chant') await chant(profileId);
                if (page==='documents') await documentsPage();
                if (page==='album') await albumPage(profileId);
                if (!page) return render();
                if (page==='library' || page==='search') {
                    const options = $('records')?.recordOptions;
                    if (options) await records(options);
                }
                return;
            }
            case 'verify-deleted':
                await api('/admin/deleted/verify',{code:data.code});
                if (location.pathname==='/admin/deleted') await deletedRecordingsPage();
                return;
            case 'deleted-search': {
                const url = new URL(location.href);
                url.search = data.search ? new URLSearchParams({search:data.search}) : '';
                history.replaceState({},'',url);
                adminPage['admin-deleted-recordings'] = 1;
                adminPage['admin-deleted-documents'] = 1;
                await loadDeletedRecordings(data.search);
                return;
            }
            case 'delete-document':
                await api('/documents/'+id+'/delete',{});
                if (target.isConnected) $('dialog').close();
                toast(t('Document moved to Deleted documents.'));
                return refreshDocuments();
            case 'delete-recording': {
                await api('/chants/'+id+'/delete',{});
                if (playing?.id===Number(id)) $('stop').click();
                if (target.isConnected) $('dialog').close();
                toast(t('Recording moved to Deleted recordings.'));
                const [,page,recordId] = location.pathname.split('/');
                if (page==='admin') await dashboard();
                else if (page==='documents') await documentsPage();
    else if (page==='album') await albumPage(recordId);
                else if (page==='chant' && recordId===id) await go('/library');
                else {
                    const options = $('records')?.recordOptions;
                    await Promise.all([profileActivity(),options?records(options):undefined]);
                }
                return;
            }
            case 'search-documents': {
                const params = new URLSearchParams(location.search);
                params.delete('page');
                params.delete('title');
                if (data.title.trim()) params.set('title',data.title.trim());
                return go('/documents?'+params);
            }
            case 'upload-document': return submitUpload(target,values,'/documents',refreshDocuments);
            case 'upload-document-folder': return submitDocumentFolder(target,values);
            case 'edit-document':
                await api('/documents/'+id+'/edit',values);
                if (target.isConnected) $('dialog').close();
                toast(t('Saved.'));
                return refreshDocuments();
            case 'link-document':
                await api('/documents/'+id+'/link',{chant_id:data.chant_id});
                $('dialog').close();
                toast(t('Saved.'));
                return refreshDocuments();
            case 'upload': return submitUpload(target,values);
            case 'upload-album': return submitAlbum(target,values);
            case 'split-recording': return submitRecordingSplit(target,values);
            case 'profile': session=await api('/profile',values); updateNotificationCount(); await profileSummary(session.user.id); break;
            case 'edit':
                if (!await saveRecording(target,'/admin/chants/'+id,{...data,action:'revise'})) return;
                if (target.dataset.return==='true') {
                    if (data.title && playing?.id===Number(id)) {
                        playing.title = data.title;
                        $('playing').textContent = data.title;
                    }
                    if (target.isConnected && $('dialog').open) await refreshRecordingContext(id);
                    toast(t('Saved.'));
                    return;
                }
                await dashboard();
                break;
            case 'suggest':
                await api('/chants/'+id+'/suggestion',{description:data.description});
                $('dialog').close();
                toast(t('Suggestion sent to the admin.'));
                return;
            case 'edit-own-field':
            case 'edit-own': {
                if (!await saveRecording(target,'/chants/'+id+'/edit',data)) return;
                toast(t('Saved.'));
                if (data.title && playing?.id===Number(id)) {
                    playing.title = data.title;
                    $('playing').textContent = data.title;
                }
                if (target.dataset.return==='true' && target.isConnected && $('dialog').open) await chant(id);
                else if (target.isConnected) $('dialog').close();
                const options = $('records')?.recordOptions;
                await Promise.all([profileActivity(),options?records(options):undefined]);
                return;
            }
            case 'edit-field':
                if (!await saveRecording(target,'/admin/chants/'+id,{...data,action:'revise-field'})) return;
                await dashboard();
                break;
            case 'edit-user': await api('/admin/users/'+id+'/name',data); await dashboard(); break;
            case 'recording-name-links': {
                const {kind,name} = target.dataset;
                if (!await saveRecording(target,'/admin/recording-names/'+kind+'/links',{...data,name})) return;
                await dashboard();
                break;
            }
            case 'rename-recording-name': {
                clearRecordingErrors(target);
                try {
                    const result = await api('/admin/recording-names/'+target.dataset.kind,data);
                    $('dialog').close();
                    toast(result.updated?t('Recordings updated')+' · '+result.updated:t('No matching recordings changed.'));
                    await dashboard();
                } catch (error) {
                    showRecordingErrors(target,error);
                }
                return;
            }
            case 'block': await api('/admin/users/'+id,{reason:data.reason,blocked:block==='true'}); await dashboard(); break;
        }
        toast(t('Saved.'));
        $('dialog').close();
    }).finally(()=>{
        submit.disabled = false;
        label.textContent = originalLabel;
    });
});

document.addEventListener('input',event=>{
    if (event.target.matches('[data-chanter-name]')) syncChanterFields(event.target.closest('.chanter-field'));
});

function canAccessHomeRecording(item) {
    return Boolean(Number(item.public)) || session.admin || session.user?.id===item.user_id;
}

let card, hoverTimer, cardAnchor;
function hideCard() { clearTimeout(hoverTimer); card?.remove(); card=null; cardAnchor=null; }
function delayHide() { clearTimeout(hoverTimer); hoverTimer=setTimeout(hideCard,200); }

function showHoverCard(anchor,content,style='') {
    const pos = anchor.getBoundingClientRect();
    card = document.createElement('aside');
    card.className = 'hover-card '+style;
    card.innerHTML = content;
    card.addEventListener('pointerenter',()=>clearTimeout(hoverTimer));
    card.addEventListener('pointerleave',delayHide);
    document.body.append(card);
    card.style.left = Math.max(8,Math.min(pos.left,innerWidth-card.offsetWidth-8))+'px';
    const below = pos.bottom+6;
    card.style.top = (below+card.offsetHeight<=innerHeight-8?below:Math.max(8,pos.top-card.offsetHeight-6))+'px';
}

function todayRecordDetails(anchor) {
    const row = anchor.closest('[data-home-record]');
    const item = $('records')?.homeRecords?.get(row?.dataset.homeRecord);
    if (!item || cardAnchor===row) return;
    hideCard();
    cardAnchor = row;
    const details = [
        ['Description',esc(descriptionPreview(item.description))],
        ['Author',esc(item.author)],
        ['Chanter',esc(item.chanter)],
        ['Occasion',esc(tagLabel(item,'occasion','additional_occasions'))],
        ['Mode',esc(tagLabel(item,'mode','additional_modes'))],
        ['Date',esc(item.recorded)],
        ['Uploader',recordUploader(item)],
        ['Visibility',t(Number(item.public)?'Public':'Private')],
        ['Downloads',String(item.downloads)],
        ['Published date',esc(item.published_at?.slice(0,10))],
    ];
    showHoverCard(row.querySelector('[data-action=chant]'),'<strong>'+esc(item.title)+'</strong><dl class="detail-list">'
        +detailList(details)+'</dl>','record-hover');
}

document.addEventListener('pointerover', event=>{
    const entry = event.target.closest('[data-document-entry]');
    if (entry) {
        clearTimeout(hoverTimer);
        showDocumentHover(entry);
        return;
    }
    const row = event.target.closest('[data-home-record]');
    if (row) {
        if (!row.contains(event.relatedTarget)) todayRecordDetails(row);
        else clearTimeout(hoverTimer);
        return;
    }
    const anchor=event.target.closest('[data-uploader]');
    if (!anchor || anchor.contains(event.relatedTarget)) return;
    hideCard();
    run(async()=>{
        const details=await api('/profiles/'+anchor.dataset.uploader);
        if (!anchor.matches(':hover')) return;
        showHoverCard(anchor,'<strong>'+esc(anchor.textContent)+'</strong><div>'+details.likes+' '+t('Likes')+' · '+details.uploads+' '+t('Uploads')+'</div>'+nav('Full profile',anchor.href));
    });
});
document.addEventListener('pointerout',event=>{
    const anchor = event.target.closest('[data-uploader], [data-home-record], [data-document-entry]');
    if (anchor && !anchor.contains(event.relatedTarget)) delayHide();
});
document.addEventListener('focusin',event=>{
    const title = event.target.closest('[data-home-record] [data-action=chant]');
    if (title) todayRecordDetails(title);
});
document.addEventListener('focusout',event=>{
    if (event.target.closest('[data-home-record] [data-action=chant]')) delayHide();
});
document.addEventListener('toggle',event=>{
    if (event.target.open && event.target.closest('[data-document-entry]')) hideCard();
},true);
document.addEventListener('change',event=>{
    if (!event.target.matches('[data-document-choice]')) return;
    const picker = event.target.closest('[data-recording-document-picker]');
    const selected = picker.documents?.get(event.target.value);
    picker.querySelector('[data-action=link-recording-document]').disabled = !selected;
    picker.querySelector('[data-selected-document-preview]').innerHTML = selected?documentPreviewLink(selected):'';
    picker.querySelector('[data-document-picker-status]').textContent = '';
});
document.addEventListener('keydown',event=>{
    if (event.key==='Enter' && event.target.matches('[data-document-title-query]')) {
        event.preventDefault();
        event.target.closest('[data-recording-document-picker]').querySelector('[data-action=find-recording-document]').click();
    }
    if (event.key==='Enter' && event.target.matches('[data-document-query]')) {
        event.preventDefault();
        event.target.closest('fieldset').querySelector('[data-action=find-document-track]').click();
    }
});
document.querySelector('.close').onclick=()=>$('dialog').close();
document.addEventListener('keydown',event=>{
    if (event.key!=='Escape') return;
    if (event.target.closest('#header-search') && $('header-search').classList.contains('is-expanded')) {
        expandHeaderSearch(false);
        return;
    }
    const menu = document.querySelector('#account-menu[open], .shortcut-menu[open], .admin-recording-menu[open]');
    if (menu?.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
    }
});
function playbackTime(seconds) {
    const total = Math.floor(seconds);
    const minutes = Math.floor(total / 60);
    const rest = String(total % 60).padStart(2,'0');
    return minutes < 60 ? minutes+':'+rest : Math.floor(minutes / 60)+':'+String(minutes % 60).padStart(2,'0')+':'+rest;
}

function updatePlayerControls() {
    const audio = $('audio');
    const seek = $('player-seek');
    const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
    const position = duration ? Math.min(audio.currentTime,duration) : 0;
    const paused = audio.paused || audio.ended;
    $('player').ariaLabel = t('Audio player');
    for (const [id,label] of Object.entries({
        'player-play':paused?'Play':'Pause','player-rewind':'Back 15 seconds','player-forward':'Forward 15 seconds',
        'player-mute':audio.muted?'Unmute':'Mute',stop:'Close player',
    })) {
        $(id).ariaLabel = t(label);
        $(id).title = t(label);
    }
    $('player-play').firstElementChild.textContent = paused?'play_arrow':'pause';
    $('player-mute').firstElementChild.textContent = audio.muted?'volume_off':'volume_up';
    $('player-mute').setAttribute('aria-pressed',String(audio.muted));
    $('player-elapsed').textContent = playbackTime(position);
    $('player-duration').textContent = duration ? playbackTime(duration) : '–:–';
    $('player-rewind').disabled = $('player-forward').disabled = seek.disabled = !duration;
    seek.max = String(duration);
    seek.value = String(position);
    seek.style.setProperty('--played',(duration ? position / duration * 100 : 0)+'%');
    seek.ariaLabel = t('Playback position');
    seek.setAttribute('aria-valuetext',playbackTime(position)+' / '+(duration?playbackTime(duration):'–:–'));
}

function setPlaybackPosition(seconds) {
    const audio = $('audio');
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = Math.max(0,Math.min(seconds,audio.duration));
    updatePlayerControls();
}

$('player-play').onclick=()=>run(async()=>{
    const audio = $('audio');
    if (audio.paused || audio.ended) await audio.play();
    else audio.pause();
});
$('player-rewind').onclick=()=>setPlaybackPosition($('audio').currentTime-15);
$('player-forward').onclick=()=>setPlaybackPosition($('audio').currentTime+15);
$('player-seek').oninput=event=>setPlaybackPosition(Number(event.currentTarget.value));
$('player-mute').onclick=()=>{ $('audio').muted = !$('audio').muted; };
$('stop').onclick=()=>{
    const audio = $('audio');
    const restoreFocus = $('player').contains(document.activeElement);
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    playing = null;
    $('player').hidden = true;
    if (restoreFocus) (playerTrigger?.isConnected ? playerTrigger : document.querySelector('.brand'))?.focus();
    playerTrigger = null;
};
for (const event of ['play','pause','ended','loadedmetadata','durationchange','timeupdate','volumechange','emptied']) {
    $('audio').addEventListener(event,updatePlayerControls);
}
for(const event of ['play','pause','ended']) $('audio').addEventListener(event,()=>{
    document.querySelectorAll('[data-action=play]').forEach(control=>{
        const paused = Number(control.dataset.id)!==playing?.id || $('audio').paused;
        control.querySelector('.button-icon').textContent = paused?'play_arrow':'pause';
        const label = t(paused?'Play':'Pause');
        control.querySelector('span:last-child').textContent = label;
        if (control.closest('.admin-recording-actions, .compact-detail-actions')) control.title = label;
    });
});
window.addEventListener('popstate',()=>{ $('dialog').close(); run(render); });
function updateBackToTop() {
    $('back-to-top').hidden = window.scrollY < 360;
}

window.addEventListener('scroll',()=>{
    hideCard();
    updateBackToTop();
},{passive:true});
updateBackToTop();
run(async()=>{ session=await api('/session'); await render(); });
void checkForSiteUpdate();
setInterval(checkForSiteUpdate,30000);
document.addEventListener('visibilitychange',checkForSiteUpdate);
let checkingNotifications = false;

async function syncNotifications() {
    if (checkingNotifications || !session.user || document.hidden) return;
    checkingNotifications = true;
    const currentSession = session;
    try {
        const result = await api('/session',undefined,{background:true});
        if (session !== currentSession || result.user?.id !== session.user.id
            || JSON.stringify(result.notifications) === JSON.stringify(session.notifications)) return;

        session = {...session,notifications:result.notifications};
        updateNotificationCount();
        const content = $('dialog').open && $('dialog-body').querySelector('[data-live-notifications]');
        if (!content) return;

        const list = content.querySelector('.notification-list');
        const scroll = list.scrollTop;
        const focused = content.contains(document.activeElement)?document.activeElement:null;
        content.innerHTML = notificationContent({data:session.notifications,current_page:1,last_page:1});
        compactDetailActions(content);
        const updatedList = content.querySelector('.notification-list');
        updatedList.scrollTop = scroll;
        if (focused) {
            const matchingButton = Array.from(content.querySelectorAll('[data-action]')).find(button=>
                button.dataset.action === focused.dataset.action && button.dataset.id === focused.dataset.id);
            (matchingButton || updatedList).focus({preventScroll:true});
        }
    } catch {
        // Retry on the next sync or when the page becomes visible.
    } finally {
        checkingNotifications = false;
    }
}

setInterval(syncNotifications,3000);
document.addEventListener('visibilitychange',syncNotifications);
window.addEventListener('online',syncNotifications);
