' Guid-based unique identifier (closest to Symbol)
Function GetUniqueId() As Guid
    Return Guid.NewGuid()
End Function

Function GetConstants() As Dictionary(Of String, Guid)
    Return New Dictionary(Of String, Guid) From {
        {"ERROR", Guid.NewGuid()},
        {"SUCCESS", Guid.NewGuid()},
        {"PENDING", Guid.NewGuid()}
    }
End Function

' Usage
Sub Main()
    Dim id As Guid = GetUniqueId()
    Console.WriteLine(id.GetType().Name) ' "Guid"
    Console.WriteLine(id.ToString())      ' "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
    
    Dim constants = GetConstants()
    Console.WriteLine(constants("ERROR").ToString())
    Console.WriteLine(constants("SUCCESS").ToString())
    Console.WriteLine(constants("PENDING").ToString())
End Sub