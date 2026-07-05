;;; content.lisp — Phase 0: REPL-driven portfolio content authoring
;;;
;;; Usage in SLIME/SBCL:
;;;   (load "scripts/content.lisp")
;;;   (describe-profile)
;;;   (emit-profile-js)
;;;   (emit-all) ; when more emitters are added

(defpackage :portfolio.content
  (:use :cl)
  (:export
   :*profile*
   :describe-profile
   :emit-profile-js
   :preview-profile
   :emit-all))

(in-package :portfolio.content)

;;; ============================================================
;;; Data structures
;;; ============================================================

(defstruct tagline
  (lang "" :type string)
  (text "" :type string))

(defstruct profile
  (name "" :type string)
  (taglines (make-array 0 :adjustable t :fill-pointer t) :type vector)
  (short-bio "" :type string)
  (long-bio "" :type string)
  (location "" :type string)
  (available t :type boolean)
  (email "" :type string)
  (edition "01" :type string)
  (created-date "January 2026" :type string))

(defvar *profile* (make-profile))

;;; ============================================================
;;; Interrogation functions
;;; ============================================================

(defun prompt (field default)
  "Prompt for a string value. If DEFAULT is non-empty, show it as default.
   Returns the input string, or DEFAULT if input is empty."
  (let ((default-str (if (and default (not (string= default "")))
                         (format nil " [~A]" default)
                         "")))
    (format t "~A~A: " field default-str)
    (force-output)
    (let ((input (read-line)))
      (if (string= input "")
          default
          input))))

