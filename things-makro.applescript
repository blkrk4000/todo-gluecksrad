-- Schickt die in Things markierten Todos (nur Titel) ans Todo-Glücksrad. Ändert nichts in Things.
use AppleScript version "2.4"
use framework "Foundation"
use scripting additions

set titel to ""
tell application "Things3"
	repeat with t in (selected to dos)
		set titel to titel & (name of t) & linefeed
	end repeat
end tell

if titel is "" then
	display notification "In Things ist kein Todo markiert." with title "Todo-Glücksrad"
	return
end if

set erlaubt to current application's NSCharacterSet's alphanumericCharacterSet()
set roh to current application's NSString's stringWithString:titel
set kodiert to (roh's stringByAddingPercentEncodingWithAllowedCharacters:erlaubt) as text
open location "https://blkrk4000.github.io/todo-gluecksrad/#t=" & kodiert