(defun prompt-boolean (field default)
  "Prompt for y/n. Default shown if non-nil."
  (let ((default-str (if default " [Y/n]" " [y/N]")))
    (loop
      (format t "~A~A: " field default-str)
      (force-output)
      (let ((input (read-line)))
        (when (string= input "")
          (format t "~A~%" (if default "y" "n"))
          (return default))
        (let ((c (char-upcase (char input 0))))
          (cond ((char= c #\Y)
                 (format t "y~%")
                 (return t))
                ((char= c #\N)
                 (format t "n~%")
                 (return nil))))))))

(defun prompt-taglines ()
  "Prompt for taglines one at a time. Empty input finishes."
  (let ((taglines (make-array 0 :adjustable t :fill-pointer t)))
    (format t "~%Taglines (press Enter on empty to finish):~%")
    (loop for i from 1
          do (format t "  Tagline ~D lang (e.g. de, ja, en): " i)
             (force-output)
             (let ((lang (read-line)))
               (when (string= lang "")
                 (return))
               (format t "  Tagline ~D text: " i)
               (force-output)
               (let ((text (read-line)))
                 (vector-push-extend (make-tagline :lang lang :text text)
                                     taglines))))
    (format t "~%")
    taglines))

(defun describe-profile ()
  "Interactively compose the profile at the REPL.
   Fields with existing values are shown as defaults.
   Press Enter to keep the current value."
  (format t ";; --- Profile ---~%")

  (setf (profile-name *profile*)
        (prompt "Name" (profile-name *profile*)))

  ;; Taglines
  (let ((existing (profile-taglines *profile*)))
    (if (> (length existing) 0)
        (progn
          (format t "~%Current taglines:~%")
          (loop for tl across existing
                do (format t "  [~A] ~A~%" (tagline-lang tl) (tagline-text tl)))
          (format t "Keep these? [Y] / Replace [n]: ")
          (force-output)
          (let ((choice (read-line)))
            (unless (and (not (string= choice ""))
                         (char-equal (char choice 0) #\n))
              (return-from describe-profile)))
          (format t "Replacing taglines...~%")
          (setf (profile-taglines *profile*) (prompt-taglines)))
        (setf (profile-taglines *profile*) (prompt-taglines))))

  (setf (profile-short-bio *profile*)
        (prompt "Short bio (1-2 sentences)" (profile-short-bio *profile*)))

  (setf (profile-long-bio *profile*)
        (prompt "Long bio (multi-line, Enter when done)" (profile-long-bio *profile*)))

  (setf (profile-location *profile*)
        (prompt "Location" (profile-location *profile*)))

  (setf (profile-available *profile*)
        (prompt-boolean "Available for work" (profile-available *profile*)))

  (setf (profile-email *profile*)
        (prompt "Email" (profile-email *profile*)))

  (setf (profile-edition *profile*)
        (prompt "Edition" (profile-edition *profile*)))

  (setf (profile-created-date *profile*)
        (prompt "Created date" (profile-created-date *profile*)))

  (format t "~%;; Profile updated.~%")
  (preview-profile))

;;; ============================================================
;;; Preview
;;; ============================================================

(defun preview-profile ()
  "Print the current profile to the REPL."
  (format t "~2%;; === Profile Preview ===~%")
  (format t "Name:       ~A~%" (profile-name *profile*))
  (format t "Location:   ~A~%" (profile-location *profile*))
  (format t "Available:  ~A~%" (if (profile-available *profile*) "yes" "no"))
  (format t "Email:      ~A~%" (profile-email *profile*))
  (format t "Edition:    ~A~%" (profile-edition *profile*))
  (format t "Date:       ~A~%" (profile-created-date *profile*))
  (format t "Taglines:~%")
  (loop for tl across (profile-taglines *profile*)
        do (format t "  [~A] ~A~%" (tagline-lang tl) (tagline-text tl)))
  (format t "Short bio:  ~A~%" (profile-short-bio *profile*))
  (format t "Long bio:   ~A~%" (profile-long-bio *profile*))
  (format t "~%"))

;;; ============================================================
;;; Emit: _data/profile.js
;;; ============================================================

(defun js-string (str)
  "Escape a string for JavaScript single-quoted string."
  (with-output-to-string (s)
    (loop for c across str
          do (case c
               (#\' (write-string "\\'" s))
               (#\\ (write-string "\\\\" s))
               (#\Newline (write-string "\\n" s))
               (t (write-char c s))))))

(defun emit-profile-js (&key (target-dir "_data/") (preview nil))
  "Generate _data/profile.js from *profile*.
   If PREVIEW is non-nil, writes to *standard-output*.
   Otherwise writes to TARGET-DIR/profile.js."
  (let* ((p *profile*)
         (js (with-output-to-string (out)
               (format out "export const profile = {~%")
               (format out "  name: '~A',~%" (js-string (profile-name p)))
               (format out "  taglines: [~%")
               (loop for tl across (profile-taglines p)
                     do (format out "    { lang: '~A', text: '~A' },~%"
                                (js-string (tagline-lang tl))
                                (js-string (tagline-text tl))))
               (format out "  ],~%")
               (format out "  shortBio: '~A',~%" (js-string (profile-short-bio p)))
               (format out "  longBio: '~A',~%"
                       (js-string (profile-long-bio p)))
               (format out "  location: '~A',~%" (js-string (profile-location p)))
               (format out "  available: ~A,~%" (if (profile-available p) "true" "false"))
               (format out "  email: '~A',~%" (js-string (profile-email p)))
               (format out "  edition: '~A',~%" (js-string (profile-edition p)))
               (format out "  createdDate: '~A',~%"
                       (js-string (profile-created-date p)))
               (format out "};~%")
               (format out "~%")
               (format out "export const siteConfig = {~%")
               (format out "  name: profile.name,~%")
               (format out "  title: profile.name,~%")
               (when (> (length (profile-taglines p)) 0)
                 (format out "  tagline: profile.taglines[0].text,~%"))
               (format out "};~%"))))

    (if preview
        (write-string js *standard-output*)
        (let ((filepath (merge-pathnames "profile.js" target-dir)))
          (ensure-directories-exist filepath)
          (with-open-file (f filepath :direction :output :if-exists :supersede)
            (write-string js f))
          (format t ";; Wrote ~A~%" filepath)))))

;;; ============================================================
;;; Emit all
;;; ============================================================

(defun emit-all ()
  "Generate all content files from the current in-memory state."
  (format t ";; Exporting all content...~%")
  (emit-profile-js :target-dir "_data/")
  (format t ";; Done.~%"))

;;; ============================================================
;;; Load hook
;;; ============================================================

(format t ";;; Portfolio Content Authoring loaded.~%")
(format t ";;; Try: (describe-profile) (emit-profile-js)~%")
